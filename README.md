# Juha Kim — Portfolio

Personal portfolio served by GitHub Pages at <https://asutaroa.github.io/juhakim-portfolio/>.

Plain HTML, CSS and JavaScript — no framework, no build step. All content lives in `data/`; the layout code in `js/app.js` reads it. **Most updates only touch one file in `data/`.**

## Structure

```
index.html            Page shell: header, <main>, footer, script tags
css/main.css          All styles (design tokens at the top)
js/app.js             Router, language switching, page templates
data/
  ui.js               Interface text: navigation, buttons, headings (EN + KR)
  site.js             Profile, contact, resume path, About, education, skills, tools, languages
  projects.js         Projects (order = order on the Work page)
  experience.js       Experience entries
  recognition.js      Awards and scholarships
images/               Original photographs (kept at full size)
images/web/           Web-sized copies (max 1800px) used on the site
pdf/                  PDFs (project documents, resume)
```

## Pages (hash routes)

| URL | Page |
|---|---|
| `#/home` | Homepage (hero with current studies, Selected Highlights, four featured projects) |
| `#/work` | All projects, with filters |
| `#/work/<id>` | Project detail, e.g. `#/work/reweft` |
| `#/experience` | Experience |
| `#/recognition` | Awards & scholarships |
| `#/about` | Introduction, education, skills, tools, languages |
| `#/contact` | Contact |

Hash routes work on GitHub Pages without any server configuration, can be shared and refreshed, and support the browser's back/forward buttons. Old links such as `#projects` or `#about` are redirected to the new pages.

## Writing content

Every visible sentence is written in both languages:

```js
summary: { en: "English text", ko: "한국어 텍스트" }
```

If a Korean version is missing, the English text is shown.

### Add a project
1. Add images to `images/` (see naming below) and, for large photos, a resized copy to `images/web/`.
2. Copy an existing entry in `data/projects.js`, give it a new `id` (this becomes the URL), and fill in the fields. Leave out any section you don't have — it simply won't appear.
3. To feature it on the homepage, add its `id` to `featuredProjects` in `data/site.js`.

### Add photographs to a project, experience or award
Add objects to its `gallery` (projects) or `images` (experience, awards) list — as many as you like:

```js
{ src: "images/web/style-shop-01.jpg",
  alt: { en: "Opening day at The Style Shop Korea", ko: "The Style Shop Korea 오프닝 현장" },
  caption: { en: "Opening day", ko: "오프닝 당일" } }
```

- Photographs fill a 3:2 frame (the first image of a project gallery is 16:9). If the crop cuts something important, add `position: "50% 30%"` (horizontal, vertical focal point).
- Posters, slides and screenshots: add `fit: "contain"` — they are then shown whole on a stone mat, never cropped.
- Every image opens full-screen (uncropped, with its caption) when clicked.

To give a project a cover image, set `cover: { src: "...", fit: "contain" | "cover", position: "...", alt: { en, ko } }`. Projects without a cover use a typographic cover automatically. If an image file is missing, the site falls back gracefully (typographic cover, or the image is left out) instead of showing a broken image.

See **`CONTENT-CHECKLIST.md`** for the assets and details still to be supplied.

### Update experience or awards
Edit `data/experience.js` or `data/recognition.js`. To link an entry to a project, set `project: "<project id>"`.

### Edit translations / interface text
Edit `data/ui.js` (navigation, buttons, page intros) or the `{ en, ko }` text in the other data files.

### Replace the resume
Upload the PDF as **`pdf/juha-kim-resume.pdf`** (same name every time). The "CV" navigation link (opens the PDF in a new tab), "View Resume" and "Download Resume" (saved as `Juha_Kim_Resume.pdf`) appear automatically. Until that file exists they are simply not shown — never a broken link. (To use a different filename, change `resume.file` / `resume.downloadName` in `data/site.js`.)

## Asset naming

- Lowercase, hyphenated, no spaces: `style-shop-opening-01.jpg`
- Start with the project / experience id, then what it shows, then a number: `<id>-<subject>-<nn>.jpg`
- Covers: `<project-id>.jpg` (e.g. `images/reweft.jpg`)
- PDFs: `pdf/<project-id>.pdf`
- Put the original in `images/`, and a web copy (long edge ≤ 1800px) in `images/web/`. On a Mac:
  `sips -Z 1800 -s format jpeg -s formatOptions 80 images/x.jpg --out images/web/x.jpg`

## Cache busting

`index.html` loads the CSS and scripts with a `?v=…` version. After changing a file in `css/`, `js/` or `data/`, bump that number so returning visitors get the new version.

## Preview locally

```
python3 -m http.server 8000
```
then open <http://localhost:8000/>.

## Notes

- The resume check sends one `HEAD` request for `pdf/juha-kim-resume.pdf`; until the file is uploaded, the browser console shows a single expected 404 for it.
- Original assets that are no longer shown on the site are kept in the repository.
