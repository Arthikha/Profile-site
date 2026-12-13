# Arthikha Sooriyakumar: portfolio website

An interactive portfolio built with **Next.js** (React) and hosted on **Vercel**.
You edit one text file and drop pictures into folders. Every time you push to GitHub, Vercel rebuilds the live site.

---

## 1. Run it on your computer

| Step | Command | Why |
|---|---|---|
| 1 | Install **Node.js 20 or newer** from nodejs.org | Next.js runs on Node. |
| 2 | `npm install` (inside this folder) | Downloads Next.js, React and the two fonts listed in `package.json`. |
| 3 | `npm run dev` | Starts a local server at http://localhost:3000. It reloads when you save a file, so you can see changes immediately. |
| 4 | `npm run build` (optional) | Builds the site exactly as Vercel will. If this works on your computer, it will work on Vercel. |

## 2. Put it online with Vercel

1. **Create a GitHub repository** (for example `portfolio`) and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/portfolio.git
   git push -u origin main
   ```
   *Why:* Vercel deploys from GitHub. Each push becomes a new deployment.
2. **Sign in at vercel.com with GitHub.** Choose **Add New → Project**, then pick the repository.
   *Why:* this connects Vercel to the repository so it can rebuild on every push.
3. **Keep the default settings and press Deploy.** Vercel detects Next.js, then runs `npm install` and `npm run build`.
   *Why:* no configuration file is needed. Next.js is Vercel's own framework.
4. After about a minute you get a link like `portfolio-xyz.vercel.app`. You can rename the project in **Settings → Domains**, or add a custom domain there.

**From then on:** edit → `git add . && git commit -m "..." && git push` → the site updates by itself in about a minute.

> Alternatives: Netlify works the same way (import the GitHub repo). For GitHub Pages, run `STATIC_EXPORT=1 npm run build` and publish the `out/` folder. In that mode pictures are not auto-compressed, so shrink them first.

---

## 3. Before you publish: fill in your links

Open `data/profile.js` and fill in:

- `GITHUB_USERNAME`: this turns on your GitHub button and the "Source code" links for IoTea, CTS-Guard and Illegal Overtaking.
- `email` and `linkedin` inside `site`.

Empty values are **hidden** on the site rather than showing broken links. That is why your contact buttons don't appear yet.

## 4. Adding pictures (no code needed)

Drop files into these folders. The site finds them on its own the next time it builds.

| What | Folder | What happens |
|---|---|---|
| Your photo | `public/images/profile/` | The first picture replaces the "AS" monogram in About. |
| Project pictures | `public/images/projects/<project-id>/` | The first picture becomes the card cover. All of them appear in a slideshow in the project window. |
| Photography | `public/images/photography/` | A Photography section with a full-screen viewer appears (and a menu link for it). |
| CV | `public/cv/` (any `.pdf`) | "Download CV" buttons appear in the hero and contact sections. |

The project folders already exist, named after each project's `id` in `data/profile.js`:
`digital-twin-uav`, `optical-flow-fpga`, `illegal-overtaking`, `iotea`, `cts-guard`, `sportshive`, `nano-processor`.

**Order and captions:**
- Pictures are sorted by file name, so start names with numbers: `01-board.jpg`, `02-dashboard.png`.
- The file name becomes the caption: `02-live-dashboard.png` becomes "Live dashboard".
- For a better caption, add a `captions.json` in the same folder:
  ```json
  { "01-board.jpg": "Nexys A7 wired to the OV7670 camera" }
  ```

**Supported:** `.jpg .jpeg .png .webp .avif .gif`. Large camera photos are fine on Vercel, because Next.js resizes and compresses them for each screen.

**Adding a new project:** copy one project block in `data/profile.js`, give it a new `id`, and create `public/images/projects/<that id>/`.

**Running locally?** In `npm run dev` the Photography section shows a hint while it's empty. On the live site it stays hidden until it has photos.

---

## 5. How the code is organised

```
data/profile.js        ← all your text (the only file you normally edit)
public/images/...      ← your pictures
public/cv/             ← your CV
app/
  layout.js            ← the page "frame": fonts, title, theme start-up
  page.js              ← the home page: gathers text + pictures, places sections
  globals.css          ← all styling (colours at the top)
  icon.svg             ← browser tab icon
