import { ArrowUpRight, BadgeCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative bg-[#0f131b] text-[#f3efe6] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10">
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3b82f6] mb-3">
              04 — Certifications
            </p>
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-[-0.04em] leading-[0.95]">
              Verified Credentials.
            </h2>
          </div>
          <p className="text-sm text-[#f3efe6]/60 max-w-sm leading-relaxed">
            Industry-recognized specializations spanning cloud infrastructure,
            deep learning, machine learning, databases, and operating systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0b0d12] hover:border-[#3b82f6]/45 transition-all duration-300 flex flex-col"
            >
              {/* Custom 3D visual card header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#12161f]">
                <img
                  src={cert.image}
                  alt={cert.title}
                  onError={(e) => {
                    if (cert.fallbackImage) {
                      e.currentTarget.src = cert.fallbackImage;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0d12] via-transparent to-transparent" />
                <span className="absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 rounded-full bg-[#0b0d12]/75 backdrop-blur-md border border-white/15 text-[#f3efe6]/85">
                  {cert.badgeLabel}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f3efe6]/45 mb-2">
                    {cert.issuer} · {cert.date}
                  </p>
                  <h3 className="font-display font-bold text-lg sm:text-xl tracking-tight text-white leading-snug">
                    {cert.title}
                  </h3>
                </div>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between gap-2 w-full rounded-xl bg-white/[0.06] hover:bg-[#1d4ed8] border border-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f3efe6] hover:text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BadgeCheck className="w-4 h-4 text-[#3b82f6] group-hover:text-white transition-colors" />
                      Verify Credential
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 w-full rounded-xl bg-white/[0.03] border border-dashed border-white/15 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#f3efe6]/50">
                    <BadgeCheck className="w-4 h-4 text-[#3b82f6]/70" />
                    AWS Certified · Jul 2026
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
