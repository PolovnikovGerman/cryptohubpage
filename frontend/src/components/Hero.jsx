import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 stars opacity-70" />
      <div className="light-rays" />

      <div className="relative max-w-5xl mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-6 text-center">
        <div className="inline-flex chip mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff6a1a] pulse-glow" />
          {t('hero.chip')}
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight">
          {t('hero.titleA')}
          <br />
          <span className="gradient-text">{t('hero.titleB')}</span>
        </h1>

        <p className="mt-6 text-zinc-400 text-base md:text-lg max-w-2xl mx-auto">
          {t('hero.subtitleA')} <span className="text-white font-medium">Tutellus</span>
          {t('hero.subtitleB')}
        </p>

        <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
          <button className="btn-primary rounded-full px-6 py-3 text-sm flex items-center gap-2">
            {t('hero.ctaPrimary')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="btn-secondary rounded-full px-6 py-3 text-sm flex items-center gap-2">
            <Play className="w-4 h-4 text-[#ff6a1a]" />
            {t('hero.ctaSecondary')}
          </button>
        </div>
      </div>

      <div className="horizon-glow relative" />
    </section>
  );
}
