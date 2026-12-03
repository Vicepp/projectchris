# Paul Phillip Christopher — Portfolio

A static portfolio site. No build step, no dependencies, no framework — plain HTML, CSS and JavaScript.
All content lives in **one file**: `assets/js/data.js`.

Design template, palette and section order follow the AI Creator Framer reference:
`#070707` background, Inter + Fragment Mono, 20px card radius, `#fc5b34` orange accent with `#0099ff` blue.

---

## View it locally

From this folder, run any one of these, then open the URL it prints:

```bash
npx serve .            # Node
python -m http.server  # Python  -> http://localhost:8000
```

> Open the files by double-clicking instead and the Cases / News detail pages won't load,
> because browsers block `file://` pages from reading query strings the same way. Use a server.

---

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo.
3. Framework preset: **Other**. Build command: *(leave empty)*. Output directory: *(leave empty / `.`)*.
4. Deploy.

Nothing else is needed — it's a static site. Do not enable `cleanUrls` unless you want `/about`
instead of `/about.html`; both work, the navigation highlights correctly either way.

---

## Pages

| File | What it is |
|---|---|
| `index.html` | Home — hero, benefits, stats, news, services, cases, reviews, FAQ |
| `about.html` | Full bio, experience timeline, process, skills, education, certifications |
| `services.html` | All six services, process, deliverables, FAQ |
| `projects.html` | **All projects**, grouped, with live and GitHub links |
| `answers.html` | AI & automation answers for job applications |
| `cases.html` | Filterable grid of all case studies |
| `case.html` | Case detail template — renders `case.html?id=<slug>` |
| `news.html` | **Your blog + YouTube** — filterable by Article / Video / Short / Long |
| `post.html` | Article & video template — renders `post.html?id=<slug>` |
| `contact.html` | Contact form, direct details, FAQ |

Header, footer, page transitions, cursor and loader are injected into every page by
`assets/js/main.js`, so the template stays identical everywhere. You never edit them per page.

---

## Add a new CASE (portfolio item)

Open `assets/js/data.js`, find `cases: [`, and copy an existing block:

```js
{
  slug: "my-new-case",              // unique — becomes case.html?id=my-new-case
  title: "My New Case",
  category: "Underwriting",         // see the category list below
  featured: true,                   // true = also shows on the home page
  year: "2026",
  client: "Client name",
  role: "Your role",
  tagline: "One sentence that sells the result.",
  tools: ["Excel", "Power BI"],
  metrics: [
    { value: "3",  label: "What that number means" },
    { value: "↓",  label: "Something that went down" },
    { value: "1",  label: "Something unified" }
  ],
  challenge: "One paragraph on the problem as it actually was.",
  approach: [ "What you did.", "And then this.", "And this." ],
  outcome:  [ "What changed.", "And this.", "And this." ]
}
```

### Optional case fields

```js
  links:   [ { label: "Live site", url: "https://..." },          // labels starting with Live / Site / App / Demo
             { label: "Source code on GitHub", url: "https://..." } ], // get a green "Live" badge on the card
  testing: [ "How it was tested, or a bug and its fix." ],         // adds a "How I tested it" section
  note:    "Small print shown under the outcome."
```

New categories with their own colour and icon: `Integrations`, `Web Development`, `Apps & Games`,
`Video & Content`, `Data Science`.

## The Projects page (`projects.html`)

Lists every case, grouped. Groups live in `projectGroups:` in `data.js`. To add a project, add its case
under `cases:`, then put its `slug` in one group's `slugs` list. The counts update themselves.

## The AI & Automation page (`answers.html`)

Written answers to common application questions (portfolio links, an AI agent you built, an API/webhook
integration, an automated reporting workflow). They live in `answers:` in `data.js`, and each answer
links to the cases that back it up.

**Categories** get their own colour and icon automatically. Supported out of the box:
`Underwriting`, `Operations`, `AI & Automation`, `Business Intelligence`, `Supply Chain`,
`Systems`, `Analytics`. A new category still works — it just falls back to the default
orange glow and grid icon. To give it its own look, add it to `CASE_GLOW` and `CASE_ICON`
near the top of `assets/js/main.js`.

The filter chips on `cases.html` build themselves from whatever categories you've used.

---

## Add a YOUTUBE VIDEO

