import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ObjectLiteral, Repository } from "typeorm";
import { z } from "zod";
import {
  Inquiry,
  InquiryStatus,
  Insight,
  OutboundEmail,
  Project,
  Service,
  SiteSetting,
  TeamMember,
  Testimonial,
} from "../database/entities";
import { MailService } from "../mail/mail.service";
import {
  CACHE_KEYS,
  CACHE_TTLS,
  getInvalidationKeysForResource,
} from "../redis/cache-keys";
import { RedisService } from "../redis/redis.service";

export const ALLOWED_RESOURCES = [
  "services",
  "projects",
  "testimonials",
  "insights",
  "inquiries",
  "emails",
  "team",
  "settings",
] as const;

export type AdminResource = (typeof ALLOWED_RESOURCES)[number];

const replySchema = z.object({
  subject: z.string().trim().min(1).max(200),
  message: z.string().trim().min(1).max(10000),
});

const statusSchema = z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "CLOSED"]);

const settingSchema = z.object({
  key: z.string().trim().min(1).max(120),
  value: z.string().default(""),
  group: z.string().trim().max(80).optional().nullable(),
});

@Injectable()
export class AdminService {
  private readonly repositories: Record<AdminResource, Repository<ObjectLiteral>>;

  constructor(
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    @InjectRepository(Project)
    private readonly projectRepo: Repository<Project>,
    @InjectRepository(Testimonial)
    private readonly testimonialRepo: Repository<Testimonial>,
    @InjectRepository(Insight)
    private readonly insightRepo: Repository<Insight>,
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
    @InjectRepository(OutboundEmail)
    private readonly emailRepo: Repository<OutboundEmail>,
    @InjectRepository(TeamMember)
    private readonly teamRepo: Repository<TeamMember>,
    @InjectRepository(SiteSetting)
    private readonly settingsRepo: Repository<SiteSetting>,
    private readonly redis: RedisService,
    private readonly mail: MailService,
  ) {
    this.repositories = {
      services: this.serviceRepo as unknown as Repository<ObjectLiteral>,
      projects: this.projectRepo as unknown as Repository<ObjectLiteral>,
      testimonials: this.testimonialRepo as unknown as Repository<ObjectLiteral>,
      insights: this.insightRepo as unknown as Repository<ObjectLiteral>,
      inquiries: this.inquiryRepo as unknown as Repository<ObjectLiteral>,
      emails: this.emailRepo as unknown as Repository<ObjectLiteral>,
      team: this.teamRepo as unknown as Repository<ObjectLiteral>,
      settings: this.settingsRepo as unknown as Repository<ObjectLiteral>,
    };
  }

  private getRepository(resource: string): {
    key: AdminResource;
    repo: Repository<ObjectLiteral>;
  } {
    if (!ALLOWED_RESOURCES.includes(resource as AdminResource)) {
      throw new NotFoundException({ message: "Unknown resource" });
    }
    const key = resource as AdminResource;
    return { key, repo: this.repositories[key] };
  }

