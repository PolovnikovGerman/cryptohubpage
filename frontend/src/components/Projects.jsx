import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight, Boxes } from 'lucide-react';
import { projectIds } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

export default function Projects() {
  const scrollerRef = useRef(null);
  const { t } = useLanguage();

  const scroll = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="chip mb-4">
              <Boxes className="w-3.5 h-3.5 text-[#ff6a1a]" />
              {t('projects.chip')}
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">{t('projects.title')}</h2>
            <p className="text-zinc-400 mt-2 text-sm max-w-md">{t('projects.lead')}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="btn-secondary w-10 h-10 rounded-full flex items-center justify-center"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="btn-primary w-10 h-10 rounded-full flex items-center justify-center"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none' }}
        >
          {projectIds.map((id, i) => (
            <article
              key={id}
              className="card-dark min-w-[300px] md:min-w-[340px] snap-start p-6 flex flex-col"
            >
              <div
                className="aspect-[16/10] rounded-xl border border-white/10 overflow-hidden mb-5 relative"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,106,26,0.18), rgba(255,106,26,0.02))',
                }}
              >
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-3xl font-bold text-white/80">{t(`projects.items.${id}.name`)}</span>
                </div>
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-black/50 border border-white/10 text-zinc-300">
                  {t('projects.badge')} 0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-white">{t(`projects.items.${id}.name`)}</h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed flex-1">{t(`projects.items.${id}.description`)}</p>
              <button className="mt-5 text-sm text-[#ff6a1a] hover:text-[#ff8437] transition-colors inline-flex items-center gap-1.5 self-start">
                {t('projects.knowMore')}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
