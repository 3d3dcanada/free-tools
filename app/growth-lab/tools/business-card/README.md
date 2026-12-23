# Free Business Card Maker

> Design both sides, add a code, and download a file a print shop can use.

![business-card](../../../../docs/screenshots/business-card.jpg)

## What it does

Make a two-sided business card for free. Type your details once, pick one of 17 designs, and download a PDF for a print shop or a sheet of ten to print at home. There is no watermark, and nothing is uploaded unless you ask for it.

## How to use it

1. Pick the size first: 3.5 by 2 inches for Canada and the United States, or 85 by 55 mm for most of Europe. Then pick one of the 17 designs.
2. Type your name, what you do, your business and how to reach you, once. They fill both sides of every design, so you can switch designs and compare. Drop in a logo or a photo where you want it.
3. Choose what the QR code holds: your website or your contact card. The download window warns you when words sit too close to the cut, or when the code is too small or too pale to scan.
4. Download the print PDF for a print shop, or the sheet of ten for your own printer. Print one, hold it, scan the code, and order the rest after that.

## In this repository

- Route: `/tools/business-card` and `/fr/tools/business-card` (French). The page is `route.tsx` / `route.fr.tsx` in this folder.
- The editor is in [`../design-studio/`](../design-studio/), shared with: `flyer-maker`, `poster-maker`, `social-image-maker`.
- Guide text: [`../../seo/content/business-card.en.ts`](../../seo/content/business-card.en.ts) and `business-card.fr.ts`.

## Your files

The tool runs in the page. A file you open is read by the browser and processed on your device; the code in this repository has no upload path for it. `npm test` checks that every network call in the tools is on a short reviewed list (`tests/network-surface.test.mjs`).
