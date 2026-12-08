# Project organization

- Keep `index.html` as the only HTML page in the project root.
- Put every new inner page in `innerpages/`, with a clear, descriptive filename. Link to it using the correct relative path from the homepage and other pages.
- Keep images, fonts, stylesheets, and scripts in the appropriate locations under `assets/`; reuse existing shared assets where possible.
- `innerpages/legacy-redirects/` is for archived redirects, not new pages.
- Existing inner-page entries repeat shared prototype markup. When updating shared markup or adding a view, keep the relevant entries and navigation consistent and verify that direct page URLs and relative asset links work.
- Do not move or delete existing files unnecessarily, and preserve the homepage and existing page behavior unless a change is requested.
