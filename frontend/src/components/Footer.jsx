import React from 'react';
import { Twitter, Facebook, Instagram, Linkedin, MessageCircle } from 'lucide-react';
import { navLinks } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

const Column = ({ title, items, groupKey }) => {
  const { t } = useLanguage();
  return (
    <div>
      <h4 className="font-display text-sm font-semibold text-white mb-4">{title}</h4>
      <ul className="space-y-2.5">
        {items.map((it) => (
          <li key={it.key}>
            <a
              href={it.href}
              className="text-sm text-zinc-400 hover:text-[#ff6a1a] transition-colors"
            >
              {t(`links.${groupKey}.${it.key}`)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="relative border-t border-white/5 bg-[#08080a] pt-14">
      <div className="max-w-5xl mx-auto px-5 md:px-8 pb-10 text-center">
        <p className="text-xs text-zinc-500 leading-relaxed">
          {t('footer.disclaimer')}{' '}
          <a href="#" className="text-[#ff6a1a] hover:underline">
            {t('footer.location')}
          </a>
          .
        </p>
      </div>

      <div className="divider" />

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 grid gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-[#ff6a1a] flex items-center justify-center text-black font-bold">
              T
            </div>
            <span className="font-display font-semibold text-lg">Tutellus</span>
          </div>
          <p className="text-sm text-zinc-400 max-w-xs">
            {t('footer.tagline')}{' '}
            <a href="mailto:hello@tutellus.com" className="text-[#ff6a1a] hover:underline">
              hello@tutellus.com
            </a>
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Twitter, Facebook, Instagram, Linkedin, MessageCircle].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-9 h-9 rounded-full border border-[#26262b] flex items-center justify-center text-zinc-400 hover:text-[#ff6a1a] hover:border-[#ff6a1a]/50 transition-colors"
                aria-label="Social link"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <Column title={t('footer.columns.learn')} items={navLinks.learn} groupKey="learn" />
        <Column title={t('footer.columns.tokenize')} items={navLinks.tokenize} groupKey="tokenize" />
        <div className="space-y-10">
          <Column title={t('footer.columns.companies')} items={navLinks.companies} groupKey="companies" />
          <Column title={t('footer.columns.community')} items={navLinks.community} groupKey="community" />
        </div>
      </div>

      <div className="divider" />
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Tutellus. {t('footer.rights')}
        </p>
        <div className="flex items-center gap-5 text-xs text-zinc-500">
          <a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('footer.terms')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('footer.cookies')}</a>
        </div>
      </div>
    </footer>
  );
}
