/**
 * Single source of truth for brand, positioning and integrations.
 *
 * Brand hierarchy: "David Román" is the brand that sells services — people
 * hire people. "ImpulsaForce" is the community/content brand that builds the
 * audience, not a trading name.
 */

export const site = {
  url: 'https://d4bit.github.io',
  /** Swap for a custom domain when it is live; also update astro.config.mjs. */
  locale: 'en',
  person: {
    name: 'David Román',
    legalName: 'David Román Castellano',
    /** The level of the service being sold, backed by the architect certifications. */
    role: 'Salesforce Architect',
    email: 'davidromancastellano@gmail.com',
    location: 'Spain',
    timezone: 'CET',
  },
  community: {
    name: 'ImpulsaForce',
    tagline: 'Salesforce content and training for the Spanish-speaking ecosystem.',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/dabitforce',
    github: 'https://github.com/d4bit',
    trailblazer: 'https://www.salesforce.com/trailblazer/davidrc99',
  },
} as const;

/** Hero and meta copy. One promise, stated once. */
export const positioning = {
  headline: 'Salesforce architecture reviews, before the rebuild gets expensive.',
  subheadline:
    'I review sharing models, integration designs and Apex/LWC codebases for teams that need a senior second opinion — not another pair of hands.',
  /** Honest about part-time, framed as the constraint that makes the work good. */
  availability: 'Fixed-scope engagements. Taking 1–2 reviews per month.',
  metaDescription:
    'David Román — Salesforce architect, 13 certifications including Application, Data and Sharing & Visibility Architect. Fixed-scope architecture, integration and security reviews for Salesforce teams in Spain and Europe.',
} as const;

/**
 * Contact form delivery.
 *
 * Set `formEndpoint` to a Formspree form ID URL (https://formspree.io/f/xxxxxxx)
 * or any endpoint accepting a JSON POST. While it is null the form hides itself
 * and the email fallback is shown instead, so there is never a dead form.
 */
export const contact = {
  formEndpoint: null as string | null,
  /** Optional booking link (Cal.com / Calendly). Shown as the primary CTA when set. */
  bookingUrl: null as string | null,
} as const;

/**
 * Cloudflare Web Analytics token — free, cookieless, works on GitHub Pages.
 * Get one at dash.cloudflare.com → Web Analytics → Add a site.
 */
export const analytics = {
  cloudflareToken: null as string | null,
} as const;
