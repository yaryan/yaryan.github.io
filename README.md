# Yashaswi Aryan — Portfolio

Single-page portfolio targeting Data Science, Data Analytics, BI Analyst, and Applied AI / Research roles.

## Design

Dark editorial layout with a mustard accent (`#FFD23F`). Fraunces for display headlines, Inter for body, JetBrains Mono for every metric. The hero leads with a **Selected Results ledger** that puts the three strongest project metrics above the fold (Boston 15.2% MAPE, WOLF 0.86% MAPE, CNN-LSTM 94%). Each project card includes a small inline SVG visualization of its own result.

## Files

- `index.html` — content and structure
- `styles.css` — design system, layout, animations
- `script.js` — hero word stagger, scroll reveals, project filter, mobile nav

## Before publishing

1. **Add the resume PDF**: drop `Yashaswi_Aryan_Resume.pdf` into the same folder.
2. **Fill in LinkedIn**: replace `YOUR-LINKEDIN-HERE` in `index.html` (one occurrence in the contact section).
3. **Verify project links**: the Boston demo and GitHub URLs are wired up; the WOLF, Video Anomaly, and ScholarLens cards use `#` placeholders. Replace with real GitHub, Hugging Face, or write-up URLs.
4. **Confirm contact handles**:
   - email: `aryan.y@northeastern.edu`
   - github: `github.com/yaryan`
   - hugging face: `huggingface.co/aryanya99`
   - update any in the contact section if different.
5. **DOI / Springer link**: add the real publication URL on the Research card if you have it.

## Publishing

### GitHub Pages
1. Create a repo named `yashaswi9903.github.io`.
2. Upload `index.html`, `styles.css`, `script.js`, and the resume PDF.
3. Settings → Pages → deploy from `main` branch, root folder.
4. Site appears at `https://yashaswi9903.github.io`.

### Netlify drag-and-drop
Drag the folder into the Netlify deploy area.

### Vercel
Push to GitHub, import the repo, deploy with default static-site settings.

## Notes

- Project filter pills let recruiters narrow to one domain (CV, Tabular ML, LLMs, NLP/IR, Audio).
- Inline SVG mini-charts in each project card show the result visually (bar comparison, line overlay, heatmap, cluster scatter) without external dependencies.
- Respects `prefers-reduced-motion`; all animations have fallbacks.
- Keyboard navigable with a skip link and visible focus rings.