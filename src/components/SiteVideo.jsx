import { useEffect, useRef } from "react";

// Silent site footage. It loads and plays only while on screen, and stays on its
// poster for visitors who ask for reduced motion. The controls let anyone pause it.
export default function SiteVideo({ src, poster, label, ratio, position = "50% 50%", style }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || !window.IntersectionObserver) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    video.muted = true;
    let pausedByScroll = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Leave it alone if the visitor paused it
          if (pausedByScroll) video.play()?.catch(() => {});
          pausedByScroll = false;
        } else if (!video.paused) {
          pausedByScroll = true;
          video.pause();
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={label}
      controls
      loop
      muted
      playsInline
      preload="none"
      style={{ width: "100%", aspectRatio: ratio, objectFit: "cover", objectPosition: position, display: "block", background: "#0f1a12", ...style }}
    />
  );
}
