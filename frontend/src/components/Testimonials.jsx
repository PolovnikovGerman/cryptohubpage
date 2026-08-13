import React from 'react';
import { Quote, Star } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

const avatarColors = [
  'from-[#ff6a1a] to-[#c94d0f]',
  'from-[#f59e0b] to-[#b45309]',
  'from-[#f97316] to-[#c2410c]',
  'from-[#fb923c] to-[#9a3412]',
  'from-[#eab308] to-[#854d0e]',
  'from-[#f87171] to-[#991b1b]',
];

const initials = (name) =>
  name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

const Card = ({ item, i }) => (
  <article
    className="card-dark p-5 md:p-6 w-[300px] md:w-[360px] shrink-0 relative"
    aria-label={`Testimonial from ${item.name}`}
  >
    <Quote className="absolute top-4 right-4 w-6 h-6 text-[#ff6a1a]/30" />
    <div className="flex items-center gap-3 mb-4">
      <div
        className={`w-11 h-11 rounded-full bg-gradient-to-br ${
          avatarColors[i % avatarColors.length]
        } flex items-center justify-center text-black font-display font-semibold text-sm shrink-0`}
      >
        {initials(item.name)}
      </div>
      <div className="min-w-0">
        <p className="font-medium text-white text-sm truncate">{item.name}</p>
        <p className="text-xs text-zinc-500 truncate">{item.role}</p>
      </div>
    </div>
    <div className="flex items-center gap-0.5 mb-2">
      {Array.from({ length: 5 }).map((_, s) => (
        <Star key={s} className="w-3.5 h-3.5 fill-[#ff6a1a] text-[#ff6a1a]" />
      ))}
    </div>
    <p className="text-sm text-zinc-300 leading-relaxed">“{item.quote}”</p>
    <p className="text-[11px] text-zinc-500 mt-3 uppercase tracking-wider">{item.course}</p>
  </article>
);

const Row = ({ items, direction = 'left' }) => {
  // Duplicate for seamless loop
  const loop = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10"
        style={{ background: 'linear-gradient(to right, #0a0a0b, transparent)' }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10"
        style={{ background: 'linear-gradient(to left, #0a0a0b, transparent)' }}
      />
      <div
        className={`flex gap-5 py-2 ${direction === 'left' ? 'marquee-left' : 'marquee-right'}`}
        style={{ width: 'max-content' }}
      >
        {loop.map((it, i) => (
          <Card key={`${it.name}-${i}`} item={it} i={i} />
        ))}
      </div>
    </div>
  );
};

export default function Testimonials() {
  const { t } = useLanguage();
  const items = t('testimonials.items') || [];
  // Split into two rows
  const mid = Math.ceil(items.length / 2);
  const row1 = items.slice(0, mid);
  const row2 = items.slice(mid);

  return (
    <section className="relative py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8 text-center mb-10">
        <div className="chip mb-5 mx-auto">
          <Star className="w-3.5 h-3.5 text-[#ff6a1a]" />
          {t('testimonials.chip')}
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
          {t('testimonials.titleA')} <span className="gradient-text">{t('testimonials.titleB')}</span>
        </h2>
        <p className="text-zinc-400 mt-3 max-w-xl mx-auto">{t('testimonials.lead')}</p>

        {/* Trust stats */}
        <div className="flex items-center justify-center gap-8 md:gap-12 mt-8">
          <div>
            <div className="font-display text-2xl md:text-3xl font-semibold text-white">4.9</div>
            <div className="flex items-center gap-0.5 mt-1 justify-center">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} className="w-3 h-3 fill-[#ff6a1a] text-[#ff6a1a]" />
              ))}
            </div>
            <div className="text-[11px] text-zinc-500 mt-1">{t('testimonials.rating')}</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="font-display text-2xl md:text-3xl font-semibold text-white">98%</div>
            <div className="text-[11px] text-zinc-500 mt-1">{t('testimonials.completion')}</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="font-display text-2xl md:text-3xl font-semibold text-white">100K+</div>
            <div className="text-[11px] text-zinc-500 mt-1">{t('testimonials.students')}</div>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {row1.length > 0 && <Row items={row1} direction="left" />}
        {row2.length > 0 && <Row items={row2} direction="right" />}
      </div>
    </section>
  );
}
