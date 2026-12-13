// Finds pictures and files you drop into the public/ folder.
// This code runs only while the site is being built (on your computer
// or on Vercel), never in the visitor's browser, so it can read folders.

import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const IMAGE_FILE = /\.(jpe?g|png|webp|avif|gif)$/i;

// Turns a file name into a readable caption.
// "02-fpga-board_setup.jpg" -> "Fpga board setup"
export function captionFromFileName(fileName) {
  const text = fileName
    .replace(/\.[^.]+$/, "") // drop the extension
    .replace(/^\d+[\s._-]*/, "") // drop a leading number used for ordering
    .replace(/[_-]+/g, " ") // dashes and underscores become spaces
    .trim();
  return text ? text[0].toUpperCase() + text.slice(1) : "";
}

// Reads an optional captions.json in the same folder, e.g.
// { "01-board.jpg": "Nexys A7 wired to the camera module" }
function readCaptions(dir) {
  const file = path.join(dir, "captions.json");
  if (!fs.existsSync(file)) return {};
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    console.warn(`Could not read ${file}: check that it is valid JSON.`);
    return {};
  }
}

// Lists every picture in a folder under public/, sorted by file name
// (so 01-..., 02-... controls the order). Returns [] if the folder is empty
// or missing, which the page treats as "no pictures yet".
export function listImages(folder) {
  const dir = path.join(PUBLIC_DIR, folder);
  if (!fs.existsSync(dir)) return [];
  const captions = readCaptions(dir);
  return fs
    .readdirSync(dir)
    .filter((name) => IMAGE_FILE.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((name) => ({
      src: `/${folder}/${name}`.replace(/\\/g, "/"),
      caption: captions[name] ?? captionFromFileName(name),
    }));
}

// Your profile photo: the first picture in public/images/profile/.
export function getProfilePhoto() {
  return listImages("images/profile")[0] ?? null;
}

// Your CV: the first PDF in public/cv/. Returns its web path or null.
export function getCvUrl() {
  const dir = path.join(PUBLIC_DIR, "cv");
  if (!fs.existsSync(dir)) return null;
  const pdf = fs.readdirSync(dir).find((name) => name.toLowerCase().endsWith(".pdf"));
  return pdf ? `/cv/${pdf}` : null;
}

// Adds an `images` list to every project, read from
// public/images/projects/<project id>/.
export function withProjectImages(projects) {
  return projects.map((project) => ({
    ...project,
    images: listImages(`images/projects/${project.id}`),
  }));
}
