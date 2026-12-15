import { BadRequestException, NotFoundException } from "@nestjs/common";
import { CACHE_KEYS } from "../redis/cache-keys";
import { PublicService } from "./public.service";

function makeMocks() {
  const settingsRepo = { find: jest.fn().mockResolvedValue([{ key: "contactEmail", value: "hello@ojas.test" }]) };
  const teamRepo = { find: jest.fn().mockResolvedValue([{ id: "t1", name: "Ada" }]) };
  const serviceRepo = { find: jest.fn().mockResolvedValue([{ id: "s1", title: "Web" }]) };
  const projectRepo = { find: jest.fn().mockResolvedValue([{ id: "p1", title: "Proj" }]) };
  const insightRepo = {
    find: jest.fn().mockResolvedValue([{ id: "i1", slug: "post-1" }]),
    findOne: jest.fn(),
  };
  const inquiryRepo = {
    create: jest.fn((v) => v),
    save: jest.fn(async (v) => ({ id: "inq-1", ...v })),
  };
  const emailRepo = {
    create: jest.fn((v) => v),
    save: jest.fn(async (v) => ({ id: "mail-1", ...v })),
  };
  const redis = {
    getOrSet: jest.fn((_key: string, _ttl: number, fn: () => Promise<any>) => fn()),
    del: jest.fn().mockResolvedValue(1),
  };
  const mail = {
    isConfigured: jest.fn().mockReturnValue(false),
    send: jest.fn(),
  };

  const service = new PublicService(
    settingsRepo as any,
    teamRepo as any,
    serviceRepo as any,
    projectRepo as any,
    insightRepo as any,
    inquiryRepo as any,
    emailRepo as any,
    redis as any,
    mail as any,
  );

  return {
    service,
    settingsRepo,
    teamRepo,
    serviceRepo,
    projectRepo,
    insightRepo,
    inquiryRepo,
    emailRepo,
    redis,
    mail,
  };
}

describe("PublicService", () => {
  it("loads settings map via Redis cache-aside", async () => {
    const { service, redis } = makeMocks();
    const res = await service.getSettings();
    expect(res).toEqual({ contactEmail: "hello@ojas.test" });
    expect(redis.getOrSet).toHaveBeenCalledWith(
      CACHE_KEYS.PUBLIC_SETTINGS,
      expect.any(Number),
      expect.any(Function),
    );
  });

  it("loads home, services, projects, team, and insights via Redis", async () => {
    const { service, redis } = makeMocks();
    expect(await service.getHome()).toEqual({
      services: [{ id: "s1", title: "Web" }],
      projects: [{ id: "p1", title: "Proj" }],
    });
    expect(await service.getServices()).toHaveLength(1);
    expect(await service.getProjects()).toHaveLength(1);
    expect(await service.getTeam()).toHaveLength(1);
    expect(await service.getInsights()).toHaveLength(1);
    expect(redis.getOrSet).toHaveBeenCalledWith(
      CACHE_KEYS.PUBLIC_HOME,
      expect.any(Number),
      expect.any(Function),
    );
  });

  it("throws NotFoundException when insight slug does not exist", async () => {
    const { service, insightRepo } = makeMocks();
    insightRepo.findOne.mockResolvedValueOnce(null);
    await expect(service.getInsightBySlug("missing")).rejects.toThrow(NotFoundException);
  });

  it("validates inquiry input", async () => {
    const { service } = makeMocks();
    await expect(service.createInquiry({ name: "A" })).rejects.toThrow(BadRequestException);
  });

  it("persists inquiry, invalidates cache, and sends notification email when configured", async () => {
    const { service, inquiryRepo, emailRepo, redis, mail } = makeMocks();
    mail.isConfigured.mockReturnValue(true);
    mail.send.mockResolvedValue({ id: "provider-123" });

    const res = await service.createInquiry({
      name: "Jane Doe",
      email: "jane@example.com",
      service: "Website Development",
      message: "Looking to build a modern marketing site.",
    });

    expect(res).toEqual({ ok: true, id: "inq-1", message: "Enquiry received" });
    expect(inquiryRepo.save).toHaveBeenCalled();
    expect(redis.del).toHaveBeenCalled();
    expect(mail.send).toHaveBeenCalledWith(
      expect.objectContaining({
        to: "hello@ojas.test",
        replyTo: "jane@example.com",
      }),
    );
    expect(emailRepo.save).toHaveBeenCalled();
  });
});
