import { Body, Controller, Post, BadRequestException, UnauthorizedException } from "@nestjs/common";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { StorageService } from "../storage/storage.service.js";
@Controller("api/auth")
export class AuthController {
  constructor(private readonly store: StorageService) {}
  @Post("login")
  async login(@Body() body: any) {
    const parsed = z.object({ email: z.string().email(), password: z.string().min(8) }).safeParse(body);
    if (!parsed.success) throw new BadRequestException({ message: "Enter a valid email and password." });
    const db = await this.store.read();
    const user = db.adminUsers.find((x: any) => x.email === parsed.data.email.toLowerCase());
    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) throw new UnauthorizedException({ message: "Invalid email or password." });
    const token = jwt.sign({ sub: user.id, email: user.email, role: user.role || "ADMIN" }, process.env.JWT_SECRET || "", { expiresIn: (process.env.JWT_EXPIRES_IN || "1d") as jwt.SignOptions["expiresIn"] });
    return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role || "ADMIN" } };
  }
}
