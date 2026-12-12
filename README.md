# Abhijith M Bhat

My engineering portfolio lives at [abhijith.runs-on.dev](https://abhijith.runs-on.dev/). It uses React, TypeScript and Vite, with a Vercel function for public LeetCode statistics.

## Local development

Run `npm ci` and `npm run dev`. Run `npm run build` for the production bundle and `npm run lint` for static checks. Both `npm run dev` and `npm run preview` serve the LeetCode endpoint.

## Updating the portfolio

- Replace `public/cv/Abhijith-M-Bhat.pdf` to update the downloadable CV. Edit the CV page in `src/Rooms.tsx` if education or skills change.
- Projects, repositories, deployed websites, milestones and certificate descriptions live in `src/data/portfolio.ts`. The project order in this file determines the order of the project index.
- The [Amazon ML walkthrough](https://abhijith.runs-on.dev/rooms/ai-systems#matching-example) uses fictional records to illustrate two matching rules. The example and its links to the Python source live in `src/MatchingExample.tsx`. It runs locally in the browser without calling a model.
- Certificate originals and previews live in `public/certificates/`. Project screenshots and the portrait live in `public/media/`.
- Set `VITE_BUILDCREW_PLAY_URL` to the official Google Play listing after release and redeploy. This enables the download link and updates the release label.
- The coding room and CV read `/api/leetcode`. The endpoint queries the public `abhijith29` profile and caches a successful response for an hour. The browser retains the latest valid response and the portfolio includes a dated starting snapshot in `src/data/practice.json`.
- Production deploys from this repository’s `main` branch using the existing Vercel project. Deep links to rooms and the CV are configured in `vercel.json`.

## Gallery artwork

The built-in ImageGen tool created the [five door finishes](public/media/gallery-doors.webp) as one texture. Each door uses a fifth of the image. The frames, pulls and lights are drawn in CSS.

<details>
<summary>Generation prompt</summary>

Create one seamless horizontal material atlas for five interactive doors in an architect’s portfolio. Orthographic, edge-to-edge elevation, five exactly equal-width rectangular door leaves side by side, all the same height from top to bottom. Fill the entire canvas with these FIVE flush door faces. Landscape 2.65:1. No wall, floor, signage, lettering, numbers, handles, hinges, keyholes, labels, gutters or surrounding architraves. A level, head-on editorial photograph of finely crafted 1930s Art Deco joinery in a quiet private library. Distinct panels from left to right: deep peacock-green stained figured timber with a tall elegant radiating brass sunrise inlay; oxblood walnut with bold stepped concentric brass chevrons; ink-blue quilted maple with offset concentric circular bronze arcs in its upper half; warm honey burl walnut with a fan-shaped sunburst marquetry and thin bronze rays; deep forest olive with alternating fluted timber and stepped vertical brass pinstripes. Coherent collection, rich natural grain, a small number of bold legible motifs, softly luminous brushed metal catching window light from upper left, subtle material imperfections and relief, restrained old-world craftsmanship. Each leaf can be cropped directly at its corresponding fifth of the canvas. This is one photographic texture strip used as a sprite. No typography or borders between swatches.

</details>
