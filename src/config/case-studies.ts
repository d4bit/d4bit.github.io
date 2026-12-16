/**
 * Anonymised case studies — the single highest-value thing missing from this
 * site. A certification says you passed an exam; a case study says you solved
 * a problem that cost someone money.
 *
 * HOW TO USE THIS FILE
 * --------------------
 * Nothing renders until you set `published: true` on an entry, so it is always
 * safe to deploy half-finished work. Fill one properly, publish it, then move
 * to the next. One real case study beats four vague ones.
 *
 * RULES THAT KEEP YOU SAFE
 * 1. Never name the client. "A European airline" is credible and breaks no NDA.
 *    You may only name a client with written permission from them.
 * 2. Never quote a figure you cannot defend if asked in a sales call.
 * 3. Describe the decision you made and the trade-off you accepted. That is
 *    what a buyer is actually assessing — anyone can list technologies.
 * 4. Check your employment and client contracts before publishing any of this.
 */

export interface CaseStudy {
  id: string;
  /** Flip to true only when every field below is real. */
  published: boolean;
  /** Anonymised: sector + scale, never the name. e.g. "European airline". */
  client: string;
  sector: string;
  title: string;
  /** The business pain, in the language the business used. Not the tech. */
  challenge: string;
  /** What you decided, and what you deliberately traded away. */
  approach: string;
  /** Defensible outcome. Leave as-is if you have no number — it renders nothing. */
  outcome: string;
  /** Optional headline metric, e.g. "Deploy time: 4h → 20min". */
  metric: string | null;
  stack: string[];
  /** Which service this demonstrates — links proof to offer. */
  relatedService: string | null;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'integration-architecture',
    published: false,
    client: 'TODO: e.g. "A European energy retailer"',
    sector: 'TODO: e.g. "Energy"',
    title: 'TODO: name the outcome, not the technology. Bad: "MuleSoft integration". Good: "Rebuilding an order integration that was silently losing records"',
    challenge:
      'TODO: what was broken and what it cost them. Two or three sentences, in business terms. What happened when it failed? Who noticed? What did they try first?',
    approach:
      'TODO: the design decision and the trade-off. Which pattern did you choose (outbox, platform events, batched callouts) and what did you give up to get it? This paragraph is the whole case study — a buyer reads it to find out how you think.',
    outcome:
      'TODO: what changed afterwards. Only claims you can defend in a sales call.',
    metric: null,
    stack: ['Apex', 'Platform Events', 'REST API'],
    relatedService: 'integration-design-review',
  },
  {
    id: 'sharing-model-redesign',
    published: false,
    client: 'TODO: e.g. "A Spanish real-estate developer"',
    sector: 'TODO',
    title: 'TODO',
    challenge: 'TODO: the access problem. Who could see what they should not, or who was blocked from what they needed?',
    approach: 'TODO: how you rebuilt the model, and what you deliberately kept simple.',
    outcome: 'TODO',
    metric: null,
    stack: ['Sharing Rules', 'Apex Sharing', 'Permission Sets'],
    relatedService: 'sharing-visibility-audit',
  },
  {
    id: 'agentforce-delivery',
    published: false,
    client: 'TODO',
    sector: 'TODO',
    title: 'TODO',
    challenge: 'TODO',
    approach: 'TODO: especially the guardrails and the use cases you talked them OUT of. Saying no is the most senior thing on this page.',
    outcome: 'TODO',
    metric: null,
    stack: ['Agentforce', 'Data Cloud', 'Apex'],
    relatedService: 'agentforce-readiness',
  },
];

export const publishedCaseStudies = caseStudies.filter((c) => c.published);
