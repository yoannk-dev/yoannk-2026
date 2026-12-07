import type { Locale } from '../types/locale';

export const translations = {
  fr: {
    nav: {
      work: 'Parcours',
      stack: 'Stack',
      projects: 'Projets',
      // writing: 'Écrits',
      contact: 'Contact',
    },
    hero: {
      role: 'Senior Fullstack Engineer (frontend focus) / Product Engineer',
      available: 'Disponible pour de nouveaux projets',
      contactCta: 'Écrivez-moi',
      statement: 'Je construis des fonctionnalités produit de bout en bout, du besoin utilisateur à la mise en production — surtout en **React** & **TypeScript**.',
    },
    sections: {
      about: 'Profil',
      work: 'Parcours',
      stack: 'Stack & compétences',
      projects: 'Projets',
     // writing: 'Écrits',
      contact: 'Travaillons ensemble',
    },
    now: 'À Paris',
    yearsLabel: 'ans d\'expérience',
    rolesLabel: 'entreprises',
    stackLabel: 'stack principale',
    componentsLabel: 'composants livrés',
    viewSite: 'Voir le site',
    live: 'En ligne',
    soon: 'Bientôt',
    projectsIntro: 'Ce que je construis. Section régulièrement mise à jour.',
    writingIntro: 'Des notes sur le front-end, la performance, l\'architecture et l\'IA. Premiers articles à venir.',
    contactLead: 'Une idée, un poste, un café ?',
    backTop: 'Haut de page',
    colophon: 'Conçu & codé à Paris.',
    rights: 'Tous droits réservés.',
    themeLight: 'Clair',
    themeDark: 'Sombre',
    aboutBody: [
      '15 ans à livrer des produits à grande échelle, dans l\'immobilier et l\'e-commerce. Une approche produit, la maîtrise de React & TypeScript, et l\'IA au quotidien.',
    ],
  },
  en: {
    nav: {
      work: 'Work',
      stack: 'Stack',
      projects: 'Projects',
      writing: 'Writing',
      contact: 'Contact',
    },
    hero: {
      role: 'Senior Fullstack Engineer (frontend focus) / Product Engineer',
      available: 'Available for new projects',
      contactCta: 'Get in touch',
      statement: 'I build product features end to end, from user need to production — mostly with **React** & **TypeScript**.',
    },
    sections: {
      about: 'Profile',
      work: 'Experience',
      stack: 'Stack & skills',
      projects: 'Projects',
      writing: 'Writing',
      contact: 'Let\'s work together',
    },
    now: 'In Paris',
    yearsLabel: 'years of experience',
    rolesLabel: 'companies',
    stackLabel: 'core stack',
    componentsLabel: 'components shipped',
    viewSite: 'View site',
    live: 'Live',
    soon: 'Soon',
    projectsIntro: 'What I\'m building. Section regularly updated.',
    writingIntro: 'Notes on front-end, performance, architecture and AI. First articles coming soon.',
    contactLead: 'An idea, a role, a coffee?',
    backTop: 'Back to top',
    colophon: 'Designed & coded in Paris.',
    rights: 'All rights reserved.',
    themeLight: 'Light',
    themeDark: 'Dark',
    aboutBody: [
      '15 years shipping products for real estate and e-commerce at scale. Product mindset, React & TypeScript craft, AI in the daily workflow.',
    ],
  },
} as const satisfies Record<Locale, object>;

export type Translations = typeof translations.fr | typeof translations.en;

export const STATS = [
  { value: '15', labelKey: 'yearsLabel'      },
  { value: '5',  labelKey: 'rolesLabel'      },
  { value: '∞',  labelKey: 'componentsLabel' },
] as const;

export const KEYWORDS = [
  'React', 'TypeScript', 'IA', 'API', 'Performance', 'Architecture','Design systems', 'Testing', 'Monitoring'
];

