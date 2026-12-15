import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { AdminService } from "./admin.service";

@Controller("api/admin")
@UseGuards(AuthGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get("dashboard")
  dashboard() {
    return this.adminService.getDashboard();
  }

  @Get(":resource")
  list(@Param("resource") resource: string) {
    return this.adminService.list(resource);
  }

  @Post("inquiries/:id/reply")
  reply(@Param("id") id: string, @Body() body: unknown) {
    return this.adminService.replyToInquiry(id, body);
  }

  @Patch("inquiries/:id/status")
  status(@Param("id") id: string, @Body() body: unknown) {
    return this.adminService.updateInquiryStatus(id, body);
  }

  @Post(":resource")
  create(@Param("resource") resource: string, @Body() body: unknown) {
    return this.adminService.create(resource, body);
  }

  @Patch(":resource/:id")
  update(
    @Param("resource") resource: string,
    @Param("id") id: string,
    @Body() body: unknown,
  ) {
    return this.adminService.update(resource, id, body);
  }

  @Delete(":resource/:id")
  remove(@Param("resource") resource: string, @Param("id") id: string) {
    return this.adminService.remove(resource, id);
  }
}
