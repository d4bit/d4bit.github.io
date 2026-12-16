/**
 * Salesforce credentials. Shared between the certifications gallery and the
 * JSON-LD in BaseLayout, so the structured data can never drift from the page.
 *
 * `tier: 'architect'` marks the architect-level credentials.
 */

export interface Certification {
  title: string;
  url: string;
  logo: string;
  tier: 'architect' | 'developer' | 'consultant' | 'foundation';
}

export const certifications: Certification[] = [
  { title: 'Application Architect', url: 'https://trailhead.salesforce.com/en/credentials/applicationarchitect', logo: '/logos/certifications/application-architect.webp', tier: 'architect' },
  { title: 'Sharing and Visibility Architect', url: 'https://trailhead.salesforce.com/en/credentials/sharingandvisibilityarchitect', logo: '/logos/certifications/sharing-and-visibility-architect.webp', tier: 'architect' },
  { title: 'Data Architect', url: 'https://trailhead.salesforce.com/en/credentials/dataarchitect', logo: '/logos/certifications/data-architect.webp', tier: 'architect' },
  { title: 'Platform Developer II', url: 'https://trailhead.salesforce.com/en/credentials/platformdeveloperii', logo: '/logos/certifications/platform-developer-ii.webp', tier: 'developer' },
  { title: 'Agentforce Specialist', url: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist', logo: '/logos/certifications/agentforce-specialist.webp', tier: 'consultant' },
  { title: 'Service Cloud Consultant', url: 'https://trailhead.salesforce.com/en/credentials/servicecloudconsultant', logo: '/logos/certifications/service-cloud-consultant.webp', tier: 'consultant' },
  { title: 'JavaScript Developer I', url: 'https://trailhead.salesforce.com/en/credentials/javascriptdeveloperi', logo: '/logos/certifications/javascript-developer-i.webp', tier: 'developer' },
  { title: 'Platform Developer I', url: 'https://trailhead.salesforce.com/en/credentials/platformdeveloperi', logo: '/logos/certifications/platform-developer-i.webp', tier: 'developer' },
  { title: 'Platform App Builder', url: 'https://trailhead.salesforce.com/en/credentials/platformappbuilder', logo: '/logos/certifications/platform-app-builder.webp', tier: 'foundation' },
  { title: 'AI Associate', url: 'https://trailhead.salesforce.com/en/credentials/aiassociate', logo: '/logos/certifications/ai-associate.webp', tier: 'foundation' },
  { title: 'Salesforce Administrator', url: 'https://trailhead.salesforce.com/en/credentials/administrator', logo: '/logos/certifications/salesforce-administrator.webp', tier: 'foundation' },
  { title: 'Salesforce Associate', url: 'https://trailhead.salesforce.com/en/credentials/associate', logo: '/logos/certifications/salesforce-associate.webp', tier: 'foundation' },
  { title: 'Process Automation Accredited Professional', url: 'https://trailhead.salesforce.com/en/credentials/processautomationaccreditedprofessional', logo: '/logos/certifications/process-automation-accredited-professional.webp', tier: 'foundation' },
];

export const architectCertifications = certifications.filter((c) => c.tier === 'architect');
