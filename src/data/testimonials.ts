/**
 * Default copy for the Testimonials section (src/components/Testimonials.tsx).
 * FALLBACK — overridden at runtime by the `home.testimonials` row in `site_content`.
 *
 * Source: replies to a Telegram DM ask sent 2026-12-09 that said the words would go on the
 * Bitcoin District and Vibecamp websites, with a pseudonym option. Records and consent
 * evidence: Hermes/campaigns/vibecamp-bitchill-testimonials/vibecamp-testimonials-2026-12-16.md
 * Quotes use the participant's original wording.
 */

export type Testimonial = {
  /** The participant's own words. */
  quote: string;
  /** How the person asked to be shown (name, handle or pseudonym). */
  name: string;
  /** Optional small line under the name. */
  role: string;
};

export type TestimonialsCopy = {
  sectionLabel: string;
  headingLead: string;
  headingHighlight: string;
  headingEmoji: string;
  intro: string;
  items: Testimonial[];
};

export const testimonialsCopy: TestimonialsCopy = {
  sectionLabel: "Testimonials",
  headingLead: "From the",
  headingHighlight: "v0.1 crew",
  headingEmoji: "💬",
  intro: "Real words from people who built something at the first Vibecamp.",
  items: [
  {
    "quote": "It was a great experience. I loved being able to design and create my own game. Since then, I’ve been able to use my agent on a daily basis to help me create other stuff, including bitcoin games for educational purposes",
    "name": "La Bitcoin Mami",
    "role": ""
  },
  {
    "quote": "Vibecamp allowed me to expand my acumen in technical adoption of Bitcoin. We had access to experts that helped us connect to nostr and the lightening network. Everyone was kind, welcoming, and encouraging.",
    "name": "Christine",
    "role": ""
  },
  {
    "quote": "Tomek, thank you for putting together such a thoughtful and welcoming Vibecamp. I came in knowing nothing about Nostr and left having actually shipped a working game with real Nostr login and a live leaderboard, which taught me more about decentralized identity and relays than any article could have. I also really enjoyed and learned a lot about AI. The Vibecamp gave me practical, hands-on ways to think about applying AI in my own work that I hadn’t considered before. I went on to set up with friends a course we called “AI for Small Business Owners in Roatán”. Between the lessons and the hackathon build, I’m walking away with real projects, new technical confidence, and a much better sense of how AI, bitcoin and decentralization fit into what I do.",
    "name": "Maria Freitas PhD",
    "role": ""
  },
  {
    "quote": "Bitcoin Vibecamp was a great experience for learning and connecting with like-minded individuals. Even with a background in software development, I was introduced to new technologies and concepts like Nostr, which broadened my understanding of decentralized systems and software architecture. It was a great environment to exchange ideas, experiment, and explore different approaches to building technology.",
    "name": "Gian",
    "role": ""
  }
],
};
