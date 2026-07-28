# MRD Masale — Coming Soon

A minimal, single-page Next.js "Coming Soon" site: a looping, muted product
video centered on a pure white background with a "Coming Soon" label below.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Add your video

This repo ships without the actual video asset. See
`public/videos/PLACE_VIDEO_HERE.md` for exact instructions — in short, drop
`product-ad.mp4` (and optionally `product-ad.webm`) into `public/videos/`.

## Build for production

```bash
npm run build
npm start
```

## Deploy

Ready to deploy as-is on [Vercel](https://vercel.com): import the repo (or
run `vercel`) and it will detect the Next.js app automatically. No
environment variables, database, or backend are required.

## Project structure

```
app/
  layout.tsx       Root layout, metadata, viewport, global styles
  page.tsx         The single Coming Soon page
  globals.css      Tailwind directives + minimal base resets
components/
  ComingSoonVideo.tsx   Client component rendering the autoplaying video
public/
  videos/          Place product-ad.mp4 / product-ad.webm here
```

## Notes

- No navigation, footer, backend, database, or authentication — by design.
- The video autoplays muted and loops seamlessly, behaving like a GIF while
  keeping file size small and quality high.
- `prefers-reduced-motion: reduce` freezes the video on its first frame
  instead of looping.
- Layout is fully responsive from small phones through large desktop
  displays, with the video capped at a sensible max height/width so it
  never overwhelms the viewport.
"# mrdmasale" 
