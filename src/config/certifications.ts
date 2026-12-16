/**
 * Salesforce credentials. Shared between the certifications gallery and the
 * JSON-LD in BaseLayout, so the structured data can never drift from the page.
 *
 * `tier: 'architect'` marks the credentials that justify the positioning —
 * these are the ones a buyer of architecture reviews is looking for.
 */

export interface Certification {
  title: string;
  url: string;
  logo: string;
  tier: 'architect' | 'developer' | 'consultant' | 'foundation';
}

export const certifications: Certification[] = [
  { title: 'Application Architect', url: 'https://trailhead.salesforce.com/en/credentials/applicationarchitect', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Application-Architect.png', tier: 'architect' },
  { title: 'Sharing and Visibility Architect', url: 'https://trailhead.salesforce.com/en/credentials/sharingandvisibilityarchitect', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Sharing-and-Visibility-Designer.png', tier: 'architect' },
  { title: 'Data Architect', url: 'https://trailhead.salesforce.com/en/credentials/dataarchitect', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Data-Architecture-and-Management-Designer.png', tier: 'architect' },
  { title: 'Platform Developer II', url: 'https://trailhead.salesforce.com/en/credentials/platformdeveloperii', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Platform-Developer-II.png', tier: 'developer' },
  { title: 'Agentforce Specialist', url: 'https://trailhead.salesforce.com/en/credentials/agentforcespecialist', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/2025-02_Badge_SF-Certified_Agentforce-Specialist_High-Res.png', tier: 'consultant' },
  { title: 'Service Cloud Consultant', url: 'https://trailhead.salesforce.com/en/credentials/servicecloudconsultant', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Service-Cloud-Consultant.png', tier: 'consultant' },
  { title: 'JavaScript Developer I', url: 'https://trailhead.salesforce.com/en/credentials/javascriptdeveloperi', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/JavaScript-Developer-I.png', tier: 'developer' },
  { title: 'Platform Developer I', url: 'https://trailhead.salesforce.com/en/credentials/platformdeveloperi', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Platform-Developer-I.png', tier: 'developer' },
  { title: 'Platform App Builder', url: 'https://trailhead.salesforce.com/en/credentials/platformappbuilder', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Platform-App-Builder.png', tier: 'foundation' },
  { title: 'AI Associate', url: 'https://trailhead.salesforce.com/en/credentials/aiassociate', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/ai-associate.png?v=2', tier: 'foundation' },
  { title: 'Salesforce Administrator', url: 'https://trailhead.salesforce.com/en/credentials/administrator', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Administrator.png', tier: 'foundation' },
  { title: 'Salesforce Associate', url: 'https://trailhead.salesforce.com/en/credentials/associate', logo: 'https://developer.salesforce.com/resources2/certification-site/images/Certifications-logo/Associate.png', tier: 'foundation' },
  { title: 'Process Automation Accredited Professional', url: 'https://trailhead.salesforce.com/en/credentials/processautomationaccreditedprofessional', logo: 'https://developer.salesforce.com/resources2/certification-site/images/2021-04_PLC-AP-Badge_Process_Automation_High-Res.png', tier: 'foundation' },
];

export const architectCertifications = certifications.filter((c) => c.tier === 'architect');
