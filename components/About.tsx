"use client";

import { useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { BIO } from "@/lib/content";

export default function About() {
  const [open, setOpen] = useState(false);
  return (
    <section id="about" className="section">
      <div className="container-x grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-16">
        <div className="md:pt-2">
          <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/logo.jpg"
              alt="Shevyn Roberts logo"
              fill
              sizes="(min-width: 768px) 420px, 100vw"
              className="object-contain p-6"
            />
          </div>
          <p className="mt-6 max-w-xs text-sm uppercase tracking-[0.24em] text-muted">
            Houston, Texas — Pop & Country
          </p>
        </div>

        <div>
          <SectionHeader eyebrow="About" title="The Artist" />
          <h3 className="mt-6 font-display text-xl text-white">{BIO.name}</h3>
          <p className="mt-2 text-sm font-medium leading-relaxed text-teal">{BIO.role}</p>
          <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
            {BIO.short}
          </p>

          <div
            className={`grid transition-all duration-500 ease-out ${
              open ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
            }`}
          >
            <div id="full-bio" aria-hidden={!open} className="overflow-hidden">
              <div className="space-y-4 border-l border-line pl-6 text-base leading-relaxed text-muted md:text-[17px]">
                {BIO.sections.map((section, i) => (
                  <div key={i} className="space-y-3">
                    {section.heading && (
                      <h4 className="pt-4 text-sm font-semibold tracking-wide text-white">{section.heading}</h4>
                    )}
                    {section.paragraphs?.map((paragraph, j) => <p key={j}>{paragraph}</p>)}
                    {section.items && (
                      <ul className="list-disc space-y-2 pl-5">
                        {section.items.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    )}
                  </div>
                ))}

                <h4 className="pt-4 text-sm font-semibold tracking-wide text-white">{BIO.socialIntro}</h4>

                {BIO.social && BIO.social.length > 0 && (
                  <ul className="mt-2 list-disc pl-6 text-base leading-relaxed text-muted md:text-[17px]">
                    {BIO.social.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-teal hover:text-white"
            aria-expanded={open}
            aria-controls="full-bio"
          >
            {open ? "Show less" : "Read full bio"}
            <span aria-hidden>{open ? "−" : "+"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
