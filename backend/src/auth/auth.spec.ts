import { BadRequestException, UnauthorizedException } from "@nestjs/common";
import { ExecutionContext } from "@nestjs/common";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { AuthGuard } from "./auth.guard";
import { AuthService } from "./auth.service";
import type { AdminUser } from "../database/entities";

describe("AuthService & AuthGuard", () => {
  const secret = "unit-test-secret-123456";

  beforeEach(() => {
    process.env.JWT_SECRET = secret;
    process.env.JWT_EXPIRES_IN = "1h";
  });

  it("rejects invalid login input", async () => {
    const repo = { findOne: jest.fn() };
    const service = new AuthService(repo as any);
    await expect(service.login({ email: "bad", password: "123" })).rejects.toThrow(
      BadRequestException,
    );
  });

  it("rejects unknown email or wrong password", async () => {
    const hash = await bcrypt.hash("CorrectPassword123!", 4);
    const repo = {
      findOne: jest
        .fn()
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce({
          id: "u1",
          email: "admin@ojas.test",
          name: "Admin",
          passwordHash: hash,
          role: "ADMIN",
        } as AdminUser),
    };
    const service = new AuthService(repo as any);

    await expect(
      service.login({ email: "missing@ojas.test", password: "CorrectPassword123!" }),
    ).rejects.toThrow(UnauthorizedException);

    await expect(
      service.login({ email: "admin@ojas.test", password: "WrongPassword123!" }),
    ).rejects.toThrow(UnauthorizedException);
  });

  it("returns signed JWT and sanitized user on valid login", async () => {
    const hash = await bcrypt.hash("CorrectPassword123!", 4);
    const repo = {
      findOne: jest.fn().mockResolvedValue({
        id: "u1",
        email: "admin@ojas.test",
        name: "Admin",
        passwordHash: hash,
        role: "ADMIN",
      }),
    };
    const service = new AuthService(repo as any);

    const res = await service.login({
      email: "ADMIN@ojas.test",
      password: "CorrectPassword123!",
    });

    expect(res.user).toEqual({
      id: "u1",
      name: "Admin",
      email: "admin@ojas.test",
      role: "ADMIN",
    });
    const decoded = jwt.verify(res.token, secret) as any;
    expect(decoded.sub).toBe("u1");
    expect(decoded.role).toBe("ADMIN");
  });

  it("guards routes with AuthGuard", () => {
    const guard = new AuthGuard();
    const makeCtx = (authorization?: string) => {
      const req: any = { headers: authorization ? { authorization } : {} };
      return {
        req,
        ctx: {
          switchToHttp: () => ({ getRequest: () => req }),
        } as ExecutionContext,
      };
    };

    expect(() => guard.canActivate(makeCtx().ctx)).toThrow(UnauthorizedException);
    expect(() => guard.canActivate(makeCtx("Bearer invalid-token").ctx)).toThrow(
      UnauthorizedException,
    );

    const validToken = jwt.sign({ sub: "u1", email: "a@b.com", role: "ADMIN" }, secret);
    const { req, ctx } = makeCtx(`Bearer ${validToken}`);
    expect(guard.canActivate(ctx)).toBe(true);
    expect(req.admin.sub).toBe("u1");
  });
});
