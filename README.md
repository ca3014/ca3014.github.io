# Chen Ai · Personal website

[Home](https://ca3014.github.io/) · [Research](https://ca3014.github.io/research/) · [Teaching](https://ca3014.github.io/teaching/) · [Notes](https://ca3014.github.io/notes/)

GitHub Pages serves the root of the main branch. The site uses static HTML, CSS and a small script for searching the notes. The .nojekyll file keeps the site independent of the previous template.

## Editing

- Update the biography, education, contact details and featured subjects in [index.html](index.html). Keep the description in the head in sync with the biography.
- The CV link is on the homepage only. Replace [assets/Chen-Ai-CV.pdf](assets/Chen-Ai-CV.pdf) with the public version of your CV to keep the URL unchanged.
- [Research](research/index.html) contains current work and selected publications. Add a section for a new line of work or a list entry for a new paper.
- [Teaching](teaching/index.html) lists teaching roles by institution. To add a term, edit the course’s term field. Link your own teaching materials under the relevant course.
- Add or edit subjects in [notes/index.html](notes/index.html). Each subject has a details element with a stable id for links from the homepage. Update the file count in its summary when adding a link. If the number of subjects changes, update the homepage link label.
- Keep the original file permissions and credit the authors of shared materials. The site links to Google Drive without hosting copies of course files.
- Edit [assets/site.css](assets/site.css) for layout and typography. The portrait is stored in [assets/chen-ai.jpg](assets/chen-ai.jpg).

## Local preview

Run `python3 -m http.server 8000` in this directory and open [localhost](http://localhost:8000/). No build step or package installation is required.

## Credits

The original Academic Pages template is preserved in [the archive branch](https://github.com/ca3014/ca3014.github.io/tree/archive/academicpages-2023). The original LICENSE accompanies that template. The fonts are distributed under the SIL Open Font License. See the licenses for [DM Sans](assets/fonts/DMSans-OFL.txt) and [Lora](assets/fonts/Lora-OFL.txt). The portrait and linked course materials belong to their respective owners.
