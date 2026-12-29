# Easy-to-Edit Guide — The Privacy Desk

Every content section on **The Privacy Desk** is stored in one simple JavaScript data file. You can edit these files directly on GitHub (click the pencil icon) without touching the core HTML, CSS, header, or footer.

| What you want to edit or add | File to open |
|---|---|
| **Blog posts (with cover & inline images)** | `posts.js` (put images in `assets/blog/`) |
| **About & Privacy Policy text sections** | `pages-content.js` |
| **Privacy tools** | `tools-data.js` (+ copy `tools/_tool-template.html`) |
| **Resources & product icons** | `resources.js` (+ `brand-icons.js`) |
| **Contact email, tagline, social links** | `site-config.js` |

---

## 1. Add a New Blog Post with Image & Text (`posts.js`)
1. Upload your image (`.jpg`, `.png`, `.webp`, or `.svg`) into the **`assets/blog/`** folder.
2. Open **`posts.js`** and paste this block at the **top** of `window.TPD_POSTS` (right after `[`):

```js
{
  id: "post-006",
  date: "2026-05-01",
  category: "Guides",
  tags: ["privacy", "security"],
  title: "Your New Article Title",
  image: "assets/blog/your-cover-image.jpg",
  imageAlt: "Short description of the cover image",
  imageCaption: "Optional caption shown below the cover image",
  excerpt: "1–2 sentence summary shown on Home and Blog pages.",
  content: [
    "First paragraph of your article.",
    { heading: "Section Subheading" },
    "Second paragraph explaining your point clearly.",
    { image: "assets/blog/your-inline-diagram.png", alt: "Diagram description", caption: "Optional caption" },
    { list: ["First bullet point", "Second bullet point"] },
    { tip: "Optional highlighted privacy tip." }
  ]
},
```
**Automatic updates:** Blog page, Home "Latest from the Blog" card (with cover image), reading time, category filter chips, and `Ctrl+K` Quick Search!

---

## 2. Edit or Add Text Sections in About or Privacy Policy (`pages-content.js`)
Open **`pages-content.js`** — no HTML editing required!

### Add a text section to **About** (`index.html#about`)
Add an object inside `about.sections`:

```js
{
  heading: "Our Mission",
  paragraphs: [
    "First paragraph explaining your mission.",
    "Optional second paragraph."
  ],
  list: ["Optional bullet point one", "Optional bullet point two"]
}
```

### Edit or add a text section to **Privacy Policy** (`privacy.html`)
Add an object inside `privacyPolicy.sections`:

```js
{
  heading: "Your New Policy Section",
  paragraphs: [
    "Write your policy text here in plain language."
  ]
}
```

---

## 3. Add a New Privacy Tool (`tools/_tool-template.html` + `tools-data.js`)
1. Copy **`tools/_tool-template.html`** and rename it (e.g., `tools/my-tool.html`).
2. Add your tool UI inside `<main>` and link your JS file at the bottom. (Header, Footer, Theme toggle, More Tools bar, and `Ctrl+K` Search are injected automatically!)
3. Add **one object** to **`tools-data.js`**:

```js
{
  id: "my-tool",
  name: "My New Privacy Tool",
  href: "tools/my-tool.html",
  category: "Web & Tracking",
  badge: "New · 100% Local",
  featured: false,
  desc: "Short 1-sentence description of what it does locally.",
  keywords: "search keywords here",
  icon: "checkup"
},
```
**Automatic updates:** Tools Hub (`tools.html`), Footer on every page, More Privacy Tools switcher, and `Ctrl+K` Quick Search!

---

## 4. Add a New Resource / Product (`resources.js` + `brand-icons.js`)
Open **`resources.js`**, find the category (e.g. `email`, `browsers`, `vpn`), and paste one object inside `items: [ ... ]`:

```js
{
  name: "Proton Calendar",
  icon: "proton-mail",          // Any key from brand-icons.js (or leave blank for monogram)
  iconUrl: "",                  // Optional: path like "assets/my-icon.svg"
  replaces: "Google Calendar",
  url: "https://proton.me/calendar",
  level: "Beginner",            // Beginner | Intermediate | Advanced
  tag: "Open Source",
  jurisdiction: "Switzerland",
  platforms: ["Web", "iOS", "Android"],
  openSource: true,
  freeTier: true,
  desc: "End-to-end encrypted calendar that protects event titles, locations, and attendees."
},
```
To add a brand-new product icon, either add a 3-line SVG entry to **`brand-icons.js`** OR upload an `.svg`/`.png` into `assets/` and set `iconUrl: "assets/my-icon.svg"`.

---

## 5. Update Contact Email or Social Media Links (`site-config.js`)
Open **`site-config.js`** and update `email`, `tagline`, or `socials`. Every page's header and footer updates automatically.
