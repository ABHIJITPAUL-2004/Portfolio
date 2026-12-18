import { Award, ArrowUpRight, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, LEADERSHIP_AND_RESEARCH } from '../data/portfolio';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative bg-[#0b0d12] text-[#f3efe6] py-24 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3b82f6] mb-3">
              03 — Leadership &amp; Achievements
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[0.95]">
              Milestones.
            </h2>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 max-w-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#93c5fd] mb-1">
              {LEADERSHIP_AND_RESEARCH.leadRole.period}
            </p>
            <p className="font-display font-bold text-sm text-white">
              {LEADERSHIP_AND_RESEARCH.leadRole.title}
            </p>
            <p className="text-xs text-[#f3efe6]/60">
              {LEADERSHIP_AND_RESEARCH.leadRole.org}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-[#12161f]/80 hover:border-[#3b82f6]/40 p-7 flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3efe6]/50">
                    {item.category === 'Hackathon' ? (
                      <Sparkles className="w-3.5 h-3.5 text-[#3b82f6]" />
                    ) : (
                      <Award className="w-3.5 h-3.5 text-[#3b82f6]" />
                    )}
                    {item.category}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[#1d4ed8]/20 border border-[#3b82f6]/30 text-[#93c5fd]">
                    {item.metric}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl tracking-tight text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#f3efe6]/65 leading-relaxed">
                  {item.detail}
                </p>
              </div>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#93c5fd] hover:text-white transition-colors"
                >
                  View Reference
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
