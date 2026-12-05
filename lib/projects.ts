type ProjectPreview = {
  url: string;
  availability: 'public' | 'paused' | 'unverified';
};

export type Project = {
  slug: string;
  kind: 'websites' | 'products' | 'concepts';
  title: string;
  category: string;
  summary: string;
  accent: string;
  cover?: string;
  role?: string;
  contribution?: string;
  decision?: string;
  stack?: readonly string[];
  preview?: ProjectPreview;
};

export const projects: readonly Project[] = [
  {
    slug: 'glock-media',
    kind: 'websites',
    title: 'Glock Media',
    category: 'Agency website',
    summary: 'A website for a content production and growth agency working across YouTube, TikTok, Instagram and other platforms.',
    accent: '#eed0a4',
    cover: '/project-covers/glock-media.png',
    role: 'Full-Stack Developer',
    contribution: 'Built the public agency website, organizing its services, production process and supported industries.',
    decision: 'Paired cinematic production footage with a structured service and process narrative.',
    stack: ['HTML', 'CSS', 'Vanilla JavaScript'],
    preview: { url: 'https://www.glockmedia.com/', availability: 'public' },
  },
  {
    slug: 'grapes-and-sons',
    kind: 'websites',
    title: 'Grapes & Sons Excavating',
    category: 'Construction services website',
    summary: 'An excavation company website that presents services and past work and gives customers a way to request an estimate.',
    accent: '#edb27a',
    cover: '/project-covers/grapes-and-sons.jpg',
    preview: { url: 'https://grapes-sons.littlepanda024.workers.dev/', availability: 'public' },
  },
  {
    slug: 'shining-vacation-homes',
    kind: 'websites',
    title: 'Shining Vacation Homes',
    category: 'Hospitality website',
    summary: 'A Dubai vacation-rental and property-management site with property categories and an enquiry form.',
    accent: '#e3b590',
    cover: '/project-covers/shining-vacation-homes.jpg',
    preview: { url: 'https://shiningvacationhomes.com/', availability: 'public' },
  },
  {
    slug: 'edukick',
    kind: 'websites',
    title: 'EduKick',
    category: 'Education website',
    summary: 'An international football and education site where families can compare academies and explore study routes.',
    accent: '#cee4ac',
    cover: '/project-covers/edukick.jpg',
    preview: { url: 'https://edukick.com/', availability: 'public' },
  },
  {
    slug: 'bilotta-traders',
    kind: 'websites',
    title: 'Bilotta Traders',
    category: 'Trading website',
    summary: 'A commodity trading website with a product catalogue and a step-by-step overview of its transaction process.',
    accent: '#a8c7ed',
    cover: '/project-covers/bilotta-traders.jpg',
    preview: { url: 'https://bilottatraders.com/', availability: 'public' },
  },
  {
    slug: 'perpetua-lis',
    kind: 'concepts',
    title: 'Perpetua LIS Homepage Concept',
    category: 'Homepage concept',
    summary: 'An initial homepage concept for a learning intelligence system that turns an organisation’s own material into courses and assessments.',
    accent: '#d5c9ed',
    cover: '/project-covers/perpetua-lis.jpg',
    role: 'Sole designer and developer',
    contribution: 'Designed and built the responsive homepage and its interactive capability tabs and FAQs.',
    decision: 'Used workflow illustrations to explain the product experience at the concept stage.',
    preview: { url: 'https://perpetua-lis-concept.littlepanda024.workers.dev/', availability: 'public' },
  },
  {
    slug: 'aan-event-management',
    kind: 'concepts',
    title: 'AAN Event Management Concept',
    category: 'Website concept',
    summary: 'An event-services website concept with a category-filtered gallery, service packages and a planning process overview.',
    accent: '#efc1cf',
    cover: '/project-covers/aan-event-management.jpg',
    role: 'Sole designer and developer',
    contribution: 'Designed and built the full website concept, including the event gallery and its category filters.',
    stack: ['Next.js', 'React', 'TypeScript'],
    preview: { url: 'https://ann-event-management-concept.littlepanda024.workers.dev/', availability: 'public' },
  },
  {
    slug: 'the-akkaas',
    kind: 'websites',
    title: 'The Akkaas',
    category: 'Agency website',
    summary: 'A creative technology and brand-experience agency site spanning design, strategy, development and immersive work.',
    accent: '#d9e196',
    cover: '/project-covers/the-akkaas.png',
    role: 'Team Collaboration',
    contribution: 'Collaborated on the agency website across positioning, services, portfolio work and enquiry paths.',
    decision: 'Structured the site around a clear path from agency positioning to services, project proof and contact.',
    stack: ['WordPress', 'Elementor'],
    preview: { url: 'https://theakkaas.com/', availability: 'unverified' },
  },
  {
    slug: 'luxeretail',
    kind: 'products',
    title: 'LuxeRetail',
    category: 'Commerce product',
    summary: 'A designer apparel storefront paired with merchant analytics, product management and tiered customer experiences.',
    accent: '#ebc6c6',
    cover: '/project-covers/luxeretail.jpg',
    role: 'Full-stack development and interface execution',
    contribution: 'Built the storefront and merchant-facing operational tools within one product.',
    decision: 'Kept the storefront restrained and gave analytics and product management room for denser information.',
    stack: ['React', 'Vite', 'Firebase'],
    preview: { url: 'https://luxeretail.littlepanda024.workers.dev/', availability: 'public' },
  },
  {
    slug: 'flixsphere',
    kind: 'products',
    title: 'FlixSphere',
    category: 'Discovery product',
    summary: 'A film, series and anime discovery experience with dynamic backdrops, cast indexes and media controls.',
    accent: '#bdd8ef',
    cover: '/project-covers/flixsphere.jpg',
    role: 'Full-stack development and interface execution',
    contribution: 'Built the responsive interface around film data, authentication and media browsing.',
    decision: 'Used artwork to set the tone while preserving familiar controls for discovery and playback.',
    stack: ['React', 'Vite', 'Firebase', 'Axios', 'TMDB API'],
    preview: { url: 'https://flixsphere.littlepanda024.workers.dev/', availability: 'public' },
  },
];
