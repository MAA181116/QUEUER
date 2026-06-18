# Deployment troubleshooting

## Vercel error: `Could not read package.json`

If Vercel logs show this message:

```text
npm error enoent Could not read package.json: Error: ENOENT: no such file or directory, open '/vercel/path0/package.json'
Error: Command "npm run build" exited with 254
```

Vercel is not building from the repository root that contains this app's `package.json`. This is a project configuration issue, not an app build error.

Fix it in Vercel:

1. Open the Vercel project.
2. Go to **Settings → General → Root Directory**.
3. Set **Root Directory** to the repository root. Leave it blank unless your repository provider requires selecting the root folder.
4. Confirm these files are visible in the selected root directory:
   - `package.json`
   - `vercel.json`
   - `index.html`
   - `src/app.js`
5. Go to **Settings → Build & Development Settings** and use:
   - **Framework Preset:** Other
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Redeploy from the latest commit and choose **Redeploy without build cache** if Vercel offers that option.

Do not set Vercel's root directory to `src`, `dist`, `scripts`, or any extracted wrapper folder. Those folders do not contain the root `package.json`, so `npm run build` cannot start.

## Confirm locally before redeploying

From the repository root, run:

```bash
npm run verify:archive
npm run build
```

The build should create `dist/index.html`.

## Vercel keeps running `npm run build`

The production Vercel deployment for this app should be a no-build static deployment. The repository-level `vercel.json` sets `buildCommand` to `null`, which overrides a project build command when Vercel is reading the correct root. Vercel documents `buildCommand` as a `string | null` project configuration value, and its static-site guidance says static HTML/CSS/JS projects can skip the build step.

If Vercel still runs `npm run build` after this commit:

1. Confirm the deployment branch contains the latest `vercel.json`.
2. Confirm **Settings → General → Root Directory** points to the folder containing `vercel.json`.
3. In **Settings → Build & Development Settings**, disable or clear any manually configured build command override.
4. Redeploy without build cache.
