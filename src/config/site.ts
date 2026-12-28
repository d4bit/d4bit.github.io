export const site = {
  url: 'https://d4bit.github.io',
  person: {
    name: 'David Román',
    legalName: 'David Román Castellano',
    role: 'Salesforce Architect',
    email: 'davidromancastellano@gmail.com',
    location: 'Spain',
    timezone: 'CET',
  },
  company: {
    name: 'Impulsaforce',
    url: 'https://impulsaforce.github.io/',
  },
  social: {
    linkedin: 'https://www.linkedin.com/in/dabitforce',
    github: 'https://github.com/d4bit',
    trailblazer: 'https://www.salesforce.com/trailblazer/davidrc99',
  },
} as const;

export const contact = {
  formEndpoint: 'https://api.web3forms.com/submit' as string | null,
  formKey: 'e120af32-2902-4f78-b2a4-3b9125303987',
  bookingUrl: null as string | null,
} as const;

export const analytics = {
  goatcounter: 'd4bit' as string | null,
} as const;
