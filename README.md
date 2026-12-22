# AI Finance Learning Hub (BBA)

A responsive, browser-based interactive learning resource for Financial Management. It is designed as an educational prototype for a faculty-development project and classroom demonstration.

## Features
- Four learning units: Introduction to Financial Management, Time Value of Money, Capital Budgeting, and Financial Statement Analysis.
- Interactive NPV, ROI and simple payback calculators.
- Ten-question formative quiz with score and explanations.
- Applied case study: fictional café expansion decision.
- Finance Learning Coach demonstration with prepared, rule-based responses.
- Responsive layout for desktop, tablet and mobile.

## Important note about the AI demonstration
The Finance Learning Coach in this starter project is a **prepared-response demonstration**, not a live generative-AI integration. It does not send student questions or data to an AI provider. This makes the project safe to publish as a static GitHub Pages site without exposing an API key.

For a later live AI version, connect a server-side backend or approved institutional AI gateway. Never place an AI provider secret/API key in `script.js`, HTML, or any public GitHub repository.

## Run locally
1. Download and unzip the project.
2. Open the `ai-finance-learning-hub` folder.
3. Double-click `index.html` to open it in a modern browser.

No package installation or build step is required.

## Publish using GitHub Pages
1. Sign in to GitHub and create a new **public** repository, for example `ai-finance-learning-hub`.
2. Keep the repository name simple. Do not upload student personal data, confidential university material, or private API keys.
3. Upload `index.html`, `styles.css`, `script.js`, and this `README.md` to the repository's root (top-level) folder.
4. Open the repository's **Settings**.
5. Select **Pages** from the left menu.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main` and folder `/ (root)`, then click **Save**.
8. Wait for GitHub Pages to publish. The Pages screen will show the website URL, usually `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.
9. Open that URL on a phone and laptop and test all sections.

GitHub's Pages interface can change. If the menu labels differ, consult the official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Suggested FDP demonstration (8–10 minutes)
1. Introduce the learning problem: students need to connect finance concepts with decisions.
2. Open a learning unit and explain one concept.
3. Change the NPV calculator inputs and discuss how the discount rate affects project value.
4. Attempt two or three quiz questions and review the feedback.
5. Present the Brew & Bean case and ask groups to recommend an investment decision.
6. Show the Finance Learning Coach and clearly explain that the current version is a safe prepared-response prototype.
7. Explain how you would evaluate student learning before and after using the resource.

## Suggested classroom implementation and evaluation
- **Before the activity:** conduct a short diagnostic quiz.
- **During the activity:** use the lesson cards, calculator and case study in pairs or groups.
- **After the activity:** repeat a parallel quiz and collect student feedback.
- Compare pre- and post-activity scores. Report the number of participants and method transparently; do not claim improvement unless the data support it.

### Example learning outcomes
By the end of the learning activity, students should be able to:
1. Explain the investment, financing and dividend decisions.
2. Calculate and interpret basic NPV, ROI and payback results.
3. Distinguish accounting profit from cash flow.
4. Use financial evidence to justify a business recommendation.
5. Critically review AI-assisted explanations.

## Academic and ethical safeguards
- The case company and case figures are fictional and intended for teaching.
- Calculator results depend on stated assumptions and are not investment advice.
- Check AI-assisted content and calculations before classroom use.
- Ask students to disclose AI assistance and verify important claims.
- Do not upload identifiable student data to public AI services.
- Provide an accessible alternative for students who cannot use a device.

## Project structure
```text
ai-finance-learning-hub/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Possible next enhancements
- Add a faculty-editable question bank.
- Add a downloadable lesson handout.
- Add a server-side live AI tutor using an approved AI service.
- Add anonymous pre-test/post-test data collection with informed consent.
- Add accessibility review and bilingual English-Hindi content.
