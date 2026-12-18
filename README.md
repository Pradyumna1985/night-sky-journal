# Night Sky Journal

A calm, interactive field guide to 14 constellations, their science, and stories from different traditions. Browse the sky by season, read at two levels, listen to a story, and keep a private spotted list on this device.

## Run it locally

Use Node.js 20.19 or newer (or 22.12 or newer), then run:

```sh
npm install
npm run dev
```

Open the local address shown in the terminal. To make a production build, run:

```sh
npm run build
```

To preview that build locally, run `npm run preview` after building.

## What is included

- Four seasonal sky scenes with interactive star maps.
- A Myth, Science, and Find it dialog for every constellation.
- Story mode and Deep dive reading levels, plus optional browser speech.
- Northern and Southern Hemisphere finding directions.
- A journal with spotted counts and season-complete badges. Journal marks and reading settings are saved in this browser on this device.
- Keyboard-friendly controls, touch-sized buttons, reduced-motion settings, and high-contrast settings.
- A small offline app shell. After the service worker installs, reload once while online so it can cache the app files for a later offline visit. Google Fonts may still need an internet connection.

## Responsive checklist

Use your browser’s DevTools device mode and check the full page at these sizes. Try both portrait and landscape on phones and tablets.

| Device | Viewports to check | What to look for |
| --- | --- | --- |
| Mobile | 360 × 640, 390 × 844, 430 × 932 | The hero fits without clipping; maps use one column; the season bar stays within thumb reach; the story opens as a scrollable bottom sheet. |
| Tablet | 768 × 1024, 820 × 1180, then 1024 × 768 and 1180 × 820 | Season intro and map sit side by side where space allows; the dialog remains centered and scrollable; rotation causes no overlap. |
| Desktop | 1280 × 800, 1440 × 900, 1920 × 1080 | The season rail stays clear of map cards; the dialog is centered; zooming to 200% keeps the content usable. |

At 360 pixels wide, open all 14 constellation stories. Check each tab, switch Story mode and Deep dive, change hemispheres, mark a constellation as spotted, then reload and confirm the journal mark remains. Also test the close button, outside click, Escape, previous/next buttons, and keyboard focus return.

## Deploy to GitHub Pages

1. Push this project to a GitHub repository using the `main` branch.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the build and deployment source.
3. The included `.github/workflows/deploy.yml` installs dependencies, builds the app with the correct repository base path, and publishes the `dist` folder when code is pushed to `main`. You can also start it from the **Actions** tab with **Run workflow**.
4. When the workflow finishes, open the Pages address shown in the deployment job.

The workflow uses `/` automatically for a `username.github.io` repository and `/<repository-name>/` for a project site. For a local build with a custom path, set `VITE_BASE_PATH` before running the build. In PowerShell:

```powershell
$env:VITE_BASE_PATH = "/night-sky-journal/"
npm run build
```

In macOS, Linux, or Git Bash, use `VITE_BASE_PATH=/night-sky-journal/ npm run build`.

## Optional next upgrades

1. Add a printable journal page with the visitor’s spotted constellations.
2. Offer more narration voices and a speaking-speed control.
3. Add a monthly sky calendar for a visitor-selected location.
4. Include more star patterns and stories from additional traditions.
5. Let visitors choose a color theme and save it with their reading settings.
