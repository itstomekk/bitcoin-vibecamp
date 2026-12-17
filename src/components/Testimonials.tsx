import { useRef } from "react";
import { useSiteContent } from "@/hooks/useSiteContent";
import SectionLabel from "./SectionLabel";

/**
 * Testimonials section: quotes from v0.1 participants.
 *
 * Copy comes from the `home.testimonials` content block (src/data/testimonials.ts
 * default). Cards scroll one viewport at a time.
 */
const Testimonials = () => {
  const { testimonials: c } = useSiteContent();
  const track = useRef<HTMLDivElement>(null);
  if (!c.items.length) return null;
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const edge = el.scrollWidth - el.clientWidth;
    const left = direction > 0 && el.scrollLeft >= edge - 2 ? 0
      : direction < 0 && el.scrollLeft <= 2 ? edge : el.scrollLeft + direction * (el.clientWidth + 16);
    el.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionLabel>{c.sectionLabel}</SectionLabel>
        <h2 className="text-4xl md:text-5xl tracking-wide mb-4 lowercase" style={{ transform: "skewY(-4deg)" }}>
          {c.headingLead} <span className="text-vibe">{c.headingHighlight}</span> {c.headingEmoji}
        </h2>
        <p className="text-foreground text-sm mb-12 max-w-lg font-body mt-6">{c.intro}</p>

        <div ref={track} tabIndex={0} aria-label="Participant quotes" className="grid grid-flow-col auto-cols-[100%] sm:auto-cols-[calc(50%-8px)] gap-4 overflow-x-auto snap-x snap-mandatory">
          {c.items.map((t) => (
            <figure key={t.name} className="snap-start border border-border bg-card p-6 flex flex-col justify-between">
              <blockquote className="font-body text-foreground leading-relaxed text-sm">“{t.quote}”</blockquote>
              <figcaption className="mt-4 font-display font-bold text-foreground">{t.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-4 flex gap-4">
          <button type="button" className="border border-border px-4 py-2" onClick={() => move(-1)}>Previous</button>
          <button type="button" className="border border-border px-4 py-2" onClick={() => move(1)}>Next</button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