In `data.js`, find `posts: [`. There's a commented-out block at the bottom with two ready
examples — delete the `/* ---- ... ---- */` wrapper around them and fill in the real values:

```js
{
  slug: "underwrite-a-deal-in-20-minutes",   // unique
  type: "video",
  length: "long",                            // "long" or "short" (Shorts use a 9:16 player)
  title: "How I Underwrite a Multifamily Deal in 20 Minutes",
  date: "2026-09-01",                        // YYYY-MM-DD — the feed sorts newest first
  readTime: "20 min watch",
  category: "Underwriting",
  youtubeId: "dQw4w9WgXcQ",                  // <- just the ID, see below
  excerpt: "A full walkthrough, broker package to go/no-go."
}
```

**Finding the ID:** it's the part after `v=` (or after the last `/` on a share link).

- `https://www.youtube.com/watch?v=**dQw4w9WgXcQ**`
- `https://youtu.be/**dQw4w9WgXcQ**`
- `https://www.youtube.com/shorts/**dQw4w9WgXcQ**`

The thumbnail is pulled from YouTube automatically and the video embeds itself on the
detail page. Nothing else to do.

Also update `youtube:` near the top of `data.js` with your real channel URL — it's
currently a placeholder (`https://www.youtube.com/@yourchannel`).

---

## Add a BLOG ARTICLE

Same `posts: [` array, `type: "article"`, plus a `body` made of blocks:

```js
{
  slug: "my-article",
  type: "article",
  length: "long",              // "short" for a quick read
  title: "My Article Title",
  date: "2026-09-10",
  readTime: "5 min read",
  category: "Underwriting",
  excerpt: "The one-line hook shown on the card and in bold at the top.",
  body: [
    { t: "h2",    v: "A section heading" },
    { t: "p",     v: "A paragraph." },
    { t: "list",  v: ["First bullet", "Second bullet"] },
    { t: "quote", v: "A pulled-out line that carries the point." }
  ]
}
```

Block types: `h2`, `h3`, `p`, `list` (array of strings), `quote`. Write plain text —
special characters are escaped for you, so no HTML needed and nothing can break the page.

---

## Things to change before you go live

1. **`youtube:`** — replace the placeholder channel URL in `data.js`.
2. **`reviews:`** — three placeholder testimonials are in `data.js` marked `placeholder: true`.
   Replace the text/author/title and delete the `placeholder: true` line to remove the dashed
   "unfilled" styling. Delete any you don't fill.
3. **Your name** — the site uses `Paul Phillip Christopher`, matching your LinkedIn display name.
   Your résumé header reads `PAUL, CHRISTOPHER PHILLIP`, which orders it differently. If the
   résumé version is the one you want, change `name:` and `shortName:` at the top of `data.js`.
4. **University** — the site shows `University of Uyo` from your résumé. Your LinkedIn lists
   University of Ibadan. Fix whichever is wrong so they match.
5. **A photo** — the site is currently typographic with no portrait. Drop a headshot into
   `assets/img/` and add it to the About page if you want one.

---

## Contact form

By default the form opens the visitor's own email app with everything pre-filled. Nothing is
stored or transmitted by the site, which is why it works on any static host with zero setup.

To collect submissions automatically instead, use [Formspree](https://formspree.io) (free tier):

1. Create a form there and copy your endpoint, e.g. `https://formspree.io/f/abcdxyz`.
2. In `contact.html`, change the opening tag to:
   ```html
   <form id="contact-form-disabled" action="https://formspree.io/f/abcdxyz" method="POST">
   ```
   Renaming the `id` is what switches off the mailto behaviour in `main.js` and lets the
   browser post the form normally.

---

## Motion

Page transitions, the loader, scroll reveals, counters, the rotating hero word, magnetic
buttons, card glow and the custom cursor all live in `assets/js/main.js`.

Every one of them is disabled automatically for visitors who have
`prefers-reduced-motion: reduce` set in their OS — the site stays fully usable and readable
with all animation off.

---

## Structure

```
index.html  about.html  services.html
cases.html  case.html   news.html  post.html  contact.html
assets/
  css/style.css     all styling and animation
  js/data.js        ← the only file you normally edit
  js/main.js        template injection, renderers, motion
  img/              (empty — put photos here)
CHRIS 7.30 resume.pdf   linked from the site as "Download résumé"
```
