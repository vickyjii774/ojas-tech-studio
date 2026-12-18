import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { PublicService } from "./public.service";

@Controller("api/public")
export class PublicController {
  constructor(private readonly publicService: PublicService) {}

  @Get("settings")
  settings() {
    return this.publicService.getSettings();
  }

  @Get("team")
  team() {
    return this.publicService.getTeam();
  }

  @Get("home")
  home() {
    return this.publicService.getHome();
  }

  @Get("services")
  services() {
    return this.publicService.getServices();
  }

  @Get("projects")
  projects() {
    return this.publicService.getProjects();
  }

  @Get("insights")
  insights() {
    return this.publicService.getInsights();
  }

  @Get("insights/:slug")
  insight(@Param("slug") slug: string) {
    return this.publicService.getInsightBySlug(slug);
  }

  @Post("inquiries")
  inquiry(@Body() body: unknown) {
    return this.publicService.createInquiry(body);
  }
}