  private sanitizePayload(body: unknown): Record<string, unknown> {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw new BadRequestException({ message: "Request body must be an object" });
    }
    const data = { ...(body as Record<string, unknown>) };
    delete data.id;
    delete data.createdAt;
    delete data.updatedAt;
    delete data.passwordHash;
    return data;
  }

  private async invalidateResource(resource: AdminResource, slug?: string | null): Promise<void> {
    const keys = getInvalidationKeysForResource(resource, slug);
    await this.redis.del(...keys);
  }

  async getDashboard(): Promise<Record<string, number>> {
    return this.redis.getOrSet(
      CACHE_KEYS.ADMIN_DASHBOARD,
      CACHE_TTLS.DASHBOARD,
      async () => {
        const [
          services,
          projects,
          insights,
          inquiries,
          testimonials,
          team,
          emailsSent,
        ] = await Promise.all([
          this.serviceRepo.count(),
          this.projectRepo.count(),
          this.insightRepo.count(),
          this.inquiryRepo.count(),
          this.testimonialRepo.count(),
          this.teamRepo.count(),
          this.emailRepo.count(),
        ]);

        return {
          services,
          projects,
          insights,
          inquiries,
          testimonials,
          team,
          emailsSent,
        };
      },
    );
  }

  async list(resource: string): Promise<ObjectLiteral[]> {
    const { key, repo } = this.getRepository(resource);
    return this.redis.getOrSet(CACHE_KEYS.adminList(key), CACHE_TTLS.DASHBOARD, () =>
      repo.find({
        order:
          key === "emails"
            ? ({ sentAt: "DESC" } as any)
            : ({ createdAt: "DESC" } as any),
      }),
    );
  }

  async replyToInquiry(
    id: string,
    body: unknown,
  ): Promise<{ ok: true; email: OutboundEmail; inquiry: Inquiry }> {
    const parsed = replySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({
        message: "Invalid input",
        issues: parsed.error.issues,
      });
    }

    const inquiry = await this.inquiryRepo.findOne({ where: { id } });
    if (!inquiry) {
      throw new NotFoundException({ message: "Inquiry not found" });
    }

    const sent = await this.mail.send({
      to: inquiry.email,
      replyTo: process.env.CONTACT_TO_EMAIL || undefined,
      subject: parsed.data.subject,
      text: parsed.data.message,
    });

    const sentAt = new Date().toISOString();
    const emailLog = await this.emailRepo.save(
      this.emailRepo.create({
        inquiryId: inquiry.id,
        to: inquiry.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
        providerId: sent.id,
        status: "SENT",
        kind: "INQUIRY_REPLY",
      }),
    );

    inquiry.status = "CONTACTED";
    inquiry.replies = [
      ...(Array.isArray(inquiry.replies) ? inquiry.replies : []),
      {
        subject: parsed.data.subject,
        message: parsed.data.message,
        sentAt,
        providerId: sent.id,
      },
    ];
    const updatedInquiry = await this.inquiryRepo.save(inquiry);

    await this.invalidateResource("inquiries");
    await this.invalidateResource("emails");

    return { ok: true, email: emailLog, inquiry: updatedInquiry };
  }

  async updateInquiryStatus(id: string, body: unknown): Promise<Inquiry> {
    const rawStatus =
      body && typeof body === "object" ? (body as Record<string, unknown>).status : undefined;
    const parsed = statusSchema.safeParse(rawStatus);
    if (!parsed.success) {
      throw new BadRequestException({ message: "Invalid status" });
    }

    const inquiry = await this.inquiryRepo.findOne({ where: { id } });
    if (!inquiry) {
      throw new NotFoundException({ message: "Record not found" });
    }

    inquiry.status = parsed.data as InquiryStatus;
    const saved = await this.inquiryRepo.save(inquiry);
    await this.invalidateResource("inquiries");
    return saved;
  }

  async create(resource: string, body: unknown): Promise<ObjectLiteral> {
    const { key, repo } = this.getRepository(resource);
    if (key === "inquiries" || key === "emails") {
      throw new NotFoundException({ message: "Resource cannot be created" });
    }

    const data = this.sanitizePayload(body);

    if (key === "settings") {
      const parsed = settingSchema.safeParse(data);
      if (!parsed.success) {
        throw new BadRequestException({
          message: "Invalid setting payload",
          issues: parsed.error.issues,
        });
      }
      const existing = await this.settingsRepo.findOne({
        where: { key: parsed.data.key },
      });
      let saved: SiteSetting;
      if (existing) {
        existing.value = parsed.data.value;
        existing.group = parsed.data.group ?? existing.group;
        saved = await this.settingsRepo.save(existing);
      } else {
        saved = await this.settingsRepo.save(
          this.settingsRepo.create({
            key: parsed.data.key,
            value: parsed.data.value,
            group: parsed.data.group ?? null,
          }),
        );
      }
      await this.invalidateResource("settings");
      return saved;
    }

    const entity = repo.create(data);
    const saved = await repo.save(entity);
    await this.invalidateResource(key, (saved as { slug?: string }).slug);
    return saved;
  }

  async update(resource: string, id: string, body: unknown): Promise<ObjectLiteral> {
    const { key, repo } = this.getRepository(resource);
    const existing = await repo.findOne({ where: { id } as any });
    if (!existing) {
      throw new NotFoundException({ message: "Record not found" });
    }

    const previousSlug = (existing as { slug?: string }).slug;
    const data = this.sanitizePayload(body);
    const merged = repo.merge(existing, data);
    const saved = await repo.save(merged);

    await this.invalidateResource(key, previousSlug);
    const nextSlug = (saved as { slug?: string }).slug;
    if (nextSlug && nextSlug !== previousSlug) {
      await this.invalidateResource(key, nextSlug);
    }

    return saved;
  }

  async remove(resource: string, id: string): Promise<{ ok: true }> {
    const { key, repo } = this.getRepository(resource);
    if (key === "inquiries" || key === "emails") {
      throw new NotFoundException({ message: "Resource cannot be deleted" });
    }

    const existing = await repo.findOne({ where: { id } as any });
    if (!existing) {
      throw new NotFoundException({ message: "Record not found" });
    }

    const slug = (existing as { slug?: string }).slug;
    await repo.remove(existing);
    await this.invalidateResource(key, slug);
    return { ok: true };
  }
}
