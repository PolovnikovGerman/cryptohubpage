import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const accepted = localStorage.getItem('tutellus_cookie');
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const decide = (value) => {
    localStorage.setItem('tutellus_cookie', value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md z-[60]">
      <div className="card-dark p-4 md:p-5 relative shadow-2xl">
        <button
          className="absolute top-3 right-3 text-zinc-500 hover:text-white"
          onClick={() => decide('dismissed')}
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>
        <h4 className="font-display font-semibold text-white text-base mb-1">{t('cookies.title')}</h4>
        <p className="text-xs text-zinc-400 leading-relaxed pr-6">{t('cookies.body')}</p>
        <div className="flex items-center justify-end gap-2 mt-4">
          <button
            onClick={() => decide('denied')}
            className="btn-secondary rounded-full px-4 py-1.5 text-xs"
          >
            {t('cookies.deny')}
          </button>
          <button
            onClick={() => decide('accepted')}
            className="btn-primary rounded-full px-4 py-1.5 text-xs"
          >
            {t('cookies.accept')}
          </button>
        </div>
      </div>
    </div>
  );
}
