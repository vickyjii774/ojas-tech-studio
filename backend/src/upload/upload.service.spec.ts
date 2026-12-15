import { BadRequestException, ServiceUnavailableException } from "@nestjs/common";
import { UploadService } from "./upload.service";

describe("UploadService", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.CLOUDINARY_CLOUD_NAME;
    delete process.env.CLOUDINARY_API_KEY;
    delete process.env.CLOUDINARY_API_SECRET;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it("throws BadRequestException when no file is provided", async () => {
    const service = new UploadService();
    await expect(service.uploadImage(undefined)).rejects.toThrow(BadRequestException);
  });

  it("throws ServiceUnavailableException when Cloudinary env vars are missing", async () => {
    const service = new UploadService();
    await expect(
      service.uploadImage({ buffer: Buffer.from("img"), mimetype: "image/png" }),
    ).rejects.toThrow(ServiceUnavailableException);
  });
});
