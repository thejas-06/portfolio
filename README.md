# Thejas AN — Local portfolio

Active folder: `D:\Thejas\thejas project\thejas-portfolio-source`.

## Run locally

```powershell
npm run dev
```

For a fresh checkout, run `npm ci` first. Dependencies stay in this project's `node_modules`; `.npmrc` keeps npm's cache in `.npm-cache`. Never install global packages. If Python tooling is needed later, use a project-local `.venv`.

## Build and verify

```powershell
npm run build
npm run check
npm run preview
```

Production output is `dist`. The page is prerendered, then hydrated with React. Three.js loads in a separate chunk. Local changes are not published automatically.

## Current presentation

- Full name: Thejas AN. No job title or single-role positioning.
- Four selected-project cards: Lecture transcription & summarization, Metro forecasting, Bank churn, and Armor.
- All 15 projects remain searchable and filterable.
- Every project has a visible GitHub link, separate from the case-study action, including inside case studies.
- Shree Adventure has freelance context without an oversized feature.
- Shape controls are removed; the motion toggle remains for accessibility.

## Editing

- `src/projects.js`: profile, project content, order, repositories, FAQ.
- `src/main.jsx`: components and interactions.
- `src/styles.css`: responsive layout and states.
- `src/Scene.jsx`: reflective 3D scene.
- `scripts/check.mjs`: content and build checks.
- `AGENTS.md`: persistent preferences for future changes.

## Reference review

All four projects in `D:\Thejas\thejas project\portf` were inspected through source, without browser control:

- `3d-Portfolio`: 3D depth and focused project presentation.
- `3D-Portfolio 1`: separate GitHub actions and card hover depth.
- `Portfolio`: source links alongside project information.
- `Portfolio 1`: readable project rows with contextual details.

These patterns were adapted using existing dependencies. Reference code, personal details, testimonials, models, and screenshots were not copied.

## Evidence and limits

Project facts come from the supplied 15 READMEs. Metrics remain attributed and were not independently reproduced. Team attribution and relevant limitations appear in case studies. Project artwork is illustrative rather than a screenshot.

The email came from the public GitHub profile. The name and LinkedIn were confirmed by the user. No resume, employment availability, business results, or testimonials were invented.

All supplied repository URLs are linked, including Shree Adventure. GitHub controls repository visibility, so private or unavailable repositories may require access.

Checks cover project coverage, direct links, internal anchors, full-name usage, removed controls, project order, and a lazy 3D bundle. Browser and visual tests are intentionally skipped at the user's request.

## Recruiter reading order

The order prioritizes documented engineering depth, evaluation transparency, and concrete workflows rather than a claimed job title. The first four are featured; the complete collection follows the same order.

1. **Lecture transcription & summarization:** recording reliability, durable transcript revisions, source inspection, model evaluation tooling, and 79 README-reported regression tests. The QLoRA adapter remains experimental; no held-out improvement is claimed.
2. **Metro flow forecasting:** temporal feature pipelines, recursive forecasts, API contracts, and a dashboard across 83 stations.
3. **Bank customer churn:** model comparisons, threshold calibration, TreeSHAP explanations, API serving, and Docker packaging.
4. **Armor financial intelligence:** distinctive multilingual audio, classification, entity extraction, and structured output. Team credit is retained; component ownership is not invented.
5. **Shree Adventure:** real freelance context and a clear package-to-enquiry workflow.
6. **Textbook grounded RAG:** a specific user problem with retrievable passages and page references.
7. **AttenFace:** vision inference, vector search, persistence, and teacher review.
8. **PAUSE:** memorable interaction backed by pose geometry, buffering, and cooldown safeguards.
9. **Product recommendation system:** multiple recommendation strategies and a working interface.
10. **LAN file transfer:** useful full stack functionality and file management depth.
11. **Employee attrition analysis:** comparative modeling and candid minority-class recall reporting.
12. **Regression comparison:** systematic evaluation of ten algorithms and error tradeoffs.
13. **AI interview agent:** useful interface breadth, but comparatively limited model and evaluation documentation.
14. **Real time face recognition:** a focused capture-to-recognition foundation.
15. **Insurance cost estimation:** a simpler regression-to-interface project with limited evaluation evidence.
