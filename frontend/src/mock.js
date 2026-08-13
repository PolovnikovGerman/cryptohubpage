// Static ids/keys - human-readable copy lives in /src/i18n/translations.js
export const navLinks = {
  learn: [
    { key: 'certifications', href: '#' },
    { key: 'tokenizationMaster', href: '#' },
    { key: 'master100x', href: '#' },
    { key: 'cryptoTaxation', href: '#' },
    { key: 'web3Fundamentals', href: '#' },
    { key: 'freeCourses', href: '#' },
    { key: 'generalist', href: '#' },
  ],
  tokenize: [
    { key: 'whitelabel', href: '#' },
    { key: 'dapp', href: '#' },
    { key: 'nft', href: '#' },
    { key: 'humanWallet', href: '#' },
  ],
  companies: [
    { key: 'corporate', href: '#' },
    { key: 'liquid', href: '#' },
  ],
  community: [
    { key: 'blog', href: '#' },
    { key: 'tv', href: '#' },
    { key: 'glossary', href: '#' },
    { key: 'discord', href: '#' },
  ],
};

export const courseIds = ['crypto-100x', 'tokenization-master', 'crypto-fundamentals'];
export const courseTagKeys = ['featured', 'program', 'starter'];

export const projectIds = ['reental', 'turinlabs', 'nash21', 'bull-run'];

export const partners = ['Coinbase', 'Spotify', 'Slack', 'Dropbox', 'Webflow', 'Zoom'];

export const stats = {
  studentsSince: 2017,
  studentsCount: '100,000+',
  editions: '30+',
};

export const bannerConfig = {
  targetIso: (() => {
    const d = new Date();
    d.setDate(d.getDate() + 4);
    d.setHours(19, 0, 0, 0);
    return d.toISOString();
  })(),
};
