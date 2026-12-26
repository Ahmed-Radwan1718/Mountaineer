"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const photos = [
  {
    src: "/slides/cutting-board.png",
    alt: "Mountaineer wooden cutting board with a recessed juice groove",
  },
  {
    src: "/slides/board-pair.png",
    alt: "Two smooth wooden Mountaineer boards in different sizes",
  },
];

export default function Slideshow() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setCurrent((current + 1) % photos.length);
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [current, playing]);

  return (
    <section className="slideshow" aria-label="Mountaineer cutting boards" aria-roledescription="carousel">
      <div className="hero-copy">
        <p>Wooden cutting boards</p>
        <h1>
          Less plastic.<br />
          More purpose.<br />
          <em>Built to last.</em>
        </h1>
      </div>
      <div className="slide-window">
        <div
          className="slide-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
          onTouchStart={event => { touchStart.current = event.touches[0].clientX; }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={event => {
            if (touchStart.current === null) return;
            const distance = touchStart.current - event.changedTouches[0].clientX;
            touchStart.current = null;
            if (Math.abs(distance) > 40) {
              setCurrent((current + Math.sign(distance) + photos.length) % photos.length);
            }
          }}
        >
          {photos.map((photo, index) => (
            <div className="slide" key={photo.src} aria-hidden={index !== current}>
              <Image {...photo} fill sizes="(max-width: 720px) 100vw, 81vw" loading="eager" fetchPriority={index === 0 ? "high" : "auto"} />
            </div>
          ))}
        </div>
      </div>
      <div className="slide-controls">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
          />
        ))}
        <button
          aria-label={playing ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!playing)}
        >
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
            <path d={playing ? "M3 2h3v12H3zM10 2h3v12h-3z" : "M3 1l11 7-11 7z"} />
          </svg>
        </button>
      </div>
    </section>
  );
}
