import { Module } from "@nestjs/common";
import { Controller, Get } from "@nestjs/common";

@Controller("api")
class HealthController {
  @Get("health")
  health() {
    return { ok: true, service: "ojas-tech-studio-api", storage: "json-file", runtime: "nestjs-typescript" };
  }
}

@Module({
  controllers: [HealthController],
})
export class AppModule {}
