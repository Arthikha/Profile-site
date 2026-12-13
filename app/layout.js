import "@fontsource-variable/bricolage-grotesque/wdth.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-sans/400-italic.css";
import "./globals.css";
import { site } from "@/data/profile";

export const metadata = {
  title: `${site.name} | Embedded systems, computer vision, robotics`,
  description: site.headline,
  openGraph: {
    title: site.name,
    description: site.headline,
    type: "website",
  },
};

// Runs before the page paints, so a visitor who chose dark mode
// never sees a flash of the light theme.
const themeScript = `
try {
  var saved = localStorage.getItem("theme");
  var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = dark ? "dark" : "light";
} catch (e) {}
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
