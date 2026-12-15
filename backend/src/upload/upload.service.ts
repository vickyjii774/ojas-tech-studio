import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from "@nestjs/common";
import { v2 as cloudinary } from "cloudinary";

export interface UploadedImageFile {
  buffer: Buffer;
  mimetype: string;
  originalname?: string;
}

export interface UploadResult {
  url: string;
  publicId: string;
}

@Injectable()
export class UploadService {
  async uploadImage(file?: UploadedImageFile): Promise<UploadResult> {
    if (!file) {
      throw new BadRequestException({ message: "Choose a valid image" });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;

    if (!cloudName || !apiKey || !apiSecret) {
      throw new ServiceUnavailableException({
        message: "Cloudinary is not configured",
      });
    }

    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
    });

    const result = await new Promise<{ secure_url: string; public_id: string }>(
      (resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "ojas-tech-studio" },
          (err, data) => {
            if (err || !data) reject(err || new Error("Upload failed"));
            else resolve(data);
          },
        );
        stream.end(file.buffer);
      },
    );

    return { url: result.secure_url, publicId: result.public_id };
  }
}
