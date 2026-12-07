# COMP229 Assignment 4 — strict teacher checklist

## 1. Local installation
Copy `.env.example` to `.env`; configure `MONGO_URI` and `JWT_SECRET`. Never commit credentials. Run `npm install`, `npm install --prefix client`, then `npm run dev`. Open http://localhost:5173.

## 2. Unit testing
Run `npm test` and `npm run test --prefix client`. Screenshot the successful console output. If failures occur, correct them before submitting.

## 3. Cypress E2E (required)
Run the site locally (`npm run dev`) and in a second terminal run `npm run cypress:open` to record the Cypress test runner, or `npm run test:e2e:cypress` for automated video output. Save the Cypress recording, test code, and passing result screenshots. Cypress may download a browser binary on first run. Playwright is included as an optional extra, NOT a substitute for Cypress.

## 4. Performance optimization
Run `npm run build --prefix client`; use browser DevTools > Lighthouse on the deployed site, record the scores and identify one real improvement (e.g. resize large images). Capture before/after results; do not claim measured improvements without measurements.

## 5. Cloud deployment
Create a MongoDB Atlas cluster, database user, and network access rules; get the Atlas URI. Push the project to GitHub without `.env`. On Render create a Web Service from the repo (or use `render.yaml`), set `MONGO_URI` and `JWT_SECRET` as environment variables, build `npm install && npm run build`, start `npm start`. Verify homepage, navigation, sign-in, CRUD and contact submission on the deployed URL. Copy the real URL into the report.

## 6. CI/CD branch demonstration
Take a BEFORE screenshot of the deployed homepage. Run `git checkout -b feature/assignment4-ci-update`; change visible text on Home.jsx (e.g. add a paragraph); `git add . && git commit -m "Demonstrate CI/CD content update" && git push -u origin feature/assignment4-ci-update`. Open GitHub PR, merge to main, wait for CI and Render deploy, refresh the deployed site, take AFTER screenshot. Record the actual PR/commit URLs.

## 7. Submission
Teacher explicitly requests (1) deployed app URL, (2) GitHub URL, (3) Word document with screenshots. Include unit test results, Cypress recording/code/snapshots, performance evidence, deployed website and CI/CD before/after. Do not use invented screenshots or results.
