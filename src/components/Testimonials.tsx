import { useSiteContent } from "@/hooks/useSiteContent";
import SectionLabel from "./SectionLabel";
import type { Testimonial } from "@/data/testimonials";

const Caption = ({ t, className }: { t: Testimonial; className: string }) => (
  <figcaption className={`${className} flex items-center gap-3`}>
    {t.photo && (
      <img src={t.photo} alt={t.name} width={48} height={48} loading="lazy" className="h-12 w-12 rounded-full object-cover" />
    )}
    <span className="font-display font-bold text-vibe">
      {t.name}
      {t.role && <span className="block text-xs font-mono font-normal text-muted-foreground mt-1">{t.role}</span>}
    </span>
  </figcaption>
);

/**
 * Testimonials section: quotes from v0.1 participants.
 *
 * Copy comes from the `home.testimonials` content block (src/data/testimonials.ts
 * default). The first quote is the longest and spans the full width; the rest
 * sit in a two-column grid below it.
 */
const Testimonials = () => {
  const { testimonials: c } = useSiteContent();
  if (!c.items.length) return null;
  const [lead, ...rest] = c.items;

  return (
    <section id="testimonials" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <SectionLabel>{c.sectionLabel}</SectionLabel>
        <h2 className="text-4xl md:text-5xl tracking-wide mb-4 lowercase" style={{ transform: "skewY(-4deg)" }}>
          {c.headingLead} <span className="text-vibe">{c.headingHighlight}</span> {c.headingEmoji}
        </h2>
        <p className="text-foreground text-sm mb-12 max-w-lg font-body mt-6">{c.intro}</p>

        <div className="grid sm:grid-cols-2 gap-4">
          <figure className="sm:col-span-2 border border-border bg-card p-8 hover:border-vibe/40 transition-colors breathe-hover">
            <blockquote className="font-body text-foreground leading-relaxed text-base">“{lead.quote}”</blockquote>
            <Caption t={lead} className="mt-5" />
          </figure>

          {rest.map((t) => (
            <figure
              key={t.name}
              className="border border-border bg-card p-6 hover:border-vibe/40 transition-colors breathe-hover flex flex-col justify-between"
            >
              <blockquote className="font-body text-foreground leading-relaxed text-sm">“{t.quote}”</blockquote>
              <Caption t={t} className="mt-4" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
