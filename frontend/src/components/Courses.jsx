import React from 'react';
import { ArrowUpRight, GraduationCap } from 'lucide-react';
import { courses, stats } from '../mock';

export default function Courses() {
  return (
    <section className="relative py-20">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left column */}
          <div className="md:sticky md:top-24">
            <div className="chip mb-5">
              <GraduationCap className="w-3.5 h-3.5 text-[#ff6a1a]" />
              Our courses
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
              Learn from the leaders of the
              <span className="gradient-text"> Web3 movement</span>
            </h2>
            <p className="mt-5 text-zinc-400 max-w-md">
              Since {stats.studentsSince}, more than {stats.studentsCount} people have enjoyed
              our courses, masters and bootcamps in more than {stats.editions} editions.
            </p>
            <button className="btn-primary rounded-full px-5 py-2.5 text-sm mt-7 inline-flex items-center gap-2">
              Discover our courses
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-3 gap-3 mt-10">
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">100K+</div>
                <div className="text-xs text-zinc-500 mt-1">Students</div>
              </div>
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">30+</div>
                <div className="text-xs text-zinc-500 mt-1">Editions</div>
              </div>
              <div className="card-dark p-4">
                <div className="font-display text-2xl font-semibold gradient-text">8yrs</div>
                <div className="text-xs text-zinc-500 mt-1">Experience</div>
              </div>
            </div>
          </div>

          {/* Right column - course cards */}
          <div className="space-y-4">
            {courses.map((c, idx) => (
              <div key={c.id} className="card-dark p-6 md:p-7 group cursor-pointer">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-[11px] font-medium uppercase tracking-wider text-[#ff6a1a]">
                        0{idx + 1} · {c.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                      {c.title}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{c.description}</p>
                    <button className="mt-4 text-sm text-[#ff6a1a] hover:text-[#ff8437] transition-colors inline-flex items-center gap-1.5">
                      {c.cta}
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
