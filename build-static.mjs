import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "10.avif",
  "11.avif",
  "12.avif",
  "13.avif",
  "14.avif",
  "15.avif",
  "16.avif",
  "17.avif",
  "18.avif",
  "19.avif",
  "2.avif",
  "20.avif",
  "21.webp",
  "22.avif",
  "23.avif",
  "24.jpg",
  "25.avif",
  "26.avif",
  "27.avif",
  "28.avif",
  "29.avif",
  "3.avif",
  "30.webp",
  "31.webp",
  "32.svg",
  "33.svg",
  "34.svg",
  "35.svg",
  "36.svg",
  "37.svg",
  "38.svg",
  "39.svg",
  "4.avif",
  "40.svg",
  "41.svg",
  "42.svg",
  "43.svg",
  "5.avif",
  "5.webp",
  "6.avif",
  "7.avif",
  "8.webp",
  "9.avif",
  "a451f80f35ffd19eb2c51198495bb992fb7e7509-101x65.svg",
  "bootstrap.bundle.min.js",
  "bootstrap.css",
  "destination.html",
  "experiences.html",
  "first.svg",
  "first.webp",
  "hotels.html",
  "index.html",
  "logo.svg",
  "message.png",
  "offers.html",
  "page-001.jpg",
  "search-icon-white.svg",
  "style.css",
  "taj-favicon-32x32.svg"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
