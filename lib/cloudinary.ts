import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary via environment variables. Do NOT commit secrets to source.
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const imageUploadUtil = async (fileBufferOrPath: string | Buffer, options = {}) => {
  // fileBufferOrPath can be a local path or a Buffer (for multer memoryStorage)
  const uploadOptions: any = {
    resource_type: "auto" as const,
    folder: options && (options as any).folder ? (options as any).folder : "Dhanam",
    chunk_size: 8388608,
    eager: [
      { width: 1000, height: 1000, crop: "limit" },
      { width: 800, height: 800, crop: "limit" },
    ],
    eager_async: true,
    ...options,
  };

  // If a Buffer is passed, upload using the upload_stream
  if (Buffer.isBuffer(fileBufferOrPath)) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(uploadOptions, (error, result) => {
        if (error) return reject(error);
        resolve(result);
      });
      // @ts-ignore
      stream.end(fileBufferOrPath);
    });
  }

  // Otherwise treat it as a file path / remote URL
  return cloudinary.uploader.upload(fileBufferOrPath as string, uploadOptions);
};

export const imageDeleteUtil = async (publicId: string) => {
  return cloudinary.uploader.destroy(publicId, { resource_type: "image" });
};

export default cloudinary;
