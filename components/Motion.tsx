"use client";
import { useEffect, useRef } from "react";

// Progressive enhancement: all content remains visible with JS off or reduced motion.
export default function Motion() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0})`;
      frame = 0;
    };
    const scroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main .section .container-x > *, #music li, #gallery li, #press li, #press blockquote, #highlights li"));
    let observer: IntersectionObserver | undefined;
    if (!reduced.matches && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add("motion-in");
            observer?.unobserve(el);
          }
        });
      }, { threshold: 0.08 });
      targets.forEach(el => observer?.observe(el));
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]'));
    const mark = () => {
      const current = [...sections].reverse().find(s => s.getBoundingClientRect().top <= 160)?.id;
      links.forEach(a => {
        if (a.hash === `#${current}`) a.setAttribute("data-current", "true");
        else a.removeAttribute("data-current");
      });
      scroll();
    };
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", scroll, { passive: true });
    const hero = document.getElementById("top");
    const pointer = (e: PointerEvent) => {
      if (reduced.matches || e.pointerType !== "mouse" || !hero) return;
      const box = hero.getBoundingClientRect();
      hero.style.setProperty("--glow-x", `${e.clientX - box.left}px`);
      hero.style.setProperty("--glow-y", `${e.clientY - box.top}px`);
    };
    hero?.addEventListener("pointermove", pointer);
    mark();
    return () => {
      hero?.removeEventListener("pointermove", pointer);
      observer?.disconnect();
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", scroll);
      if (frame) window.cancelAnimationFrame(frame);
      targets.forEach(el => el.classList.remove("motion-in"));
      links.forEach(a => a.removeAttribute("data-current"));
    };
  }, []);
  return <div aria-hidden="true" className="reading-progress" ref={bar} />;
}
