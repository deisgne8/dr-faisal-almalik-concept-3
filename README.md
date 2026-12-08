# Dr. Faisal Almalik — website prototype

## Folder structure

- `index.html` — homepage
- `innerpages/` — 41 individual HTML entry files, plus the original `pages.html` wireframe. Each entry opens its corresponding view by default. The prototype currently repeats the shared page markup in these entry files; styles and interaction scripts remain shared in `assets/`. If you edit a page section directly in HTML, synchronize that section across the entry files.
- `innerpages/legacy-redirects/` — archived redirect files from the earlier folder structure. Their old root-level URLs no longer resolve; use the page entry files directly in `innerpages/`.
- `assets/css/` — shared and page-specific stylesheets
- `assets/js/` — shared wireframe and interaction scripts
- `assets/` — images, video, logos and homepage language script
- `assets/reference/` — supplied reference files
- `tools/` — supplied asset helper

## Adding pages

Place new inner-page HTML files directly in `innerpages/`, and keep the homepage as the only HTML file in the project root. Store new assets in `assets/`, link to pages and assets with the correct relative paths, and check both direct URLs and navigation. The archived `innerpages/legacy-redirects/` folder is not for new pages. See `AGENTS.md` for project organization instructions.

## Run locally

From this folder, run:

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173/`. The forms, payments and administration are demonstrations, not live services.
