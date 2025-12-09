import { v2 as cloudinary } from "cloudinary";

const rawCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || '';
const rawApiKey = process.env.CLOUDINARY_API_KEY || '';
const rawApiSecret = process.env.CLOUDINARY_API_SECRET || '';

// Trim possible surrounding quotes in .env values
const trimQuotes = (v: string) => v.replace(/^\s*"|"\s*$/g, '');

cloudinary.config({
  cloud_name: trimQuotes(rawCloudName),
  api_key: trimQuotes(rawApiKey),
  api_secret: trimQuotes(rawApiSecret),
});

export default cloudinary;
