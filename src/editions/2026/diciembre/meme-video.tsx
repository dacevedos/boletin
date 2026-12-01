"use client";

import { useEffect, useRef } from "react";

export function MemeVideo({ src, poster, title }: { src: string; poster: string; title: string }) {
  const player = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const visibility = () => { if (document.hidden) video.pause(); };
    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) video.pause();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", visibility); video.pause(); };
  }, []);
  return <video ref={player} className="dec-meme-video" controls playsInline preload="metadata" poster={poster} aria-label={title}>
    <source src={src} type="video/mp4" />
    Tu navegador no puede reproducir este video. <a href={src}>Abrir el video</a>
  </video>;
}
