"use client";

import { useEffect, useRef } from "react";

/**
 * Renders the product teaser as a silent, autoplaying, seamlessly looping
 * video that behaves visually like a GIF (no controls, no UI chrome).
 *
 * Video files go in /public/videos/. Update the <source> paths below to
 * match your actual filename(s) once the asset is added.
 */
export default function ComingSoonVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const applyMotionPreference = () => {
      if (reducedMotionQuery.matches) {
        // Respect the user's preference by freezing on the first frame
        // instead of removing the video entirely.
        video.pause();
        video.currentTime = 0;
      } else {
        video.play().catch(() => {
          // Autoplay can be blocked in rare cases; the video is muted and
          // playsInline so this should not normally happen.
        });
      }
    };

    applyMotionPreference();
    reducedMotionQuery.addEventListener("change", applyMotionPreference);

    return () => {
      reducedMotionQuery.removeEventListener("change", applyMotionPreference);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      disablePictureInPicture
      controls={false}
      aria-label="MRD Masale product teaser, looping video preview"
    >
      <source src="/videos/ads.mp4" type="video/mp4" />
    </video>
  );
}
