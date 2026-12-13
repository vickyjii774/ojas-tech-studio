import { Module, Controller, Get } from "@nestjs/common";
import { AuthController } from "./auth/auth.controller.js";
import { AdminController } from "./admin/admin.controller.js";
import { PublicController } from "./public/public.controller.js";
import { UploadController } from "./upload/upload.controller.js";
import { StorageService } from "./storage/storage.service.js";
@Controller("api")
class HealthController { @Get("health") health(){return {ok:true,service:"ojas-tech-studio-api",storage:"json-file",runtime:"nestjs-typescript"};} }
@Module({controllers:[HealthController,AuthController,PublicController,AdminController,UploadController],providers:[StorageService]})
export class AppModule {}
