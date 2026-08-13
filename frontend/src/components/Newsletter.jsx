import React, { useState } from 'react';
import { ArrowRight, Mail, User, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export default function Newsletter() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  const submit = (e) => {
    e.preventDefault();
    if (!email || !agree) return;
    const list = JSON.parse(localStorage.getItem('tutellus_newsletter') || '[]');
    list.push({ name, email, at: new Date().toISOString() });
    localStorage.setItem('tutellus_newsletter', JSON.stringify(list));
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setName('');
    setEmail('');
    setAgree(false);
  };

  return (
    <section className="relative py-20 border-t border-white/5">
      <div className="max-w-3xl mx-auto px-5 md:px-8 text-center">
        <div className="chip mb-5 mx-auto">
          <Mail className="w-3.5 h-3.5 text-[#ff6a1a]" />
          {t('newsletter.chip')}
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
          {t('newsletter.titleA')} <span className="gradient-text">{t('newsletter.titleHighlight')}</span>
        </h2>
        <p className="text-zinc-400 mt-4">{t('newsletter.lead')}</p>

        <form onSubmit={submit} className="mt-8 max-w-md mx-auto space-y-3 text-left">
          <div className="relative">
            <User className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t('newsletter.name')}
              className="w-full bg-[#131317] border border-[#26262b] rounded-full pl-11 pr-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#ff6a1a] transition-colors"
            />
          </div>
          <div className="relative">
            <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletter.email')}
              className="w-full bg-[#131317] border border-[#26262b] rounded-full pl-11 pr-4 py-3 text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#ff6a1a] transition-colors"
            />
          </div>
          <label className="flex items-start gap-2 text-xs text-zinc-500 px-2">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-0.5 accent-[#ff6a1a]"
            />
            <span>
              {t('newsletter.consentA')}{' '}
              <a href="#" className="text-[#ff6a1a] hover:underline">
                {t('newsletter.consentLink')}
              </a>
              .
            </span>
          </label>
          <button
            type="submit"
            disabled={!agree || !email}
            className="btn-primary w-full rounded-full py-3 text-sm flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitted ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                {t('newsletter.subscribed')}
              </>
            ) : (
              <>
                {t('newsletter.send')}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
