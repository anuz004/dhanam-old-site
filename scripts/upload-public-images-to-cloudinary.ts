import fs from "fs";
import path from "path";
import { imageUploadUtil } from "../lib/cloudinary";

// Script: upload-public-images-to-cloudinary
// Usage: set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET in env then run:
//    node ./scripts/upload-public-images-to-cloudinary.ts

async function main() {
  const imagesDir = path.join(process.cwd(), "public", "images", "BOD");
  if (!fs.existsSync(imagesDir)) {
    console.error("No images directory found at", imagesDir);
    process.exit(1);
  }

  const files = fs.readdirSync(imagesDir).filter((f) => /\.(png|jpe?g|webp|gif)$/i.test(f));
  const mapping: Record<string, { public_id: string; secure_url: string }> = {};

  for (const file of files) {
    const fullPath = path.join(imagesDir, file);
    console.log("Uploading", fullPath);
    try {
      const result: any = await imageUploadUtil(fullPath, { folder: "landing_page/BOD" });
      mapping[`/images/BOD/${file}`] = { public_id: result.public_id, secure_url: result.secure_url };
      console.log("Uploaded ->", result.secure_url);
    } catch (err) {
      console.error("Upload failed for", fullPath, err);
    }
  }

  const outPath = path.join(process.cwd(), "lib", "cloudinary-mapping.json");
  fs.writeFileSync(outPath, JSON.stringify(mapping, null, 2));
  console.log("Mapping written to", outPath);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
