import React from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { courseIds, courseTagKeys, stats } from '../mock';
import { useLanguage } from '../i18n/LanguageContext';

export default function Courses() {
  const { t, lang } = useLanguage();
  const experienceLabel = lang === 'es' ? '8 años' : '8yrs';
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left column */}
          <div className="md:sticky md:top-24">
            <div className="chip mb-5">
              <GraduationCap className="w-3.5 h-3.5 text-[#ff6a1a]" />
              {t('courses.chip')}
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
              {t('courses.titleA')}
              <span className="gradient-text"> {t('courses.titleB')}</span>
            </h2>
            <p className="mt-5 text-zinc-400 max-w-md">{t('courses.lead')}</p>
            <button className="btn-primary rounded-full px-5 py-2.5 text-sm mt-7 inline-flex items-center gap-2">
              {t('courses.cta')}
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-3 gap-3 mt-10">
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">100K+</div>
                <div className="text-xs text-zinc-500 mt-1">{t('courses.stats.students')}</div>
              </div>
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">{stats.editions}</div>
                <div className="text-xs text-zinc-500 mt-1">{t('courses.stats.editions')}</div>
              </div>
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">{experienceLabel}</div>
                <div className="text-xs text-zinc-500 mt-1">{t('courses.stats.experience')}</div>
              </div>
            </div>
          </div>

          {/* Right column - course cards */}
          <div className="space-y-4">
            {courseIds.map((id, idx) => (
              <div key={id} className="card-dark p-6 md:p-7 group cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#ff6a1a]">
                        0{idx + 1} · {t(`courses.tags.${courseTagKeys[idx]}`)}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                      {t(`courses.items.${id}.title`)}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                      {t(`courses.items.${id}.description`)}
                    </p>
                    <button className="mt-4 text-sm text-[#ff6a1a] hover:text-[#ff8437] transition-colors inline-flex items-center gap-1.5">
                      {t('courses.knowMore')}
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ff6a1a]/30 to-[#ff6a1a]/5 border border-[#ff6a1a]/25 flex items-center justify-center shrink-0">
                    <span className="font-display font-semibold text-[#ff9a5c]">{idx + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
