# Downloaded ZIP contents

When downloading this repository from GitHub with **Code → Download ZIP**, the source files are inside the single top-level folder that GitHub adds to the archive, for example `QUEUER-work/` or `QUEUER-main/`.

After extracting the ZIP, verify that these required source files are present:

- `index.html` — the app shell you can serve locally.
- `src/app.js` — browser queue workflow and rendering logic.
- `src/queueUtils.js` — validation, queue-position, and notification helpers.
- `src/styles.css` — responsive UI styling.
- `scripts/dev-server.js` — local static server used by `npm start`.
- `scripts/build.js` — static build copier used by `npm run build`.
- `test/queueUtils.test.js` — Node unit tests.
- `package.json` — npm scripts.

If `index.html` is not visible immediately after extraction, open the extracted top-level folder first. GitHub ZIP archives do not place repository files beside the ZIP file; they place them one level down inside the generated repository folder.

You can also run this check from the extracted folder:

```bash
npm run verify:archive
```
