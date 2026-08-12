// Mock data for the Tutellus-style crypto landing page
export const navLinks = {
  learn: [
    { label: 'Certifications', href: '#' },
    { label: 'Tokenization Master', href: '#' },
    { label: 'Master 100X', href: '#' },
    { label: 'Crypto Taxation 360', href: '#' },
    { label: 'Web3 Fundamentals', href: '#' },
    { label: 'Free crypto courses', href: '#' },
    { label: 'Generalist courses', href: '#' },
  ],
  tokenize: [
    { label: 'Whitelabel', href: '#' },
    { label: 'DAPPComposer', href: '#' },
    { label: 'NFTComposer', href: '#' },
    { label: 'HumanWallet', href: '#' },
  ],
  companies: [
    { label: 'Corporate Services', href: '#' },
    { label: 'Liquid Equity', href: '#' },
  ],
  community: [
    { label: 'Criptoblog', href: '#' },
    { label: 'Tutellus TV', href: '#' },
    { label: 'Glossary', href: '#' },
    { label: 'Discord', href: '#' },
  ],
};

export const courses = [
  {
    id: 'crypto-100x',
    title: 'Crypto 100X Master',
    tag: 'Featured',
    description:
      'From zero to becoming a professional cryptocurrency investor in 4 months.',
    cta: 'Know more',
  },
  {
    id: 'tokenization-master',
    title: 'Tokenization Master',
    tag: 'Program',
    description:
      'The most complete program to learn how to create, launch, market and generate liquidity through tokens and tokenization processes.',
    cta: 'Know more',
  },
  {
    id: 'crypto-fundamentals',
    title: 'Crypto Fundamentals',
    tag: 'Starter',
    description:
      'The best way to get started. We have compiled the best educational materials from our 3 bootcamps in this Master.',
    cta: 'Know more',
  },
];

export const projects = [
  {
    id: 'reental',
    name: 'Reental',
    description:
      'Tokenization of real estate properties to generate passive income, allowing broad access to the real estate market and simplifying comprehensive asset management.',
  },
  {
    id: 'turinlabs',
    name: 'Turinlabs',
    description:
      'Web3 tools to facilitate instant Bitcoin transactions, payment acceptance in Bitcoin L2, and enterprise equity tokenization, making it Liquid through real pools.',
  },
  {
    id: 'nash21',
    name: 'Nash21',
    description:
      'Blockchain platform that converts rental contracts into NFTs, guaranteeing and maximizing rents with advanced liquidity options.',
  },
  {
    id: 'bull-run',
    name: 'Bull Run',
    description:
      'The first tokenized magazine exploring the bitcoin and blockchain revolution, curated by Ramón Rubio.',
  },
];

export const partners = [
  'Coinbase',
  'Spotify',
  'Slack',
  'Dropbox',
  'Webflow',
  'Zoom',
];

export const stats = {
  studentsSince: 2017,
  studentsCount: '100,000+',
  editions: '30+',
};

export const banner = {
  title: 'Tokenization — Secure investment 2026',
  meta: 'Wed, October 22 — 7:00 PM (Madrid)',
  subtitle: 'Free webinar to organize your crypto taxes and build your 2026 plan',
  targetIso: (() => {
    // 4 days from now for demo purposes
    const d = new Date();
    d.setDate(d.getDate() + 4);
    d.setHours(19, 0, 0, 0);
    return d.toISOString();
  })(),
};
