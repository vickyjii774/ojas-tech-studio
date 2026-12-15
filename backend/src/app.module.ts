import { Module } from "@nestjs/common";
import { AdminModule } from "./admin/admin.module";
import { AuthModule } from "./auth/auth.module";
import { DatabaseModule } from "./database/database.module";
import { HealthModule } from "./health/health.module";
import { MailModule } from "./mail/mail.module";
import { PublicModule } from "./public/public.module";
import { RedisModule } from "./redis/redis.module";
import { UploadModule } from "./upload/upload.module";

@Module({
  imports: [
    DatabaseModule,
    RedisModule,
    MailModule,
    HealthModule,
    AuthModule,
    PublicModule,
    AdminModule,
    UploadModule,
  ],
})
export class AppModule {}
