import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { AdminUser } from "../database/entities";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(AdminUser)
    private readonly adminRepo: Repository<AdminUser>,
  ) {}

  async login(body: unknown): Promise<LoginResponse> {
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      throw new BadRequestException({ message: "Enter a valid email and password." });
    }

    const email = parsed.data.email.toLowerCase();
    const user = await this.adminRepo.findOne({ where: { email } });

    if (!user || !(await bcrypt.compare(parsed.data.password, user.passwordHash))) {
      throw new UnauthorizedException({ message: "Invalid email or password." });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new UnauthorizedException({ message: "Server JWT configuration missing." });
    }

    const role = user.role || "ADMIN";
    const expiresIn = (process.env.JWT_EXPIRES_IN || "1d") as jwt.SignOptions["expiresIn"];
    const token = jwt.sign(
      { sub: user.id, email: user.email, role } satisfies JwtPayload,
      secret,
      { expiresIn },
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role,
      },
    };
  }
}
