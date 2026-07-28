# Add your product video here

No video file was uploaded in this session, so this is a placeholder.

1. Export your advertisement clip as a compressed, silent **MP4** (H.264),
   and ideally also a **WebM** (VP9/AV1) for smaller file size and broader
   codec support. A real GIF is not recommended — MP4/WebM give far better
   quality at a fraction of the file size for the same visual result.
2. Name the files:
   - `product-ad.mp4`
   - `product-ad.webm` (optional but recommended)
3. Drop both files directly into this folder: `public/videos/`.
4. `components/ComingSoonVideo.tsx` already references these exact paths
   (`/videos/product-ad.webm` and `/videos/product-ad.mp4`), so no code
   changes are needed if you keep these filenames.
5. Delete this file once your video is in place.

Tip: keep the clip short (a few seconds) and trimmed so the loop point is
seamless — the video restarts instantly with no visible cut when `loop` is
used.
