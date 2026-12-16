/**
 * The offer. Every engagement here is fixed-scope, asynchronous and produces a
 * written deliverable — the only shape of consulting that works honestly
 * alongside a full-time role, and the shape that sells on expertise instead of
 * hours.
 *
 * `price` is intentionally null: set an anchor ("from €1,900") only once you
 * have decided your numbers. A null price renders no price line.
 */

export interface Service {
  id: string;
  title: string;
  /** The client's problem in their words, not yours. */
  problem: string;
  description: string;
  deliverable: string;
  /** Why you specifically — a credential or a scar, never an adjective. */
  proof: string;
  price: string | null;
  icon: 'shield' | 'plug' | 'code' | 'agent';
}

export const services: Service[] = [
  {
    id: 'sharing-visibility-audit',
    title: 'Sharing & Visibility Audit',
    problem: 'Nobody on the team can say with confidence who can see what.',
    description:
      'I map org-wide defaults, role hierarchy, sharing rules, teams and Apex-managed sharing against the access your business actually requires, then find where the model leaks, over-shares, or will stop scaling as your data grows.',
    deliverable: 'Written findings ranked by blast radius, plus a remediation plan your team can execute in order.',
    proof: 'Salesforce Certified Sharing & Visibility Architect.',
    price: null,
    icon: 'shield',
  },
  {
    id: 'integration-design-review',
    title: 'Integration Design Review',
    problem: 'The integration works in UAT and fails quietly in production.',
    description:
      'A review of the design before you build it, or a diagnosis after it started dropping records. I look at API contracts, idempotency, retry and error handling, bulkification, volume limits, and whether the outbox and platform-event patterns you are leaning on hold under load.',
    deliverable: 'Design review document with the failure modes, plus a reference architecture for the parts worth rebuilding.',
    proof: 'Integration frameworks and data migrations in production for enterprise clients.',
    price: null,
    icon: 'plug',
  },
  {
    id: 'code-health-check',
    title: 'Apex & LWC Health Check',
    problem: 'Coverage says 78%. Nobody wants to touch the trigger.',
    description:
      'A senior read of the codebase: governor limit exposure, test quality past the coverage number, trigger framework discipline, LWC boundaries and data flow, and what your CI/CD pipeline is genuinely protecting you from versus what it just looks like it does.',
    deliverable: 'Findings ranked by risk, with a definition of done your team can hold each other to.',
    proof: 'Platform Developer II and JavaScript Developer I, plus code review and mentoring as technical lead.',
    price: null,
    icon: 'code',
  },
  {
    id: 'agentforce-readiness',
    title: 'Agentforce Readiness Assessment',
    problem: 'Leadership wants agents. The data foundation is not ready.',
    description:
      'An honest assessment of what Agentforce can do on your org as it stands today: data quality and grounding, permission and guardrail design, the cost model, and which use cases will survive contact with real users instead of demoing well and dying in month two.',
    deliverable: 'Readiness scorecard by dimension, and one first use case scoped tightly enough to actually ship.',
    proof: 'Salesforce Certified Agentforce Specialist; Agentforce solutions delivered as technical lead.',
    price: null,
    icon: 'agent',
  },
];

/** How an engagement runs. Removing the unknowns is most of the sale. */
export const engagementSteps = [
  {
    step: '01',
    title: 'A 30-minute call',
    description: 'You describe the problem. I tell you whether a review is the right instrument, and say so when it is not.',
  },
  {
    step: '02',
    title: 'A fixed-price proposal',
    description: 'Scope, deliverable, and a delivery date in writing before anything starts. No hourly meter, no scope creep.',
  },
  {
    step: '03',
    title: 'The report, then a walkthrough',
    description: 'You get the written findings, then a call where we go through them with your team so the decisions land.',
  },
];