export const EXPERIENCE = [
  {
    period: '2026 — Now',
    role: { fr: 'Fullstack/Product Engineer', en: 'Fullstack/Product Engineer' },
    company: 'recoda.app - Personal project',
    url: 'https://recoda.app',
    description: {
      fr: 'App sociale pour partager sa musique entre amis : recos d\'albums et de morceaux, collection de vinyles, CD et cassettes, liens d\'écoute vers sa plateforme de streaming. Conçue et développée de bout en bout : apps iOS, Android et web depuis une seule base Expo, API Hono typée, workers d\'enrichissement des métadonnées (MusicBrainz, Discogs, Cover Art Archive).',
      en: 'Social app for sharing music with friends: album and track recs, a vinyl, CD and tape collection, and listen links to your streaming service of choice. Designed and built end to end: iOS, Android and web apps from a single Expo codebase, a typed Hono API, and background workers that enrich metadata (MusicBrainz, Discogs, Cover Art Archive).',
    },
    tags: ['React Native', 'Expo', 'TypeScript', 'Hono', 'PostgreSQL', 'Zod'],
  },
  {
    period: '2023 — 2026',
    role: { fr: 'Senior Frontend Engineer', en: 'Senior Frontend Engineer' },
    company: 'Groupe SeLoger · AVIV Group',
    url: 'https://myselogerpro.com',
    description: {
      fr: 'Lead frontend de l\'équipe Portfolio (MySeLoger Pro) — la console de gestion des biens pour les pros de l\'immobilier. Nouvelles features portées de bout en bout : impliqué dès la conception et le refinement, jusqu\'au développement et à la mise en production. Architecture micro-frontend, mentorat de juniors, guilde IA.',
      en: 'Frontend lead of the Portfolio team (MySeLoger Pro) — the property-management console for real-estate pros. Owned new features end to end: involved from design and refinement through development and production release. Micro-frontend architecture, junior mentoring, AI tooling integration.',
    },
    tags: ['React', 'Angular', 'TypeScript', 'Micro-frontend', 'Testing Library', 'Webpack'],
  },
  {
    period: '2022 — 2023',
    role: { fr: 'Frontend Engineer', en: 'Frontend Engineer' },
    company: 'Drouot Immobilier',
    url: 'https://drouot.immo',
    description: {
      fr: 'Plateforme d\'enchères immobilières en temps réel, construite from scratch au sein d\'une équipe produit de trois (front, back, design). Impliqué à chaque étape, des choix produit et de la conception jusqu\'à la mise en production : interface d\'enchères live (WebSockets) et moteur de recherche avancé.',
      en: 'Real-time real-estate auction platform built from scratch in a three-person product team (front end, back end, design). Hands-on at every stage, from product decisions and design to production release: live bidding UI (WebSockets) and an advanced search engine.',
    },
    tags: ['React', 'Next.js', 'TypeScript', 'WebSockets', 'E2E'],
  },
  {
    period: '2020 — 2022',
    role: { fr: 'Co-fondateur & Lead Full-Stack freelance', en: 'Co-founder & Lead Full-Stack' },
    company: 'One More Time',
    url: '',
    description: {
      fr: 'Plateforme e-commerce de vêtements vintage. WordPress/WooCommerce headless, GraphQL, intégrations Algolia & Stripe, front Vue/Nuxt. + prestations freelance en parallèle.',
      en: 'Vintage clothing e-commerce platform. Headless WordPress/WooCommerce, GraphQL, Algolia & Stripe integrations, Vue/Nuxt front-end. + parallel freelance work.',
    },
    tags: ['Vue', 'Nuxt', 'GraphQL', 'Algolia', 'Stripe', 'Headless WP'],
  },
  {
    period: '2014 — 2020',
    role: { fr: 'Frontend Engineer & Product Manager', en: 'Frontend Engineer & Product Manager' },
    company: 'Birchbox / Blissim',
    url: 'https://blissim.fr',
    description: {
      fr: 'Frontend : évolutions produit, intégrations marketing & éditoriales, management de l\'équipe front. PM de 2018 à 2020 : roadmaps trimestrielles, user stories, coordination design/dev/data.',
      en: 'Frontend: product evolutions, marketing & editorial integrations, managing the front-end team. PM 2018–2020: quarterly roadmaps, user stories, design/dev/data coordination.',
    },
    tags: ['React', 'WordPress', 'jQuery', 'Product'],
  },
  {
    period: '2008 — 2014',
    role: { fr: 'Frontend Engineer', en: 'Frontend Engineer' },
    company: 'Brainsonic · Digital Brotherhood · AF83',
    url: '',
    description: {
      fr: 'Premières années en agence digitale : intégration, projets clients à fort trafic, fondations du métier.',
      en: 'Early agency years: integration, high-traffic client projects, learning the craft from the ground up.',
    },
    tags: ['JavaScript', 'HTML', 'CSS'],
  },
];

export const STACK_GROUPS = [
  { heading: { fr: 'Frontend & mobile', en: 'Frontend & mobile' }, items: ['React', 'React Native · Expo', 'TypeScript', 'Next.js', 'Angular', 'Vue · Nuxt'] },
  { heading: { fr: 'Backend & data',    en: 'Backend & data'    }, items: ['Node.js · Hono', 'PostgreSQL', 'REST · GraphQL', 'Zod', { fr: 'Jobs asynchrones', en: 'Background jobs' }, 'Ruby on Rails'] },
  { heading: { fr: 'Architecture',      en: 'Architecture'      }, items: ['Monorepo · pnpm', 'Micro-frontend', { fr: 'Temps réel (WebSockets)', en: 'Real-time (WebSockets)' }, { fr: 'Performance web', en: 'Web performance' }, 'Testing & E2E'] },
  { heading: { fr: 'Produit & équipe',  en: 'Product & team'    }, items: [
    { fr: 'Vision produit (ex-PM)',     en: 'Product mindset (ex-PM)' },
    { fr: 'Conception & refinement',    en: 'Design & refinement' },
    { fr: 'Ownership de bout en bout',  en: 'End-to-end ownership' },
    { fr: 'Mentorat & leadership',      en: 'Mentoring & leadership' },
    { fr: 'Coding assisté par IA',      en: 'AI-assisted coding' },
  ] },
];

