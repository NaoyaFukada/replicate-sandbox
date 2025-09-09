import Replicate from "replicate";
import dotenv from "dotenv";
import { writeFile, mkdir } from "node:fs/promises";
import crypto from "crypto";

dotenv.config();

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
  userAgent: "https://www.npmjs.com/package/create-replicate",
});

const [output] = await replicate.run("black-forest-labs/flux-schnell", {
  input: {
    prompt:
      "Advertisement poster for DisneyLand in Sydney, Australia. " +
      "Bright sunny day, modern and fashionable design, high-quality and cinematic. " +
      "Show iconic Sydney atmosphere with local people, culture, and food. " +
      "Colorful, lively, and inviting — perfect for a travel campaign. " +
      "Highlight that this is DisneyLand in Sydney, not anywhere else.",
  },
});

const outputDir = "./outputs";
await mkdir(outputDir, { recursive: true });

const randomName = crypto.randomBytes(8).toString("hex"); // e.g. "9f1a3c7e2d4b6a8c"
const filePath = `${outputDir}/${randomName}.png`;

await writeFile(filePath, output);
console.log("Image saved in outputs folder: ", filePath);
