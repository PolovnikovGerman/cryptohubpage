import React from 'react';
import { partners } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

export default function Partners() {
  const { t } = useLanguage();
  return (
    <section className="relative -mt-12 pb-16">
      <div className="max-w-6xl mx-auto px-5 md:px-8 text-center">
        <p className="text-sm text-zinc-500 mb-6">{t('partners.title')}</p>
        <div className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-16"
            style={{ background: 'linear-gradient(to right, #0a0a0b, transparent)' }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-16"
            style={{ background: 'linear-gradient(to left, #0a0a0b, transparent)' }}
          />
          <div className="flex items-center justify-around gap-10 flex-wrap opacity-70">
            {partners.map((p) => (
              <span
                key={p}
                className="font-display text-xl md:text-2xl font-semibold text-zinc-400 hover:text-white transition-colors"
              >
                {p.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
