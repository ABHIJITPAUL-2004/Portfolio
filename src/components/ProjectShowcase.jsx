import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Github, Globe } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectShowcase() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.project-hero-card');
      cards.forEach((card) => {
        const img = card.querySelector('.project-card-img');
        const content = card.querySelector('.project-card-content');

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 78%',
                once: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative bg-[#0b0d12] text-[#f3efe6] py-24 sm:py-32"
    >
      <div className="absolute inset-0 bg-grid-dark pointer-events-none opacity-60" />

      {/* Section Intro */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 mb-16 sm:mb-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3b82f6] mb-3">
            01 — Selected Projects
          </p>
          <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[0.95]">
            Built to Ship.
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#f3efe6]/60 max-w-md leading-relaxed">
          Full-stack SaaS products, distributed Java Spring Boot backends, and
          real-world web platforms. Live Vercel deployments linked first where
          available.
        </p>
      </div>

      {/* Dedicated Hero Title Card for EVERY project as user scrolls */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 flex flex-col gap-12 sm:gap-20">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="project-hero-card group relative rounded-[28px] overflow-hidden border border-white/10 bg-[#12161f] min-h-[520px] sm:min-h-[600px] flex flex-col justify-between shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
          >
            {/* Full-bleed background visual with ScrollTrigger parallax */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={project.image}
                alt={`${project.title} — ${project.subtitle}`}
                onError={(e) => {
                  if (project.fallbackImage) {
                    e.currentTarget.src = project.fallbackImage;
                  }
                }}
                className="project-card-img w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-700 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-[#0b0d12]/72 to-[#0b0d12]/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b0d12]/90 via-[#0b0d12]/45 to-transparent" />
            </div>

            {/* Top metadata bar */}
            <div className="relative z-10 p-7 sm:p-11 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
                <span className="text-[#3b82f6] font-medium">
                  {project.index}
                </span>
                <span className="w-6 h-px bg-white/25" />
                <span className="text-[#f3efe6]/75">{project.category}</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
                {project.liveUrl && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1d4ed8]/25 border border-[#3b82f6]/40 text-[#93c5fd] px-3 py-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3b82f6] animate-pulse" />
                    Live
                  </span>
                )}
                <span className="rounded-full bg-white/5 border border-white/10 text-[#f3efe6]/70 px-3 py-1">
                  {project.year}
                </span>
              </div>
            </div>

            {/* Bottom hero title card content */}
            <div className="project-card-content relative z-10 p-7 sm:p-11 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#f3efe6]/60 mb-2">
                  {project.subtitle}
                </p>
                <h3 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-[-0.04em] leading-[0.92] text-white mb-5">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-[#f3efe6]/75 leading-relaxed mb-6">
                  {project.summary}
                </p>

                <ul className="space-y-1.5 text-xs sm:text-sm text-[#f3efe6]/65 mb-7">
                  {project.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1d4ed8] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* Stack tags */}
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] sm:text-[11px] tracking-[0.06em] px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[#f3efe6]/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right rail: signature metric + direct Vercel / GitHub links */}
              <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
                <div className="lg:text-right">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/45">
                    {project.metricLabel}
                  </p>
                  <p className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white">
                    {project.metricValue}
                  </p>
                </div>

                <div className="flex flex-wrap lg:justify-end gap-3">
                  {project.links.map((lnk) => (
                    <a
                      key={lnk.url}
                      href={lnk.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ${
                        lnk.primary
                          ? 'bg-[#1d4ed8] hover:bg-[#1e40af] text-white shadow-[0_8px_28px_rgba(29,78,216,0.4)] hover:-translate-y-0.5'
                          : 'bg-white/[0.07] hover:bg-white/[0.14] border border-white/15 text-[#f3efe6]'
                      }`}
                    >
                      {lnk.type === 'live' ? (
                        <Globe className="w-3.5 h-3.5" />
                      ) : (
                        <Github className="w-3.5 h-3.5" />
                      )}
                      {lnk.label}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
