# GS Revision — GitHub Pages starter (v0.2)

A static, mobile-friendly revision website for TG SI Mains and UPSC CSE. This is the initial application framework, not completed study material. Computer Applications has been excluded. The existing Lothal demonstration is preserved for testing; it is not a verified chapter.

## Publish for the first time (no coding or Git installation required)

1. Sign in to https://github.com and open https://github.com/new.
2. Repository name: `gs-revision` (or choose another). Select Public for free GitHub Pages. Create the repository. Initializing with a README is optional; if it exists, replace it with this README during upload. Do not upload private reference materials.
3. Extract the supplied ZIP. Open the extracted folder. Select its **contents**, including `index.html`, `README.md`, `.nojekyll`, `assets`, `data`, `subjects`, `templates` and `coverage`.
4. In the new GitHub repository, select Add file → Upload files (for an empty repository, use the uploading an existing file link). Drag the extracted files and folders into the upload zone. Preserve their directory structure. Commit the changes to the `main` branch.
5. Confirm `index.html` appears directly in the repository root, not inside a nested ZIP or extra starter folder. If `.nojekyll` is missing, select Add file → Create new file, name it `.nojekyll`, and commit the empty file.
6. Open Settings → Pages. Under Build and deployment, set Source to Deploy from a branch, branch to `main`, folder to `/(root)`. Click Save. Wait for deployment.
7. The usual project Pages address is `https://YOUR-USERNAME.github.io/gs-revision/`. Use the actual address displayed by Settings → Pages. Check the Actions tab for errors if publication fails.

Official documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## File structure

- `index.html`: homepage.
- `data/subjects.js`: canonical subject and chapter catalogue; IDs must remain stable.
- `assets/css/style.css`: shared reading layout.
- `assets/js/app.js`: navigation, search, filters, theme and font-size settings.
- `assets/js/quiz.js`: reusable chapter MCQ engine.
- `assets/images/`: optional original or properly licensed illustrations.
- `subjects/<subject>/index.html`: subject-specific chapter list, populated from the catalogue.
- `subjects/<subject>/<chapter>.html`: actual notes and embedded MCQ data.
- `templates/`: chapter and coverage-report templates.
- `coverage/`: chapter source/quality audits. Only publish appropriate public-facing metadata.

## Add or update a chapter

1. Download the chapter update supplied in our conversation. Copy the chapter HTML to its specified subject folder. Keep relative paths and stable chapter IDs.
2. Replace `data/subjects.js` with the supplied updated catalogue (which contains the chapter path and status). Do not delete existing entries.
3. Add the supplied coverage report to its corresponding folder. Add any supplementary image files at their specified paths.
4. Upload these changed/new files to the **same** repository, preserving directories. Using the browser, navigate into each target directory and select Add file → Upload files; use repository-root upload for an update package that preserves full folder structure.
5. Commit. GitHub Pages will redeploy automatically. Refresh the website after deployment; no need to create another repository or change Pages settings.

To author a chapter manually, copy `templates/chapter-template.html` into the matching subject directory and fill in the stable chapter ID, independently written notes, sources, coverage and MCQs. Each quiz question uses a globally unique stable ID, prompt, model, four options, correct index (A=0, B=1, C=2, D=3), and explanation. Set the catalogue entry's path and status to planned, draft, review, pending, verified or demo as applicable. No chapter should be marked verified until the source audit is complete.

## Study and deployment notes

- Preparation order: Geography → Polity → Economy & Agriculture → History and Art & Culture → General Science and Science & Technology → Ethics → remaining components; Current Affairs integrated and updated continuously.
- Planned subjects and chapters have no fabricated content. Lothal is a demonstration only.
- Exam flags use “Important for TG SI” and “Important for UPSC CSE”.
- Open the extracted index.html locally, or use a static HTTP server (`python -m http.server 8000`).
- Progress is saved in the current browser using localStorage, when available. No login, server, analytics or paid services. Data is not synchronized between computer and phone and may be lost if browser storage is cleared.
- GitHub Pages is publicly viewable. Do not upload coaching PDFs, private files, unlicensed images, personal notes containing confidential information or the private PYQ database. Independently written study notes and properly licensed visual materials can be published.
- The package is not deployed by ChatGPT.
