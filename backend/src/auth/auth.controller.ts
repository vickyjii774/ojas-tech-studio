import { Body, Controller, Post } from "@nestjs/common";
import { AuthService, LoginResponse } from "./auth.service";

@Controller("api/auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("login")
  login(@Body() body: unknown): Promise<LoginResponse> {
    return this.authService.login(body);
  }
}
