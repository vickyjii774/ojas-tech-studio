import { Controller, Post, UseGuards, UseInterceptors, UploadedFile, BadRequestException, ServiceUnavailableException, UnsupportedMediaTypeException } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { v2 as cloudinary } from "cloudinary";
import { AuthGuard } from "../auth/auth.guard.js";
@Controller("api/admin/upload") @UseGuards(AuthGuard)
export class UploadController {
  @Post() @UseInterceptors(FileInterceptor("image",{limits:{fileSize:5*1024*1024},fileFilter:(_req,file,cb)=>{if(["image/jpeg","image/png","image/webp","image/gif"].includes(file.mimetype))cb(null,true);else cb(new Error("Unsupported image format"));}}))
  async upload(@UploadedFile() file?:Express.Multer.File){
    if(!file)throw new BadRequestException({message:"Choose an image"});
    if(!process.env.CLOUDINARY_CLOUD_NAME||!process.env.CLOUDINARY_API_KEY||!process.env.CLOUDINARY_API_SECRET)throw new ServiceUnavailableException({message:"Cloudinary is not configured"});
    cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});
    const result=await new Promise<any>((resolve,reject)=>{const stream=cloudinary.uploader.upload_stream({folder:"ojas-tech-studio"},(err,data)=>err?reject(err):resolve(data));stream.end(file.buffer);});
    return {url:result.secure_url,publicId:result.public_id};
  }
}
