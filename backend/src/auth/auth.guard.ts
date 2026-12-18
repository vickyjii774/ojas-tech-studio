import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import jwt from "jsonwebtoken";
import type { Request } from "express";
import type { JwtPayload } from "./auth.service";

export interface AuthenticatedRequest extends Request {
  admin?: JwtPayload;
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    if (!token) {
      throw new UnauthorizedException({ message: "Authentication required" });
    }

    try {
      const secret = process.env.JWT_SECRET || "";
      req.admin = jwt.verify(token, secret) as JwtPayload;
      return true;
    } catch {
      throw new UnauthorizedException({
        message: "Session expired. Please sign in again.",
      });
    }
  }
}