export const PROJECTS = [
  { name: { fr: 'recoda', en: 'recoda' }, blurb: { fr: 'Partage tes recommandations musicales, gère ta collection d\'albums et garde ta wishlist toujours à portée de main dans une seule application.', en: 'Share your music recs, manage your album collection, and keep your wishlist close at hand in a single application' }, href: 'https://apps.apple.com/app/id6837832289', img: "/projects/recoda.jpg" },
  { name: { fr: 'Gambit', en: 'Gambit' }, blurb: { fr: 'Une application PWA d\'échecs pour deux joueurs partageant un seul appareil — asseyez-vous l\'un en face de l\'autre, et jouez avec un seul téléphone (ou tablette)', en: 'A pass-and-play chess PWA for two players sharing one device — sit across from each other, prop up the phone (or tablet)' }, href: 'https://chess.yoann-k.com/', img: "/projects/gambit.jpg" },
  { name: { fr: 'Vinyles', en: 'Vinyles' }, blurb: { fr: 'Une application de gestion de collection de vinyles personnelle, développée en Rails 8.1', en: 'A personal vinyl record collection tracker built with Rails 8.1' }, href: 'https://vinyles.yoann-k.com/', img: "/projects/vinyles.jpg" },
  { name: { fr: 'TS Fullstack Starter', en: 'TS Fullstack Starter' }, blurb: { fr: 'Monorepo TypeScript avec Next.js, tRPC, Prisma, Tailwind CSS, Turborepo et pnpm', en: 'TypeScript monorepo boilerplate with Next.js, tRPC, Prisma, Tailwind CSS, Turborepo & pnpm workspaces' }, href: 'https://github.com/yoannk-dev/ts-fullstack-starter', img: "/projects/starter.jpg" },
  { name: { fr: 'Drouot.immo', en: 'Drouot.immo' }, blurb: { fr: 'Une plateforme responsive construite de zéro, une architecture front-end scalable et maintenable. Enchères en direct', en: 'A responsive platform built from scratch, a scalable front-end architecture. Live Auction.' }, href: 'https://drouot.immo', img: "/projects/drouot-immo.jpg" },
  { name: { fr: 'Blissim', en: 'Blissim' }, blurb: { fr: 'Interface React/Next.js basée sur l\'API WordPress headless, afin de sortir du modèle monolithique classique', en: 'Built a React/Next.js front-end powered by the WordPress headless API, moving away from WordPress\'s traditional monolithic model.' }, href: 'https://blissim.fr', img: "/projects/blissim.jpg" },
];

export const WRITING = [
  { title: { fr: 'Micro-frontends sans la douleur',    en: 'Micro-frontends without the pain'      }, tag: 'Architecture' },
  { title: { fr: 'Mesurer (vraiment) la perf React',   en: 'Measuring React performance (for real)' }, tag: 'Performance'  },
  { title: { fr: 'Coder avec l\'IA, pas contre elle',  en: 'Coding with AI, not against it'         }, tag: 'AI'           },
];

export const ABOUT_META = [
  { label: { fr: 'FORMATION',   en: 'EDUCATION'   }, value: 'M1 Info-Comm · Univ. Nice-Sophia Antipolis. Certification RNCP39261 AI Software Development' },
  { label: { fr: 'DISTINCTION', en: 'AWARD'        }, value: 'UX Awards 2016 · Best mobile journey' },
  { label: { fr: 'LANGUES',     en: 'LANGUAGES'    }, value: { fr: 'Français (natif) · Anglais (pro)', en: 'French (native) · English (pro)' } },
];

export const CONTACT_ROWS = [
  { label: 'EMAIL',                         value: 'yoannk.dev@gmail.com',    href: 'mailto:yoannk.dev@gmail.com' },
  { label: { fr: 'LIEU', en: 'BASED' },    value: 'Paris, Île-de-France',  href: '' },
  { label: 'LINKEDIN',                      value: 'in/yoannkermet',        href: 'https://linkedin.com/in/yoannkermet' },
  { label: 'GITHUB',                        value: 'yoannk-dev',            href: 'https://github.com/yoannk-dev' },
];
