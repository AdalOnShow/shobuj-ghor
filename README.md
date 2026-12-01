# Shobuj Ghor (সবুজ ঘর)

**Shobuj Ghor — A Greenhouse Project, Chattogram Polytechnic Institute**

We are diploma students of the Department of CST at Chattogram Polytechnic Institute, Bangladesh, and we are building a real greenhouse as our 2026 college project. This website is its digital companion. A QR code placed on the greenhouse links here, so visitors who scan it can learn about the project and meet the team.

**Live site:** _pending deployment_

## Sections

- **Hero:** project name, tagline and college
- **What is a Greenhouse?**
- **Why Do We Make a Greenhouse?**
- **How We Built It:** appears automatically once steps are added to `data/build.json` (see below)
- **Our Team:** photo, name and roll number
- **Objective (উদ্দেশ্য)**
- **Footer:** college, Department of CST, 2026

## Tech

[Next.js](https://nextjs.org) (App Router) with static export (`output: "export"`). The whole site builds to plain HTML/CSS in `out/` and is deployed on Vercel. There's no server and no database. Only one tiny script runs in the browser, for the scroll fade-in.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
npm start        # serve the built static site at http://localhost:3000
```

`npm start` serves the static export from `out/`; `next start` is not supported with `output: "export"`.

## Updating content

All text is in `lib/content.ts`. Team and build data are JSON files in `data/`.

### Team members

1. Edit `data/team.json`. Entries are in display order and use the student's roll number to match the photo:
   ```json
   { "name": "Sharif Adal", "roll": "265883" }
   ```
2. Save each original photo in `photos/team/` using its roll number as the filename, e.g. `photos/team/265883.jpg`. JPG, PNG, WebP and HEIC all work.
3. Run `npm run photos`. This writes a small 480×480 WebP to `public/team/265883.webp`.
4. Run `npm run build` to verify the roster and images.

### How We Built It

Add steps to `data/build.json` in order:

```json
{
  "steps": [
    { "title": "Step title", "body": "What we did in this step.", "photo": "step-1" }
  ]
}
```

Put the original photo at `photos/build/step-1.jpg` and run `npm run photos`. That writes `public/build/step-1.webp`. While `steps` is empty, the section and its menu link stay hidden.

Original photos in `photos/` are git-ignored to keep the repo small. The optimized WebP files in `public/` are committed and served directly by the static site.

## QR code

The QR code is made separately. Not in this repo. When you make it:

- Use the **final production URL** (the Vercel domain), not a preview deployment URL.
- Use a generator that encodes the URL **directly** (a static QR). Avoid "dynamic" QR services that route through their own redirect link, because those can expire or show ads.
- Choose **high error correction (H)** so it still scans if the print gets scratched or dirty outdoors.
- **Test-scan** it on a couple of phones before printing and laminating.

## Team

Department of CST, Chattogram Polytechnic Institute, 2026. See the live site for the full team.
# shobuj-ghor
