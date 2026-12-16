/**
 * Textos de la web en inglés y español. El inglés vive en "/" y es el idioma
 * por defecto; el español, en "/es/". Al añadir un texto hay que ponerlo en los
 * dos: si falta en español, `astro check` da error.
 *
 * Los cargos, los productos y las certificaciones se dejan en inglés, que es
 * como se usan en el sector también en España.
 */
import cvEn from '../assets/cv.pdf';
import cvEs from '../assets/cv.es.pdf';

export type Lang = 'en' | 'es';

const en = {
  ogLocale: 'en_GB',
  socialCard: '/social-card.jpg',
  homeTitle: 'David Román | Salesforce Architect',
  metaDescription:
    'Salesforce architect in Spain with 13 certifications, including Application, Data and Sharing & Visibility Architect. Apex, LWC, integrations and Agentforce.',
  skip: 'Skip to content',
  downloadCv: 'Download CV',
  download: 'Download',
  cvFile: 'David_Roman_CV.pdf',
  backToTop: 'Back to top',
  nav: { home: 'Home', experience: 'Experience', blog: 'Blog', menu: 'Open main menu' },
  hero: {
    kicker: 'Professional Portfolio',
    intro:
      'Specializing in the design of robust and scalable architectures. Focused on optimizing critical business processes within the Salesforce ecosystem.',
    founder: ['Founder of', ', a Hispanic community dedicated to Salesforce training and professional growth.'],
    contact: 'Contact Me',
    photoAlt: 'David Román, in a navy blazer and light blue shirt',
    years: 'Years of experience',
    certs: 'Salesforce certs',
    projects: 'Projects',
    sealLabel: 'All-Star Ranger: see my Trailblazer profile',
  },
  clients: 'Brands I have delivered Salesforce work for',
  work: {
    kicker: 'Selected work',
    title: ['Problems, and what I', 'decided'],
    intro: 'Clients are anonymised by sector. Details are shared only where I have permission to share them.',
    client: 'Client',
    problem: 'The problem',
    decision: 'The decision',
    outcome: 'The outcome',
  },
  stack: {
    title: 'Tech Stack',
    cloud: 'Salesforce Core & Clouds',
    sfDev: 'Development & DevOps',
    logic: 'Backend & Logic',
    web: 'Frontend & Web',
    integrations: 'Integrations',
  },
  certifications: { title: 'Certifications', open: 'View all', close: 'Close' },
  experience: {
    title: 'Work Experience',
    present: 'Present',
    sirocco:
      'Development of scalable solutions for international clients under SAFe methodology. Specialized in Apex, LWC, and complex integrations with deployment via Copado.',
    inetum:
      'Technical reference in Salesforce architecture, designing secure and scalable solutions. Team leadership and definition of CI/CD strategies and system evolution.',
    omegaLead:
      'Lead in designing advanced solutions integrating Agentforce. Mentoring junior profiles, optimizing critical processes, and code review under CI/CD standards.',
    omegaConsultant:
      'Implementation of multi-sector automations and integrations. Responsible for data migrations, secure environment configuration, and advanced development in Apex and LWC.',
    omegaDeveloper:
      'Platform customization and business process automation focused on Sales and Service Cloud, ensuring maintainable and scalable solutions.',
  },
  projects: {
    title: ['Open source &', 'side projects'],
    intro: 'Small tools I have built and published. Not client work.',
    github: 'View GitHub',
    repo: 'View Repository',
    sheets:
      'A Python tool that automates file renaming in Google Drive based on data extracted from Google Sheets, significantly improving organization and workflow efficiency.',
    freecram:
      'This Node.js project automates the extraction of web questions and answers to generate organized JSON files and an auto-grading Excel template for self-assessment.',
    portfolio:
      'A personal portfolio website built with Astro, showcasing projects and blog posts with a focus on performance, SEO, and modern web design principles.',
    interfaces: 'Interfaces',
  },
  contact: {
    title: ["Let's talk", 'Salesforce'],
    subtitle: 'A role, a project or just a question',
    intro:
      'Tell me what you have in mind: the team, the clouds you work with and what you need to get done. Spanish or English, both work.',
    mailSubject: 'Hello from your portfolio',
    booking: 'Book a 30-minute call',
    cardTitle: 'Email me directly',
    cardText: 'A few lines are enough: who you are, what you need and how to reach you. I read every message myself.',
    linkedin: ['Prefer LinkedIn?', 'Message me there'],
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Work email',
      emailPlaceholder: 'you@company.com',
      topic: 'What is it about',
      topicPlaceholder: 'Select one...',
      topicJob: 'A role',
      topicProject: 'A project',
      topicOther: 'Something else',
      message: 'Message',
      messagePlaceholder: 'What you have in mind, in a few lines.',
      honeypot: 'Do not fill this in',
      send: 'Send',
      sending: 'Sending...',
      sent: 'Sent',
      retry: 'Try again',
      privacy: 'Your details are used only to answer you. Nothing is stored, shared or added to a list.',
      invalid: 'Please fill in every field so I can actually reply.',
      success: 'Got it. I will read it and reply by email.',
      failure:
        'That did not go through. Please email davidromancastellano@gmail.com directly — I do not want to lose your message.',
    },
  },
  footer: {
    about: 'Salesforce architect based in Spain. Apex, LWC, integrations and Agentforce.',
    elsewhere: 'Elsewhere',
    blog: 'ImpulsaForce blog',
    trailblazer: 'Trailblazer profile',
    community: 'ImpulsaForce is a community project, not a company.',
  },
  blog: {
    title: 'Writing — David Román',
    description: 'Notes on Salesforce architecture: sharing and visibility, integration patterns, and Agentforce in practice.',
    heading: 'Notes on Salesforce architecture',
    intro:
      'I am writing this in Spanish and English, because the good material on Salesforce architecture is almost all in English and the Spanish-speaking ecosystem deserves better than translated marketing copy.',
    status:
      'Nothing is published here yet. Until it is, I post regularly on LinkedIn — that is the honest place to follow along.',
    follow: 'Follow on LinkedIn',
    topicsTitle: 'What it will cover',
    topics: [
      {
        title: 'Sharing and visibility, properly',
        description:
          'The model most orgs end up with, why it stops scaling, and how to reason about record access without guessing.',
      },
      {
        title: 'Integrations that survive production',
        description: 'Idempotency, retries, the outbox pattern, and the failure modes that only appear at volume.',
      },
      {
        title: 'Agentforce without the theatre',
        description: 'What it genuinely does on a normal org, what it costs, and the use cases worth saying no to.',
      },
    ],
  },
};

