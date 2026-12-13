/** @type {import('next').NextConfig} */
// Normal mode (Vercel): Next.js resizes and compresses your pictures
// automatically, so large camera photos load fast.
//
// Static mode (STATIC_EXPORT=1 npm run build): writes a plain folder of
// files to out/ that any static host (e.g. GitHub Pages) can serve.
// Pictures are then served as-is, so shrink them before adding.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig = isStatic
  ? { output: "export", images: { unoptimized: true } }
  : { images: { formats: ["image/avif", "image/webp"] } };

export default nextConfig;
