import React, { useEffect, useState } from 'react';
import { Menu, X, ChevronDown, User, Check } from 'lucide-react';
import { navLinks } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

const NavItem = ({ label, items, groupKey, isNew, newLabel }) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white transition-colors py-2">
        {label}
        {isNew && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#ff6a1a] text-black">
            {newLabel}
          </span>
        )}
        <ChevronDown className="w-3.5 h-3.5 opacity-70" />
      </button>
      {open && items && items.length > 0 && (
        <div className="absolute left-0 top-full pt-2 z-50">
          <div className="min-w-[220px] card-dark p-2 shadow-2xl">
            {items.map((it) => (
              <a
                key={it.key}
                href={it.href}
                className="block px-3 py-2 text-sm text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {t(`links.${groupKey}.${it.key}`)}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const LangSwitcher = () => {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        className="text-sm text-zinc-300 hover:text-white transition-colors flex items-center gap-1 px-2 py-1 rounded"
        aria-label="Language switcher"
      >
        {lang.toUpperCase()}
        <ChevronDown className="w-3.5 h-3.5 opacity-70" />
      </button>
      {open && (
        <div className="absolute right-0 top-full pt-2 z-50">
          <div className="min-w-[120px] card-dark p-1 shadow-2xl">
            {[
              { code: 'en', label: 'English' },
              { code: 'es', label: 'Español' },
            ].map((opt) => (
              <button
                key={opt.code}
                onClick={() => {
                  setLang(opt.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                  lang === opt.code
                    ? 'text-white bg-white/5'
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{opt.label}</span>
                {lang === opt.code && <Check className="w-3.5 h-3.5 text-[#ff6a1a]" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
        scrolled ? 'bg-[#0a0a0b]/85 backdrop-blur-lg border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#ff6a1a] flex items-center justify-center text-black font-bold">
              T
            </div>
            <span className="font-display font-semibold text-lg tracking-tight">Tutellus</span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            <NavItem label={t('nav.learn')} items={navLinks.learn} groupKey="learn" isNew newLabel={t('nav.new')} />
            <NavItem label={t('nav.tokenize')} items={navLinks.tokenize} groupKey="tokenize" />
            <NavItem label={t('nav.companies')} items={navLinks.companies} groupKey="companies" />
            <NavItem label={t('nav.community')} items={navLinks.community} groupKey="community" />
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LangSwitcher />
            <button className="btn-secondary flex items-center gap-2 px-4 py-2 rounded-full text-sm">
              <User className="w-4 h-4" />
              {t('nav.signup')}
            </button>
          </div>

          <button
            className="md:hidden text-zinc-200"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0a0a0b] border-t border-white/5">
          <div className="px-5 py-4 space-y-2">
            {['learn', 'tokenize', 'companies', 'community'].map((k) => (
              <a key={k} href="#" className="block py-2 text-zinc-300 hover:text-white">
                {t(`nav.${k}`)}
              </a>
            ))}
            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setLang('en')}
                className={`text-xs px-3 py-1 rounded-full border ${lang === 'en' ? 'border-[#ff6a1a] text-[#ff6a1a]' : 'border-[#26262b] text-zinc-400'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('es')}
                className={`text-xs px-3 py-1 rounded-full border ${lang === 'es' ? 'border-[#ff6a1a] text-[#ff6a1a]' : 'border-[#26262b] text-zinc-400'}`}
              >
                ES
              </button>
            </div>
            <button className="btn-primary w-full py-2.5 rounded-full text-sm mt-3">
              {t('nav.signup')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
