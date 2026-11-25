"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const photos = [
  {
    src: "/yerel-isletme-telefon.webp",
    alt: "Mahalledeki dükkânının girişinde telefona cevap veren işletme sahibi",
  },
  {
    src: "/usta-telefon.webp",
    alt: "Atölyesinde telefona cevap veren oto tamircisi",
  },
  {
    src: "/kahvehane-telefon.webp",
    alt: "Kahvehanesinin tezgâhında telefona cevap veren işletme sahibi",
  },
];

const slideDuration = 5500;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(null);
  const images = useRef([]);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function syncMotionPreference() {
      setReducedMotion(preference.matches);
    }

    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);
    return () => preference.removeEventListener("change", syncMotionPreference);
  }, []);

  const showNext = useCallback(() => {
    const nextIndex = (activeIndex + 1) % photos.length;
    const image = images.current[nextIndex];
    if (image?.complete && image.naturalWidth > 0) setActiveIndex(nextIndex);
  }, [activeIndex]);

  useEffect(() => {
    if (reducedMotion !== false || paused || hovered) return;

    const timer = window.setInterval(showNext, slideDuration);
    return () => window.clearInterval(timer);
  }, [hovered, paused, reducedMotion, showNext]);

  return (
    <div
      className="hero-photo"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) {
          setPaused(true);
        }
      }}
    >
      {photos.map(({ src, alt }, index) => (
        <Image
          key={src}
          className="hero-slide"
          data-active={index === activeIndex}
          src={src}
          alt={alt}
          aria-hidden={index !== activeIndex}
          fill
          priority={index === 0}
          fetchPriority={index === 0 ? undefined : "low"}
          unoptimized
          sizes="(max-width: 760px) 100vw, 45vw"
          ref={(image) => { images.current[index] = image; }}
        />
      ))}

      {reducedMotion !== null && (
        <div className="hero-photo-controls">
          {!reducedMotion && (
            <button
              type="button"
              aria-label={paused ? "Fotoğraf geçişlerini oynat" : "Fotoğraf geçişlerini duraklat"}
              onClick={() => setPaused(!paused)}
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                {paused ? <path d="m5 3 8 5-8 5Z" /> : <path d="M4 3h3v10H4zm5 0h3v10H9z" />}
              </svg>
            </button>
          )}
          <button type="button" aria-label="Sonraki fotoğraf" onClick={showNext}>
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 3 5 5-5 5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
