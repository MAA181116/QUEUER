# Queuer

Queuer is a lightweight static web app for businesses that want self-service QR-code queueing.

## What it does

- Lets a business enter its business/location name and generate a scannable queue URL QR code.
- Lets customers join the queue with name, international phone number, email, and optional pax/party size.
- Tracks a live waiting list and allows staff to call the next customer.
- Flags notification moments when a customer is two queue numbers away and when their turn is up.
- Records an audit trail that models email plus SMS/WhatsApp messages.
- Lets customers or staff cancel a queued order at any time from the live queue.

## Downloading from GitHub

If you use **Code → Download ZIP** on GitHub, extract the ZIP and then open the generated top-level folder, such as `QUEUER-main/` or `QUEUER-work/`. The app files, including `index.html`, are inside that folder. Run `npm run verify:archive` from the extracted folder to confirm all required source files are present. See `SOURCE_ARCHIVE.md` for the full expected file list.

## Run locally

```bash
npm start
```

Open <http://localhost:5173>.

## Test and build

```bash
npm test
npm run build
```

The build command copies the static app into `dist/`.

## Deploying to Vercel

This repo includes `vercel.json` for a no-build static deployment. Because the app is plain HTML/CSS/JS, Vercel should not run `npm run build` for production hosting. The checked-in `vercel.json` overrides Vercel project settings with:

- **Framework Preset:** Other (`framework: null`)
- **Install Command:** skipped
- **Build Command:** skipped (`buildCommand: null`)
- **Output Directory:** repository root (`.`)

If Vercel still shows `Command "npm run build" exited with 254`, the deployment is not reading this repository's `vercel.json` or it is using a stale project-level override. Confirm the Vercel project root is the repository root containing `vercel.json`, then redeploy without build cache. If the log says `Could not read package.json`, see `DEPLOYMENT.md`; Vercel is pointed at the wrong root directory or branch.

## If `localhost` does not work

Try these options in order:

1. **Start the built-in server from the extracted repo folder**
   ```bash
   npm start
   ```
   Then open <http://127.0.0.1:5173/>. `127.0.0.1` is equivalent to `localhost` but avoids some local DNS issues.

2. **Use a different port if 5173 is blocked or already in use**
   ```bash
   PORT=8080 npm start
   ```
   Then open <http://127.0.0.1:8080/>.

3. **Use Python's static server if Node's server is unavailable**
   ```bash
   python3 -m http.server 8080
   ```
   Then open <http://127.0.0.1:8080/>.

4. **Build a distributable folder and serve that folder**
   ```bash
   npm run build
   cd dist
   python3 -m http.server 8080
   ```
   Then open <http://127.0.0.1:8080/>.

5. **Use GitHub Pages for a public test link**
   - Push this repository to GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment**, choose **Deploy from a branch**.
   - Select your branch and the repository root (`/`) as the folder.
   - Save, then open the GitHub Pages URL that GitHub shows after deployment.

If a browser tab says the site cannot be reached, confirm the terminal is still running the server command and shows a message like `Queuer running on http://localhost:5173`.
