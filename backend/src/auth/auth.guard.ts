import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import jwt from "jsonwebtoken";
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) throw new UnauthorizedException({ message: "Authentication required" });
    try { req.admin = jwt.verify(token, process.env.JWT_SECRET || ""); return true; }
    catch { throw new UnauthorizedException({ message: "Session expired. Please sign in again." }); }
  }
}
