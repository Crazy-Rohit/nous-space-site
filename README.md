# nous space — download site

Static product page (plain HTML/CSS/JS, no build step) for downloading nous space. Hosted on GitHub Pages.

## Publish

1. Create a new GitHub repo named **`nous-space-site`** (public) under `Crazy-Rohit`.
2. From this folder:
   ```
   git init -b main
   git add .
   git commit -m "feat: download page"
   git remote add origin https://github.com/Crazy-Rohit/nous-space-site.git
   git push -u origin main
   ```
3. Repo **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. Live at `https://crazy-rohit.github.io/nous-space-site/`.

## Host the installers (GitHub Releases)

The Android APK (~2.5 MB) is committed at `downloads/nous-space.apk` and served by the site itself. Replace that file for each new APK build.

The `.exe` is ~116 MB, over GitHub's 100 MB file limit, so it is **not** committed. Attach it to a Release instead:

1. Repo → **Releases → Draft a new release**, tag e.g. `v0.1.0`.
2. Upload `nous-space-setup.exe` from the app repo's `dist/` (keep this exact file name).
3. Publish. The page's buttons point to `releases/latest/download/<file>`, so every new release is picked up automatically with no page edit.

## Changing the repo name / owner

The `.exe` download URL in `index.html` (`id="dl-exe"`) uses `Crazy-Rohit/nous-space-site`. Update them if you name the repo differently. Also update the file sizes shown on the buttons when you ship new builds.

The web-app link points to `https://nous-space.vercel.app`.
