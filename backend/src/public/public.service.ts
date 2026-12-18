import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { z } from "zod";
import {
  Inquiry,
  Insight,
  OutboundEmail,
  Project,
  Service,
  SiteSetting,
  TeamMember,
} from "../database/entities";
import { MailService } from "../mail/mail.service";
import {
  CACHE_KEYS,
  CACHE_TTLS,
  getInvalidationKeysForResource,
} from "../redis/cache-keys";
import { RedisService } from "../redis/redis.service";

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(254),
  service: z.string().min(2).max(100),
  message: z.string().trim().min(10).max(5000),
});

@Injectable()
export class PublicService {
  constructor(
    @InjectRepository(SiteSetting)
    private readonly settingsRepo: Repository<SiteSetting>,
    @InjectRepository(TeamMember)
    private readonly teamRepo: Repository<TeamMember>,
    @InjectRepository(Service)
    private readonly serviceRepo: Repository<Service>,
    @InjectRepository(Project)
    private readonly projectRepo: Repository<Project>,
    @InjectRepository(Insight)
    private readonly insightRepo: Repository<Insight>,
    @InjectRepository(Inquiry)
    private readonly inquiryRepo: Repository<Inquiry>,
    @InjectRepository(OutboundEmail)
    private readonly emailRepo: Repository<OutboundEmail>,
    private readonly redis: RedisService,
    private readonly mail: MailService,
  ) {}

  async getSettings(): Promise<Record<string, string>> {
    return this.redis.getOrSet(
      CACHE_KEYS.PUBLIC_SETTINGS,
      CACHE_TTLS.SETTINGS,
      async () => {
        const rows = await this.settingsRepo.find();
        return Object.fromEntries(rows.map((row) => [row.key, row.value]));
      },
    );
  }

  async getTeam(): Promise<TeamMember[]> {
    return this.redis.getOrSet(CACHE_KEYS.PUBLIC_TEAM, CACHE_TTLS.LIST, () =>
      this.teamRepo.find({
        where: { published: true },
        order: { order: "ASC", createdAt: "DESC" },
      }),
    );
  }

  async getHome(): Promise<{ services: Service[]; projects: Project[] }> {
    return this.redis.getOrSet(CACHE_KEYS.PUBLIC_HOME, CACHE_TTLS.HOME, async () => {
      const [services, projects] = await Promise.all([
        this.serviceRepo.find({
          where: { published: true },
          order: { order: "ASC", createdAt: "DESC" },
        }),
        this.projectRepo.find({
          where: { published: true, featured: true },
          order: { createdAt: "DESC" },
          take: 6,
        }),
      ]);
      return { services, projects };
    });
  }

  async getServices(): Promise<Service[]> {
    return this.redis.getOrSet(CACHE_KEYS.PUBLIC_SERVICES, CACHE_TTLS.LIST, () =>
      this.serviceRepo.find({
        where: { published: true },
        order: { order: "ASC", createdAt: "DESC" },
      }),
    );
  }

  async getProjects(): Promise<Project[]> {
    return this.redis.getOrSet(CACHE_KEYS.PUBLIC_PROJECTS, CACHE_TTLS.LIST, () =>
      this.projectRepo.find({
        where: { published: true },
        order: { createdAt: "DESC" },
      }),
    );
  }

  async getInsights(): Promise<Insight[]> {
    return this.redis.getOrSet(CACHE_KEYS.PUBLIC_INSIGHTS, CACHE_TTLS.LIST, () =>
      this.insightRepo.find({
        where: { published: true },
        order: { createdAt: "DESC" },
      }),
    );
  }

  async getInsightBySlug(slug: string): Promise<Insight> {
    const item = await this.redis.getOrSet(
      CACHE_KEYS.publicInsight(slug),
      CACHE_TTLS.DETAIL,
      async () => {
        const found = await this.insightRepo.findOne({
          where: { slug, published: true },
        });
        return found ?? null;
      },
    );

    if (!item) {
      throw new NotFoundException({ message: "Article not found" });
    }
    return item;
  }

  async createInquiry(body: unknown): Promise<{ ok: true; id: string; message: string }> {
    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({
        message: "Invalid input",
        issues: parsed.error.issues,
      });
    }

    const data = parsed.data;
    const saved = await this.inquiryRepo.save(
      this.inquiryRepo.create({
        ...data,
        status: "NEW",
        replies: [],
      }),
    );

    // Invalidate admin inquiry/dashboard caches immediately
    await this.redis.del(...getInvalidationKeysForResource("inquiries"));

    // Send notification email when mail provider is configured
    const settings = await this.getSettings();
    const recipient = String(
      settings.contactEmail ||
        settings.inquiryEmail ||
        settings.companyEmail ||
        process.env.CONTACT_TO_EMAIL ||
        "",
    ).trim();

    if (this.mail.isConfigured() && recipient) {
      try {
        const sent = await this.mail.send({
          to: recipient,
          replyTo: data.email,
          subject: `New Ojas enquiry: ${data.name}`,
          text: `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service}\n\n${data.message}`,
        });
        await this.emailRepo.save(
          this.emailRepo.create({
            inquiryId: saved.id,
            to: recipient,
            subject: `New Ojas enquiry: ${data.name}`,
            message: `Notification for ${data.email}`,
            providerId: sent.id,
            status: "SENT",
            kind: "INQUIRY_NOTIFICATION",
          }),
        );
        await this.redis.del(...getInvalidationKeysForResource("emails"));
      } catch {
        // Keep inquiry persistence resilient even if email delivery fails
      }
    }

    return { ok: true, id: saved.id, message: "Enquiry received" };
  }
}
