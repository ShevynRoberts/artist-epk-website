"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

const TILES = [
  { src: "/images/cover-bye-bye.jpg", alt: "Bye Bye — single artwork" },
  { src: "/images/cover-im-that-girl.jpg", alt: "I'm That Girl — single artwork" },
  {
    src: "/images/cover-two-story-town.png",
    alt: "Two Story Town — single artwork",
  },
  {
    src: "/images/cover-if-i-had-it-my-way.jpg",
    alt: "If I Had It My Way — single artwork",
  },
];

const PRESS_PHOTOS = [
  { src: "/images/press/s6.webp", alt: "Shevyn Roberts at the Josie Music Awards backdrop" },
  { src: "/images/press/s5.webp", alt: "Shevyn Roberts at the Hollywood Independent Music Awards backdrop" },
  { src: "/images/press/s4.webp", alt: "Shevyn Roberts posing for photographers at the Hollywood Independent Music Awards" },
  { src: "/images/press/s3.webp", alt: "Shevyn Roberts in front of record label signs" },
  { src: "/images/press/s2.webp", alt: "Shevyn Roberts speaking at the Hollywood Music in Media Awards" },
  { src: "/images/press/s1.webp", alt: "Shevyn Roberts at the Hollywood Music in Media Awards backdrop" },
];
const ALL_TILES = [...TILES, ...PRESS_PHOTOS];

export default function Gallery() {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const move = (step: number) => setSelected(i => (i + step + ALL_TILES.length) % ALL_TILES.length);
  const openImage = (index: number) => { setSelected(index); dialog.current?.showModal(); };
  return (
    <section id="gallery" className="section bg-surface/40">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow="Gallery"
            title="Photos & Press Imagery"
            subtitle="High-resolution imagery available for booking, press, and award submissions."
          />
          <a
            href="/EPK%20updated%202.pdf"
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:border-white hover:bg-white/5"
          >
            Download Press Kit
            <span aria-hidden>↓</span>
          </a>
        </div>

        <h3 className="gallery-label">Single artwork</h3>
        <ul className="artwork-grid mt-12 grid grid-cols-2 gap-4 md:gap-6">
          {TILES.map((t, i) => (
            <li
              key={t.src}
              className="group relative overflow-hidden rounded-xl border border-line bg-surface"
            >
              <button type="button" onClick={() => openImage(i)} aria-label={`View ${t.alt}`} className="gallery-trigger relative block aspect-square w-full">
                <Image
                  src={t.src}
                  alt={t.alt}
                  fill
                  sizes="(min-width: 768px) 50vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span aria-hidden="true" className="gallery-expand">↗</span>
              </button>
            </li>
          ))}
        </ul>
        <h3 className="gallery-label press-label">Press photography</h3>
        <ul className="press-photo-grid">
          {PRESS_PHOTOS.map((photo, i) => (
            <li key={photo.src} className="press-photo-card">
              <button type="button" className="gallery-trigger press-photo-trigger" onClick={() => openImage(TILES.length + i)} aria-label={`View ${photo.alt}`}>
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 50vw, 33vw" className="press-photo-img" />
                <span aria-hidden="true" className="photo-number">{String(i + 1).padStart(2, "0")}</span>
                <span aria-hidden="true" className="gallery-expand">↗</span>
              </button>
            </li>
          ))}
        </ul>
        <dialog ref={dialog} className="gallery-dialog" aria-label="Photos & Press Imagery"
          onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
          onKeyDown={e => { if (e.key === "ArrowRight") { e.preventDefault(); move(1); } if (e.key === "ArrowLeft") { e.preventDefault(); move(-1); } }}>
          <div className="gallery-dialog-inner">
            <button type="button" className="gallery-close" onClick={() => dialog.current?.close()} aria-label="Close image">×</button>
            <img src={ALL_TILES[selected].src} alt={ALL_TILES[selected].alt} className="gallery-full-image" />
            <div className="gallery-controls">
              <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
              <span aria-live="polite">{selected + 1} / {ALL_TILES.length}</span>
              <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
            </div>
          </div>
        </dialog>
      </div>
    </section>
  );
}
