# AI Finance Learning Hub — GitHub Pages

A responsive, premium university-style Financial Management learning resource for BBA students, curated by **Dr. Swati Srivastava**.

## Included
- Four learning units with expandable on-page study notes and downloadable detailed plain-text notes
- NPV, ROI and Payback Period calculators
- Ten-question assessment with score and answer explanations
- Fictional Brew & Bean café case study and worksheet
- Finance Learning Coach in clearly labelled demo mode (prepared explanations; no external AI connection)
- Browser-local student progress tracking
- Completion certificate that can be printed or saved as PDF after all four units are marked complete and the quiz score is at least 70%
- Responsive layout for mobile and desktop

## Files
- `index.html` — page structure and content
- `styles.css` — visual design and responsive styling
- `app.js` — calculators, quiz, local progress, coach and certificate behaviour
- `notes/` — four detailed unit notes and the café case worksheet

## Deploy to your existing repository
Repository: `swatisrivastava24-ops/Learning-resource-_FM`

1. Download and extract the ZIP package.
2. Open your repository on GitHub and select the `main` branch (or the branch currently used by GitHub Pages).
3. Back up your existing files before replacing anything.
4. Upload the contents of this package to the repository's publishing root. Keep the folder structure, especially the `notes/` folder. Do not upload the outer ZIP file as the website.
5. Commit the changes to the publishing branch.
6. In **Settings → Pages**, confirm the publishing source. If the site currently publishes from `main` and `/ (root)`, keep that setting. If it uses GitHub Actions, retain the existing workflow and ensure the published artifact contains these files.
7. Open the **Actions** tab (if using Actions) and wait for the Pages deployment to complete.
8. Visit `https://swatisrivastava24-ops.github.io/Learning-resource-_FM/` and hard-refresh the browser.

## Important notes
- GitHub Pages serves a public website. Do not add private student records, passwords, API keys or confidential information to this repository.
- Student progress is saved only in the same browser/device using local storage. It is not synced across devices and is not visible to the instructor.
- The Coach is a prepared-response demonstration, not a live generative AI integration. A live AI service would require a secure backend; never put a secret API key in public JavaScript.
- The certificate is a locally generated learning-completion acknowledgement, not an accredited university certificate.
- The study notes are introductory learning aids. Align them with the prescribed syllabus, textbook and instructor guidance before formal assessment.

## Local preview
Open `index.html` in a modern browser. For best results, use a simple local web server or GitHub Pages preview so relative downloads behave consistently.
