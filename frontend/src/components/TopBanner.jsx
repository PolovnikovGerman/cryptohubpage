import React, { useEffect, useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { bannerConfig } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

function useCountdown(iso) {
  const target = new Date(iso).getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

const TimeBox = ({ value, label }) => (
  <div className="flex flex-col items-center justify-center bg-[#14141a] border border-[#26262b] rounded-md px-3 py-1.5 min-w-[52px]">
    <span className="font-display font-semibold text-white text-base leading-none">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-[10px] uppercase tracking-wider text-zinc-500 mt-0.5">{label}</span>
  </div>
);

export default function TopBanner() {
  const { days, hours, minutes, seconds } = useCountdown(bannerConfig.targetIso);
  const { t } = useLanguage();

  return (
    <div className="top-bar pt-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-[#ff6a1a]/15 border border-[#ff6a1a]/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#ff6a1a]" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-white font-medium truncate">{t('banner.title')}</p>
              <p className="text-xs text-zinc-500 truncate">{t('banner.meta')} · {t('banner.subtitle')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TimeBox value={days} label={t('banner.days')} />
            <TimeBox value={hours} label={t('banner.hrs')} />
            <TimeBox value={minutes} label={t('banner.min')} />
            <TimeBox value={seconds} label={t('banner.sec')} />
            <button className="btn-primary rounded-full px-4 py-2 text-sm flex items-center gap-1.5 ml-1">
              {t('banner.cta')}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