lib/
  media.js             ← finds pictures in public/ at build time
  tech.js              ← matches skill names to project technologies
components/            ← one file per section or widget
```

**Why this split?** Content (`data/`), pictures (`public/`), and code (`app/`, `components/`, `lib/`) change for different reasons. Keeping them apart means you can update your profile without touching code.

**Server vs client components.** Files that start with `"use client"` run in the visitor's browser because they react to clicks, scrolling or the pointer. The others run only while the site builds, which makes them fast and lets them read folders.

---

## 6. What each function does

### `data/profile.js`
- **`repo(name)`**: builds `https://github.com/<username>/<name>`. It returns `""` while `GITHUB_USERNAME` is empty, so the "Source code" button stays hidden instead of linking nowhere.
- The exported objects (`site`, `about`, `experience`, `education`, `categories`, `projects`, `publications`, `skills`, `awards`, `certifications`, `volunteering`) are plain data. Each one feeds one section.

### `lib/media.js` (runs at build time)
- **`captionFromFileName(fileName)`**: turns `02-fpga-board_setup.jpg` into "Fpga board setup". It removes the extension and the leading number, then swaps dashes and underscores for spaces. *Why:* you get captions without writing any.
- **`readCaptions(dir)`**: reads an optional `captions.json`. If the JSON is broken, it prints a warning instead of crashing the build.
- **`listImages(folder)`**: lists the pictures in a `public/` folder, sorted by name (numbers in names sort correctly), each as `{ src, caption }`. It returns `[]` for a missing or empty folder. *Why:* "no pictures" is a normal state, not an error.
- **`getProfilePhoto()`**: returns the first picture in `public/images/profile/`, or `null`.
- **`getCvUrl()`**: returns the path of the first PDF in `public/cv/`, or `null`.
- **`withProjectImages(projects)`**: adds an `images` list to each project from its own folder.

### `lib/tech.js`
- **`normalise(name)`**: lower-cases a name and removes `.js`, so "React.js" and "React" compare equal.
- **`techMatches(skill, tech)`**: true if the names are equal, or if the project's tech starts with the skill followed by a separator. "ESP32" matches "ESP32-C3" and "AWS" matches "AWS Lambda", but "Java" doesn't match "JavaScript". *Why:* this lets the Skills section link to the right projects.

### `app/layout.js`
- **`themeScript`** (inline script): runs before the page paints. It picks dark or light from the visitor's saved choice or their system setting. *Why:* without it, dark-mode visitors would see a white flash.
- **`RootLayout`**: wraps every page in `<html>` and `<body>`, loads the fonts and CSS, and sets the page title and description used by search engines and link previews.

### `app/page.js`
- **`Home`**: runs at build time. It reads your text, finds pictures with `lib/media.js`, decides whether the Photography section appears, builds the menu list, and places every section in order.

### `components/`
- **`Section`**: a shared wrapper for all sections. It sets the `id` the menu links jump to, the heading and the intro line, so every section looks consistent.
- **`Icon`**: draws small line icons (GitHub, mail, arrows…) as inline SVG. *Why:* no icon library to download.
- **`Nav`** *(client)*: the sticky menu.
  - The first `useEffect` uses an **IntersectionObserver** to notice which section is in the middle of the screen and highlight its link.
  - The second adds a bottom border once you scroll.
  - The third closes the phone menu with Escape.