const es: typeof en = {
  ogLocale: 'es_ES',
  socialCard: '/social-card-es.jpg',
  homeTitle: 'David Román | Salesforce Architect',
  metaDescription:
    'Arquitecto Salesforce en España con 13 certificaciones, entre ellas Application, Data y Sharing & Visibility Architect. Apex, LWC, integraciones y Agentforce.',
  skip: 'Saltar al contenido',
  downloadCv: 'Descargar CV',
  download: 'Descargar',
  cvFile: 'CV_David_Roman.pdf',
  backToTop: 'Volver arriba',
  nav: { home: 'Inicio', experience: 'Experiencia', blog: 'Blog', menu: 'Abrir el menú' },
  hero: {
    kicker: 'Portfolio profesional',
    intro:
      'Especializado en el diseño de arquitecturas robustas y escalables. Centrado en optimizar procesos de negocio críticos dentro del ecosistema Salesforce.',
    founder: ['Fundador de', ', una comunidad hispana dedicada a la formación en Salesforce y al crecimiento profesional.'],
    contact: 'Contactar',
    photoAlt: 'David Román, con americana azul marino y camisa azul claro',
    years: 'Años de experiencia',
    certs: 'Certificaciones',
    projects: 'Proyectos',
    sealLabel: 'All-Star Ranger: ver mi perfil de Trailblazer',
  },
  clients: 'Marcas para las que he trabajado con Salesforce',
  work: {
    kicker: 'Casos',
    title: ['Problemas, y lo que', 'decidí'],
    intro: 'Los clientes aparecen solo por sector. Doy detalles únicamente cuando tengo permiso para darlos.',
    client: 'Cliente',
    problem: 'El problema',
    decision: 'La decisión',
    outcome: 'El resultado',
  },
  stack: {
    title: 'Tecnologías',
    cloud: 'Clouds de Salesforce',
    sfDev: 'Desarrollo y DevOps',
    logic: 'Backend y lógica',
    web: 'Frontend y web',
    integrations: 'Integraciones',
  },
  certifications: { title: 'Certificaciones', open: 'Ver todas', close: 'Cerrar' },
  experience: {
    title: 'Experiencia',
    present: 'Actualidad',
    sirocco:
      'Desarrollo de soluciones escalables para clientes internacionales con metodología SAFe. Especializado en Apex, LWC e integraciones complejas, con despliegue mediante Copado.',
    inetum:
      'Referente técnico en arquitectura Salesforce, con el diseño de soluciones seguras y escalables. Liderazgo de equipo y definición de estrategias de CI/CD y de la evolución del sistema.',
    omegaLead:
      'Responsable del diseño de soluciones avanzadas con Agentforce. Mentoría de perfiles júnior, optimización de procesos críticos y revisión de código con estándares de CI/CD.',
    omegaConsultant:
      'Implementación de automatizaciones e integraciones en varios sectores. Responsable de migraciones de datos, configuración de entornos seguros y desarrollo avanzado en Apex y LWC.',
    omegaDeveloper:
      'Personalización de la plataforma y automatización de procesos de negocio en Sales y Service Cloud, con soluciones escalables y fáciles de mantener.',
  },
  projects: {
    title: ['Código abierto y', 'proyectos propios'],
    intro: 'Pequeñas herramientas que he creado y publicado. No son trabajos para clientes.',
    github: 'Ver GitHub',
    repo: 'Ver repositorio',
    sheets:
      'Herramienta en Python que renombra archivos de Google Drive automáticamente a partir de los datos de una hoja de Google Sheets, para ordenar mejor y trabajar más rápido.',
    freecram:
      'Proyecto en Node.js que extrae preguntas y respuestas de la web y genera archivos JSON ordenados y una plantilla de Excel que se corrige sola, para autoevaluarse.',
    portfolio:
      'Portfolio personal hecho con Astro, con proyectos y artículos, y especial atención al rendimiento, el SEO y el diseño web actual.',
    interfaces: 'Interfaces',
  },
  contact: {
    title: ['Hablemos de', 'Salesforce'],
    subtitle: 'Un puesto, un proyecto o solo una duda',
    intro:
      'Cuéntame qué tienes en mente: el equipo, los clouds con los que trabajáis y qué necesitáis sacar adelante. En español o en inglés, como prefieras.',
    mailSubject: 'Te escribo desde tu portfolio',
    booking: 'Reservar una llamada de 30 minutos',
    cardTitle: 'Escríbeme directamente',
    cardText: 'Con unas líneas basta: quién eres, qué necesitas y cómo contactar contigo. Leo todos los mensajes yo mismo.',
    linkedin: ['¿Prefieres LinkedIn?', 'Escríbeme por allí'],
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      email: 'Correo de trabajo',
      emailPlaceholder: 'tu@empresa.com',
      topic: 'De qué se trata',
      topicPlaceholder: 'Elige una opción...',
      topicJob: 'Un puesto',
      topicProject: 'Un proyecto',
      topicOther: 'Otra cosa',
      message: 'Mensaje',
      messagePlaceholder: 'Qué tienes en mente, en unas líneas.',
      honeypot: 'No rellenes este campo',
      send: 'Enviar',
      sending: 'Enviando...',
      sent: 'Enviado',
      retry: 'Volver a intentarlo',
      privacy: 'Uso tus datos solo para responderte. No se guardan, no se comparten ni se añaden a ninguna lista.',
      invalid: 'Rellena todos los campos para que pueda responderte.',
      success: 'Recibido. Lo leeré y te responderé por correo.',
      failure:
        'No se ha podido enviar. Escríbeme directamente a davidromancastellano@gmail.com: no quiero perder tu mensaje.',
    },
  },
  footer: {
    about: 'Arquitecto Salesforce en España. Apex, LWC, integraciones y Agentforce.',
    elsewhere: 'También en',
    blog: 'Blog de ImpulsaForce',
    trailblazer: 'Perfil de Trailblazer',
    community: 'ImpulsaForce es un proyecto de comunidad, no una empresa.',
  },
  blog: {
    title: 'Artículos — David Román',
    description: 'Notas sobre arquitectura Salesforce: permisos y visibilidad, patrones de integración y Agentforce en la práctica.',
    heading: 'Notas sobre arquitectura Salesforce',
    intro:
      'Escribo en español y en inglés, porque casi todo el buen material sobre arquitectura Salesforce está en inglés y la comunidad hispanohablante merece algo mejor que textos comerciales traducidos.',
    status: 'Aquí todavía no hay nada publicado. Mientras tanto, publico con regularidad en LinkedIn: es el mejor sitio para seguirme.',
    follow: 'Seguir en LinkedIn',
    topicsTitle: 'De qué hablaré',
    topics: [
      {
        title: 'Permisos y visibilidad, bien hechos',
        description:
          'El modelo con el que acaban la mayoría de las orgs, por qué deja de escalar y cómo razonar el acceso a los registros sin adivinar.',
      },
      {
        title: 'Integraciones que aguantan en producción',
        description: 'Idempotencia, reintentos, el patrón outbox y los fallos que solo aparecen con volumen.',
      },
      {
        title: 'Agentforce sin teatro',
        description: 'Qué hace de verdad en una org normal, cuánto cuesta y a qué casos de uso conviene decir que no.',
      },
    ],
  },
};

const texts = { en, es };
const cv = { en: cvEn, es: cvEs };

/** Uso en un componente: const { lang, t, href } = useI18n(Astro.currentLocale); */
export function useI18n(locale: string | undefined) {
  const lang: Lang = locale === 'es' ? 'es' : 'en';
  return { lang, t: texts[lang], cv: cv[lang], href: (path: string) => localePath(path, lang) };
}

/** "/blog" -> "/es/blog" en español; en inglés queda igual. */
export function localePath(path: string, lang: Lang) {
  return lang === 'es' ? `/es${path}` : path;
}
