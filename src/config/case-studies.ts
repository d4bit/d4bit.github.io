export interface CaseStudy {
  id: string;
  published: boolean;
  client: string;
  sector: string;
  title: string;
  challenge: string;
  approach: string;
  outcome: string;
  metric: string | null;
  stack: string[];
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
  },
];

export const publishedCaseStudies = caseStudies.filter((c) => c.published);
