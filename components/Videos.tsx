import SectionHeader from "@/components/ui/SectionHeader";
import { SOCIAL } from "@/lib/content";

export default function Videos() {
  return (
    <section id="videos" className="section">
      <div className="container-x">
        <SectionHeader
          eyebrow="Watch"
          title="Live, Visuals & Reels"
          subtitle="Performance footage, official visuals, and social highlights."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="text-xs uppercase tracking-[0.22em] text-muted">
                Official Video
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-muted">
                Coming Soon
              </span>
            </div>
            {/* TODO: Replace with official YouTube embed when video is live.
                Format: <iframe src="https://www.youtube.com/embed/VIDEO_ID" ... /> */}
            <div className="relative flex aspect-video items-center justify-center bg-[radial-gradient(60%_80%_at_50%_50%,rgba(176,38,255,0.18)_0%,transparent_70%)]">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20">
                  <svg
                    aria-hidden
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="white"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="mt-4 font-display text-xl">Official Video</p>
                <p className="mt-1 text-sm text-muted">
                  Awaiting YouTube release
                </p>
              </div>
            </div>
          </div>

          <a
            href={SOCIAL.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-pink/60"
          >
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-muted">
                Instagram Reel
              </span>
              <h3 className="mt-3 font-display text-2xl leading-tight">
                Latest performance reel
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                A behind-the-scenes look at Shevyn&apos;s stage presence and
                live energy. Tap to watch on Instagram.
              </p>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <span className="rounded-full bg-neon-gradient px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Watch Reel
              </span>
              <span className="text-2xl text-white transition-transform group-hover:translate-x-1">
                →
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