- **`ThemeToggle`** *(client)*: reads the current theme on load. **`toggle()`** flips it, saves it in `localStorage`, and sends a `themechange` event so the hero animation can recolour.
- **`FlowField`** *(client)*: the interactive hero background, a grid of motion vectors like an optical-flow output.
  - **`readColor(name)`**: reads a hex colour from a CSS variable so the canvas matches the theme.
  - **`loadColors()`**: re-reads the arrow colours when the theme changes.
  - **`resize()`**: matches the canvas to its box, sharp on high-DPI screens, and rebuilds the vector grid.
  - **`push(x, y, dx, dy)`**: adds your pointer's movement to nearby arrows, strongest at the centre and fading with distance (a Gaussian weight).
  - **`draw(now)`**: draws each arrow as a slow ambient drift plus any pushes. Pushed arrows turn longer, thicker and saffron. Then each push decays a little.
  - **`loop` / `startLoop`**: the animation loop. It pauses when the hero is off screen or the tab is hidden, to save battery.
  - **`ghost(now)`**: on first load, an invisible pointer sweeps across once so visitors see that the field reacts.
  - **`onMove` / `onLeave`**: turn pointer movement into `push` calls.
  - Visitors who set "reduce motion" in their system get a still frame.
- **`Hero`**: your name, summary, "Now" line and buttons. Buttons only appear for links you filled in.
- **`About`**: your photo (or the monogram), your introduction, interests and hobbies.
- **`Journey` / `Timeline`**: experience and education as two timelines. The current role gets a highlighted dot.
- **`Projects`** *(client)*:
  - **`categoryLabels(p)`**: turns category ids into readable names.
  - **`visible`**: the projects that pass the current filter, either a category or a skill.
  - **`countFor(id)`**: the number shown on each filter button.
  - **`openProject(id)` / `closeProject()`**: open or close the detail window and update the address bar to `#project-<id>`. *Why:* you can send a direct link to one project.
  - The first `useEffect` opens the project named in the address bar, on load and when a `#project-…` link is clicked (used by "See the project" in Research).
  - The second listens for `filter-tech` events from Skills.
- **`ProjectCover`**: the cover for projects without pictures yet. **`seeded(id)`** turns the project id into repeatable random numbers, so each project gets its own fixed flow-field pattern that matches the hero. It disappears once you add pictures.
- **`ProjectModal`** *(client)*: the detail window, built on the browser's `<dialog>` element, which handles focus and Escape for you.
  - **`onBackdropClick`**: closes the window when you click outside it.
  - **`Slideshow`**: shows pictures with arrows, thumbnails and the keyboard's ← → keys. **`go(step)`** moves forward or back and wraps around at the ends.
- **`Research`**: publications, with a paper link, Copy DOI, and a link that opens the related project.
- **`CopyButton`** *(client)*: **`copy()`** copies text to the clipboard and shows "Copied" for about 2 seconds. If the clipboard is blocked, it shows the text in a prompt so it can still be copied.
- **`Skills`** *(client)*:
  - **`uses(skill)`**: counts the projects that use a skill.
  - **`showProjects(skill)`**: sends a `filter-tech` event. Projects listens for it, filters itself and scrolls into view. Skills used in projects are underlined and clickable.
- **`Recognition`**: awards and certifications in two columns.
- **`Volunteering`**: roles in a two-column list.
- **`Photography`** *(client)*: the photo grid. Every fifth photo is shown larger, for rhythm. Selecting one opens the Lightbox.
- **`Lightbox`** *(client)*: the full-screen viewer. Use ← →, swipe (**`onPointerDown` / `onPointerUp`** compare where a swipe starts and ends), or Escape to close.
- **`Contact`**: your email in large type with a copy button, and your other links.

### `app/globals.css`
- **Design tokens** at the top (`:root` for light, `[data-theme="dark"]` for dark): change a colour there and the whole site follows. `--flow-low` and `--flow-high` colour the hero arrows.
- After that, one block per section, in page order.
- The last block switches off animations for visitors who prefer reduced motion.

---

## 7. Common edits

| I want to… | Do this |
|---|---|
| Change the accent colour | Edit `--accent` (and the dark version) in `app/globals.css`. |
| Reorder sections | Move the lines inside `<main>` in `app/page.js`, and the matching entries in `sections` just above. |
| Add a project link to a live demo | Add `demo: "https://..."` inside that project's `links`. |
| Hide the "Now" line | Set `now: ""` in `site`. |
