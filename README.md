# Anulekha Datta, portfolio website

GitHub builds this site by itself. After every change you commit, the live site updates within about 10 minutes.

## Add or change content

| To do this | Edit this |
|---|---|
| Add your GitHub link or photo | `_config.yml` |
| Add an update to the home page | `_data/updates.yml` |
| Write a note | Copy `templates/new-note.md` into a new file in `_notes` |
| Add a research project | Copy `templates/new-research.md` into a new file in `_research` |
| Add a publication | `_data/publications.yml` |
| Change LeetCode, certificates or other code | `_data/code.yml` |
| Add a course project | `_data/coursework.yml` |
| Change education, teaching or skills | `_data/about.yml` |
| Change your biography | `about.html` |

To edit a file on GitHub, open it, click the pencil, make the change and click **Commit changes**.

## Write a note

1. On the main page of the repository, click **Add file**, then **Create new file**.
2. Name it `_notes/my-first-note.md`. Use small letters and hyphens. The name becomes the web address.
3. Paste in the text of `templates/new-note.md` and write your note.
4. Click **Commit changes**.

The Notes page, the menu and the home page pick it up automatically. The Notes menu item is hidden until there is at least one note.

## Good to know

- To move a finished project, change `status: current` to `status: earlier`.
- `order` sets the order of projects. 1 comes first.
- If a title or text contains a colon, put it in double quotes.
- Everything in this repository is public. Do not upload anything with your phone number or address.
- If a change does not appear, open the **Actions** tab. A red cross there shows which file has the error.

The typeface is Albert Sans, used under the SIL Open Font License (see `assets/fonts`).
