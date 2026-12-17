/**
 * Default copy for the Testimonials section (src/components/Testimonials.tsx).
 * FALLBACK — overridden at runtime by the `home.testimonials` row in `site_content`.
 *
 * Source: replies to a Telegram DM ask sent 2026-12-09 that said the words would go on the
 * Bitcoin District and Vibecamp websites, with a pseudonym option. Records and consent
 * evidence: Hermes/campaigns/vibecamp-bitchill-testimonials/vibecamp-testimonials-2026-12-16.md
 * Only typos were fixed; wording is the participant's own. Names shown with Tomek's OK 2026-12-16.
 * Maria's photo is her own Vibecamp catalogue profile picture.
 */

export type Testimonial = {
  /** The participant's own words. */
  quote: string;
  /** How the person asked to be shown (name, handle or pseudonym). */
  name: string;
  /** Optional small line under the name. */
  role: string;
  /** Optional avatar path under /public. */
  photo?: string;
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
      quote:
        "Tomek, thank you for putting together such a thoughtful and welcoming Vibecamp. I came in knowing nothing about Nostr and left having actually shipped a working game with real Nostr login and a live leaderboard, which taught me more about decentralized identity and relays than any article could have. I also really enjoyed and learned a lot about AI. The Vibecamp gave me practical, hands-on ways to think about applying AI in my own work that I hadn't considered before. I went on to set up with friends a course we called “AI for Small Business Owners in Roatán”. Between the lessons and the hackathon build, I'm walking away with real projects, new technical confidence, and a much better sense of how AI, bitcoin and decentralization fit into what I do.",
      name: "Maria Freitas PhD",
      role: "Vibecamp v0.1",
      photo: "/testimonials/maria-freitas.jpg",
    },
    {
      quote:
        "Taking part in the district's first Vibecamp was an incredible experience. Francis and Tomek did an incredible job educating beginners on how to use Claude as we built incredible games over the 3 day event! This was my first ever experience using Claude and even though I joined the competition 1 day late, it did not stop my competitive nature to win the 12 person competition! Can't wait for the next one!",
      name: "Tone Vays",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "I signed up last minute for Vibecamp and was able to create something tangible in 4 days. My family and friends were starting to understand a concept I had been trying to explain for years, because of the game I made at Vibecamp. I feel like I have a better place to start when I have ideas and want to see them come into existence because of what I learned at Vibecamp. Not just for making games but almost anything I can imagine.",
      name: "Audrey",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "Bitcoin Vibecamp was a great experience for learning and connecting with like-minded individuals. Even with a background in software development, I was introduced to new technologies and concepts like Nostr, which broadened my understanding of decentralized systems and software architecture. It was a great environment to exchange ideas, experiment, and explore different approaches to building technology.",
      name: "Gian",
      role: "Software developer, Vibecamp v0.1",
    },
    {
      quote:
        "Attending the Vibecamp opened my eyes to what is possible with AI. I loved how easily things were explained, the energy of participants and that we could have built projects and pitch them. I loved the games that everybody built and that we had a chance to try them all. It was very educational and a great networking experience for bitcoiners. Happy to join the next edition 😉",
      name: "Dusan Matuska",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "It was a great experience. I loved being able to design and create my own game. Since then, I've been able to use my agent on a daily basis to help me create other stuff, including bitcoin games for educational purposes.",
      name: "Ariana Dixon",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "Vibecamp allowed me to expand my acumen in technical adoption of Bitcoin. We had access to experts that helped us connect to nostr and the lightning network. Everyone was kind, welcoming, and encouraging.",
      name: "Christine",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "There's something memorable about coming together with your tribe and everyone starts building. The act of creating with Bitcoin instead of just spending creates a different, richer culture. Everyone is figuring out new ways to share what Bitcoin means to them beyond those intellectual conversations and you really get to know them.",
      name: "Jason H",
      role: "Vibecamp v0.1",
    },
    {
      quote:
        "Bitcoin Vibecamp was the first time I really discovered the Nostr protocol features while actually building and having fun along the way. The community is always the best part. Thank you Tomek for organizing, super grateful to have been part of v0.1!",
      name: "Marisa",
      role: "Vibecamp v0.1",
    },
  ],
};
