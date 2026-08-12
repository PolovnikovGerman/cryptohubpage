import React from 'react';
import { ShieldCheck, ArrowUpRight, Zap, Lock } from 'lucide-react';

export default function Leaders() {
  return (
    <section className="relative py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left visual */}
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-[#ff6a1a]/15 via-transparent to-transparent blur-2xl" />
              <div className="relative w-full h-full rounded-3xl border border-white/10 bg-[#0f0f13] overflow-hidden float-slow">
                {/* Isometric-style illustration made in CSS */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute inset-x-6 bottom-6 h-14 rounded-lg bg-gradient-to-br from-[#1a1a20] to-[#0f0f13] border border-white/10" />
                    <div className="absolute inset-x-14 bottom-16 h-14 rounded-lg bg-gradient-to-br from-[#1a1a20] to-[#0f0f13] border border-white/10" />
                    <div className="absolute inset-x-20 bottom-24 h-16 rounded-lg bg-gradient-to-br from-[#ff6a1a]/30 to-[#ff6a1a]/5 border border-[#ff6a1a]/40" />
                    <div className="absolute left-1/2 -translate-x-1/2 top-6 w-16 h-16 rounded-full bg-[#ff6a1a] shadow-[0_0_60px_20px_rgba(255,106,26,0.35)] flex items-center justify-center text-black font-display font-bold text-xl">
                      ₿
                    </div>
                    <div className="absolute top-16 left-2 w-8 h-8 rounded-md border border-white/15 bg-white/5 rotate-12" />
                    <div className="absolute top-24 right-4 w-6 h-6 rounded-full border border-[#ff6a1a]/40 bg-[#ff6a1a]/10" />
                    <div className="absolute bottom-4 right-8 w-4 h-4 rounded-sm bg-white/10 border border-white/10" />
                  </div>
                </div>
                <div
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Right content */}
          <div>
            <div className="chip mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#ff6a1a]" />
              Built Different
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight">
              Leaders in <span className="gradient-text">Tokenization</span> since 2017
            </h2>
            <p className="mt-5 text-zinc-400 leading-relaxed max-w-lg">
              We have worked on a multitude of networks and launched dozens of tokens to the
              market, being one of the international groups with the most experience in the
              industry.
            </p>

            <div className="mt-6 space-y-3 max-w-lg">
              <div className="card-dark p-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#ff6a1a]/15 border border-[#ff6a1a]/25 flex items-center justify-center shrink-0">
                  <Zap className="w-4.5 h-4.5 text-[#ff6a1a]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Own Web3 products</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    We develop our own tokenization and Web3 infrastructure end to end.
                  </p>
                </div>
              </div>
              <div className="card-dark p-4 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#ff6a1a]/15 border border-[#ff6a1a]/25 flex items-center justify-center shrink-0">
                  <Lock className="w-4.5 h-4.5 text-[#ff6a1a]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Security audits</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    We deliver token launches, audits and services for third parties.
                  </p>
                </div>
              </div>
            </div>

            <button className="btn-primary rounded-full px-5 py-2.5 text-sm mt-7 inline-flex items-center gap-2">
              Know more
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
