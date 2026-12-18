import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { HERO_MEDIA, PROFILE, TELEMETRY_STATS } from '../data/portfolio';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [sentNote, setSentNote] = useState(false);

  const buildPayload = () => {
    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`;
    const bodyLines = [
      `Hi Abhijit,`,
      '',
      message.trim() || 'I would love to connect regarding an opportunity / collaboration.',
      '',
      '---',
      `From: ${name.trim() || 'Not provided'}`,
      `Reply Email: ${email.trim() || 'Not provided'}`,
    ];
    return {
      su: finalSubject,
      body: bodyLines.join('\n'),
    };
  };

  /**
   * Zero-backend Gmail Compose redirect:
   * Opens the visitor's own Gmail with To, Subject, and Body pre-filled so they can click Send!
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const { su, body } = buildPayload();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSentNote(true);
    window.setTimeout(() => setSentNote(false), 6000);
  };

  const handleMailtoFallback = () => {
    const { su, body } = buildPayload();
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      su
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#090b10] text-[#f3efe6] overflow-hidden border-t border-white/10"
    >
      {/* Peak-End Scroll Finale Band */}
      <div className="relative py-20 sm:py-28 border-b border-white/10 overflow-hidden">
        <img
          src={HERO_MEDIA.finale}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090b10] via-[#090b10]/65 to-[#090b10]/70" />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#93c5fd] mb-6 text-center">
            05 — Telemetry Snapshot
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 text-center">
            {TELEMETRY_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white">
                  {stat.value}
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55 mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form -> Redirects cleanly to Visitor's Gmail */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#3b82f6] mb-4">
              06 — Get in Touch
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl tracking-[-0.04em] leading-[0.95] mb-6">
              Let&apos;s Build
              <br />
              Something.
            </h2>
            <p className="text-sm sm:text-base text-[#f3efe6]/65 leading-relaxed mb-8">
              Open to internships, research collaborations, and ambitious
              engineering projects across AI/ML, computer vision, Spring Boot
              systems, and full-stack web.
            </p>

            {/* Quick Copy Email + Social Links */}
            <div className="space-y-3 mb-8">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] hover:border-[#3b82f6]/50 px-4 py-3.5 text-left transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-[#3b82f6]" />
                  <span>{PROFILE.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f3efe6]/60">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </span>
              </button>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="w-full flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] hover:border-[#3b82f6]/50 px-4 py-3.5 text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-[#3b82f6]" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em]"
              >
                LeetCode
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {PROFILE.languages.map((lang) => (
                <span
                  key={lang}
                  className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[#f3efe6]/55"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#12161f]/90 p-7 sm:p-10 shadow-[0_30px_80px_rgba(0,0,0,0.45)] space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full rounded-xl bg-[#0b0d12] border border-white/10 focus:border-[#3b82f6] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#f3efe6]/25 transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-2"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#0b0d12] border border-white/10 focus:border-[#3b82f6] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#f3efe6]/25 transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-2"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Internship / Collaboration / Project Inquiry"
                className="w-full rounded-xl bg-[#0b0d12] border border-white/10 focus:border-[#3b82f6] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#f3efe6]/25 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#f3efe6]/55 mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or idea..."
                className="w-full rounded-xl bg-[#0b0d12] border border-white/10 focus:border-[#3b82f6] focus:outline-none px-4 py-3 text-sm text-white placeholder:text-[#f3efe6]/25 transition-colors resize-none"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1d4ed8] hover:bg-[#1e40af] text-white px-7 py-3.5 font-mono text-xs uppercase tracking-[0.16em] transition-all duration-200 shadow-[0_10px_30px_rgba(29,78,216,0.4)] hover:-translate-y-0.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Submit via Gmail
              </button>

              <button
                type="button"
                onClick={handleMailtoFallback}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-[#f3efe6]/80 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Open Default Mail App
              </button>
            </div>

            <p className="font-mono text-[10px] text-[#f3efe6]/45 leading-relaxed">
              Submitting opens a pre-filled Gmail draft addressed to{' '}
              <span className="text-[#93c5fd]">{PROFILE.email}</span> so you
              can send directly from your own account — no backend required.
            </p>

            {sentNote && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-mono text-xs text-emerald-300">
                Gmail compose opened in a new tab with your message pre-filled.
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 py-7 px-5 sm:px-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f3efe6]/40">
          <span>
            © 2026 {PROFILE.firstName} {PROFILE.lastName} · {PROFILE.location}
          </span>
          <span>
            {PROFILE.university} · CodeChef {PROFILE.codechefHandle}
          </span>
        </div>
      </footer>
    </section>
  );
}
