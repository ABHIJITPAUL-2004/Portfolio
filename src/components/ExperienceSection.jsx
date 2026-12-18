import { ArrowUpRight, Briefcase, GraduationCap, Microscope } from 'lucide-react';
import {
  EXPERIENCE,
  LEADERSHIP_AND_RESEARCH,
  PROFILE,
  SKILLS,
} from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative bg-[#0f131b] text-[#f3efe6] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="mb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3b82f6] mb-3">
            02 — Experience, Research &amp; Craft
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[0.95]">
            Systems &amp; Research.
          </h2>
        </div>

        {/* Experience + Education 2-col */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.role}
              className="rounded-2xl border border-white/10 bg-[#0b0d12]/70 p-7 sm:p-9 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#3b82f6]">
                    <Briefcase className="w-3.5 h-3.5" />
                    Experience
                  </span>
                  <span className="font-mono text-[11px] text-[#f3efe6]/50">
                    {exp.period}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-1">
                  {exp.role}
                </h3>
                <p className="text-sm text-[#f3efe6]/65 mb-5">
                  {exp.organization} · {exp.location}
                </p>
                <ul className="space-y-2.5 text-sm text-[#f3efe6]/75 leading-relaxed">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1d4ed8] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[#f3efe6]/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Education Card */}
          <div className="rounded-2xl border border-white/10 bg-[#0b0d12]/70 p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#3b82f6]">
                  <GraduationCap className="w-3.5 h-3.5" />
                  Education
                </span>
                <span className="font-mono text-[11px] text-[#f3efe6]/50">
                  {PROFILE.duration}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-1">
                {PROFILE.university}
              </h3>
              <p className="text-sm text-[#f3efe6]/65 mb-5">
                {PROFILE.degree} · {PROFILE.location}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-[#1d4ed8]/20 border border-[#3b82f6]/40 text-[#93c5fd]">
                  CGPA: {PROFILE.cgpa}
                </span>
                <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[#f3efe6]/80">
                  Sem 1 Peak: {PROFILE.sem1Peak}
                </span>
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f3efe6]/45 mb-2.5">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.coursework.map((c) => (
                  <span
                    key={c}
                    className="font-mono text-[10px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-[#f3efe6]/70"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Research Paper Spotlight */}
        <div className="rounded-2xl border border-[#3b82f6]/25 bg-gradient-to-br from-[#1d4ed8]/[0.10] via-[#0b0d12]/80 to-[#0b0d12] p-7 sm:p-10 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#93c5fd]">
                <Microscope className="w-3.5 h-3.5" />
                {LEADERSHIP_AND_RESEARCH.paper.program}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-white/10 text-[#f3efe6]/80">
                {LEADERSHIP_AND_RESEARCH.paper.status}
              </span>
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl tracking-tight mb-3">
              {LEADERSHIP_AND_RESEARCH.paper.title}
            </h3>
            <p className="text-sm text-[#f3efe6]/70 leading-relaxed">
              {LEADERSHIP_AND_RESEARCH.paper.summary}
            </p>
          </div>
          <a
            href={LEADERSHIP_AND_RESEARCH.paper.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 shrink-0 rounded-full bg-white/10 hover:bg-[#1d4ed8] border border-white/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors"
          >
            View Study Repo
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Technical Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SKILLS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-white/10 bg-[#0b0d12]/60 p-5"
            >
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/50 mb-4">
                {group.title}
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-white/[0.05] text-[#f3efe6]/85 border border-white/[0.07]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
