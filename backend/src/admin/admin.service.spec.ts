import { BadRequestException, NotFoundException } from "@nestjs/common";
import { CACHE_KEYS } from "../redis/cache-keys";
import { AdminService } from "./admin.service";

function makeRepo(overrides: Record<string, any> = {}) {
  return {
    count: jest.fn().mockResolvedValue(2),
    find: jest.fn().mockResolvedValue([]),
    findOne: jest.fn().mockResolvedValue(null),
    create: jest.fn((v) => v),
    save: jest.fn(async (v) => ({ id: v.id || "new-id", ...v })),
    merge: jest.fn((a, b) => ({ ...a, ...b })),
    remove: jest.fn(async (v) => v),
    ...overrides,
  };
}

function makeAdminMocks() {
  const serviceRepo = makeRepo();
  const projectRepo = makeRepo();
  const testimonialRepo = makeRepo();
  const insightRepo = makeRepo();
  const inquiryRepo = makeRepo();
  const emailRepo = makeRepo();
  const teamRepo = makeRepo();
  const settingsRepo = makeRepo();
  const redis = {
    getOrSet: jest.fn((_k: string, _t: number, fn: () => Promise<any>) => fn()),
    del: jest.fn().mockResolvedValue(1),
  };
  const mail = {
    isConfigured: jest.fn().mockReturnValue(true),
    send: jest.fn().mockResolvedValue({ id: "email-provider-1" }),
  };

  const service = new AdminService(
    serviceRepo as any,
    projectRepo as any,
    testimonialRepo as any,
    insightRepo as any,
    inquiryRepo as any,
    emailRepo as any,
    teamRepo as any,
    settingsRepo as any,
    redis as any,
    mail as any,
  );

  return {
    service,
    serviceRepo,
    projectRepo,
    insightRepo,
    inquiryRepo,
    emailRepo,
    settingsRepo,
    redis,
    mail,
  };
}

describe("AdminService", () => {
  it("returns dashboard counts through Redis cache-aside", async () => {
    const { service, redis } = makeAdminMocks();
    const res = await service.getDashboard();
    expect(res).toEqual({
      services: 2,
      projects: 2,
      insights: 2,
      inquiries: 2,
      testimonials: 2,
      team: 2,
      emailsSent: 2,
    });
    expect(redis.getOrSet).toHaveBeenCalledWith(
      CACHE_KEYS.ADMIN_DASHBOARD,
      expect.any(Number),
      expect.any(Function),
    );
  });

  it("rejects unknown resource names", async () => {
    const { service } = makeAdminMocks();
    await expect(service.list("unknown")).rejects.toThrow(NotFoundException);
    await expect(service.create("inquiries", {})).rejects.toThrow(NotFoundException);
    await expect(service.remove("emails", "1")).rejects.toThrow(NotFoundException);
  });

  it("creates a service and invalidates public + admin caches", async () => {
    const { service, serviceRepo, redis } = makeAdminMocks();
    const created = await service.create("services", {
      id: "ignored-id",
      passwordHash: "secret",
      title: "Web Dev",
      slug: "web-dev",
      description: "Build fast sites",
    });

    expect(created).toMatchObject({ title: "Web Dev", slug: "web-dev" });
    expect(serviceRepo.create).toHaveBeenCalledWith(
      expect.not.objectContaining({ id: "ignored-id", passwordHash: "secret" }),
    );
    expect(redis.del).toHaveBeenCalledWith(
      CACHE_KEYS.ADMIN_DASHBOARD,
      CACHE_KEYS.adminList("services"),
      CACHE_KEYS.PUBLIC_SERVICES,
      CACHE_KEYS.PUBLIC_HOME,
    );
  });

  it("upserts existing siteSettings and invalidates settings cache", async () => {
    const { service, settingsRepo, redis } = makeAdminMocks();
    settingsRepo.findOne.mockResolvedValueOnce({
      id: "set-1",
      key: "contactEmail",
      value: "old@ojas.test",
      group: "Contact",
    });

    const saved = await service.create("settings", {
      key: "contactEmail",
      value: "new@ojas.test",
    });

    expect(saved).toMatchObject({
      id: "set-1",
      key: "contactEmail",
      value: "new@ojas.test",
    });
    expect(redis.del).toHaveBeenCalledWith(
      CACHE_KEYS.ADMIN_DASHBOARD,
      CACHE_KEYS.adminList("settings"),
      CACHE_KEYS.PUBLIC_SETTINGS,
    );
  });

  it("updates an insight and invalidates both old and new slug caches", async () => {
    const { service, insightRepo, redis } = makeAdminMocks();
    insightRepo.findOne.mockResolvedValueOnce({
      id: "i1",
      title: "Old",
      slug: "old-slug",
    });

    await service.update("insights", "i1", { title: "New", slug: "new-slug" });

    expect(redis.del).toHaveBeenCalledWith(
      expect.anything(),
      CACHE_KEYS.adminList("insights"),
      CACHE_KEYS.PUBLIC_INSIGHTS,
      CACHE_KEYS.publicInsight("old-slug"),
    );
    expect(redis.del).toHaveBeenCalledWith(
      expect.anything(),
      CACHE_KEYS.adminList("insights"),
      CACHE_KEYS.PUBLIC_INSIGHTS,
      CACHE_KEYS.publicInsight("new-slug"),
    );
  });

  it("deletes a project and invalidates caches", async () => {
    const { service, projectRepo, redis } = makeAdminMocks();
    projectRepo.findOne.mockResolvedValueOnce({ id: "p1", slug: "demo" });

    const res = await service.remove("projects", "p1");
    expect(res).toEqual({ ok: true });
    expect(projectRepo.remove).toHaveBeenCalled();
    expect(redis.del).toHaveBeenCalled();
  });

  it("updates inquiry status and validates enum", async () => {
    const { service, inquiryRepo, redis } = makeAdminMocks();
    await expect(
      service.updateInquiryStatus("inq-1", { status: "INVALID" }),
    ).rejects.toThrow(BadRequestException);

    inquiryRepo.findOne.mockResolvedValueOnce({ id: "inq-1", status: "NEW" });
    const updated = await service.updateInquiryStatus("inq-1", { status: "IN_PROGRESS" });
    expect(updated.status).toBe("IN_PROGRESS");
    expect(redis.del).toHaveBeenCalled();
  });

  it("replies to an inquiry, logs outbound email, and invalidates caches", async () => {
    const { service, inquiryRepo, emailRepo, mail, redis } = makeAdminMocks();
    inquiryRepo.findOne.mockResolvedValueOnce({
      id: "inq-1",
      email: "client@example.com",
      status: "NEW",
      replies: [],
    });

    const res = await service.replyToInquiry("inq-1", {
      subject: "Re: Hello",
      message: "Thanks for reaching out!",
    });

    expect(res.ok).toBe(true);
    expect(mail.send).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "client@example.com",
        subject: "Re: Hello",
      }),
    );
    expect(emailRepo.save).toHaveBeenCalled();
    expect(res.inquiry.status).toBe("CONTACTED");
    expect(res.inquiry.replies).toHaveLength(1);
    expect(redis.del).toHaveBeenCalled();
  });
});
