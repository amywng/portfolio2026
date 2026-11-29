"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type Props = {
  src: string;
  className: string;
  controls?: boolean;
};

export default function DecorativeVideo({ src, className, controls = false }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    void video.play().catch(() => {
      // Playback can be blocked by browser policy; the rest of the page remains usable.
    });
  }, [reducedMotion]);

  return (
    <video
      ref={videoRef}
      src={src}
      className={className}
      controls={controls}
      loop={!reducedMotion}
      playsInline
      muted
    />
  );
}
