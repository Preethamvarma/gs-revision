# Strike Goal

Open index.html to preview. Back up the existing homepage in Git before replacing it. Copy index.html and the entire strike folder into the same publishing directory as your current homepage. Keep the existing Pages settings. This guide is optional. No build or installation is required.

Old chapter files remain accessible by their direct URLs until you archive them outside the published folder. The new catalogue starts empty. Daily goals stay in this browser and are separate for each local date.

## Add a chapter or test

Create a standalone page such as notes/geography/maps.html. Use ../../strike/style.css and a return link to ../../index.html#notes/geography from that location. In strike/catalog.js add the following object inside the relevant chapters array. Separate additional objects with commas.

    {"title":"Maps","path":"notes/geography/maps.html"}

Use the same format inside tests.Prelims or tests.Mains for practice pages. These are indexes only. Each linked page supplies its own content and interactions. Paths are relative to index.html. Use trusted local paths only.

## Editorial approach

Start with the NCERT explanation in simple language. Record the class, edition, chapter and relevant map or figure. For each topic, group past questions by year, paper and concept. Capture the distinction tested in Prelims and the argument required in Mains. Add only relevant, dated current developments from January 2026 onward and cite the source. Keep original practice separate from actual questions. Keep private solution books out of the public repository.

## Publish to the existing repository

1. Download and extract the ZIP.
2. In the repository, open the branch and folder currently published by GitHub Pages (often main and /).
3. Replace index.html and add the entire strike/ directory, keeping its internal file names. The ZIP itself should not be uploaded as the website.
4. Commit the changes. There is no need for a new repository or a change to the existing Pages publishing settings.

The homepage is intentionally separate from the old subject pages. You can retain their history in Git and remove the old published files later if you choose. The new site never displays the old fixed chapter counts or catalogue.
