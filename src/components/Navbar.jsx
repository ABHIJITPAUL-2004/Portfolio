import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Experience', href: '#experience' },
    { label: 'Certs', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleClick = (e, href) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0b0d12]/80 backdrop-blur-xl border-b border-white/10 text-[#f3efe6]'
          : 'bg-transparent text-[#0b0d12]'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Monogram */}
        <a
          href="#top"
          onClick={(e) => handleClick(e, '#top')}
          className="font-display font-extrabold text-xl tracking-tight flex items-center gap-1"
        >
          <span>{PROFILE.monogram}</span>
          <span
            className={`hidden sm:inline font-mono text-[10px] font-normal uppercase tracking-[0.22em] ml-2 transition-opacity ${
              scrolled ? 'text-[#f3efe6]/50' : 'text-[#0b0d12]/50'
            }`}
          >
            {PROFILE.displayWord}
          </span>
        </a>

        {/* Hick's Law: clean minimal links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.18em]">
          {links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={`transition-colors duration-200 ${
                  scrolled
                    ? 'text-[#f3efe6]/70 hover:text-white'
                    : 'text-[#0b0d12]/70 hover:text-[#1d4ed8]'
                }`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Von Restorff: single cobalt-blue primary CTA */}
        <a
          href="#contact"
          onClick={(e) => handleClick(e, '#contact')}
          className="inline-flex items-center gap-2 rounded-full bg-[#1d4ed8] hover:bg-[#1e40af] text-white px-4 sm:px-5 py-2 sm:py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 shadow-[0_6px_24px_rgba(29,78,216,0.35)] hover:shadow-[0_10px_30px_rgba(29,78,216,0.5)] hover:-translate-y-0.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          Let&apos;s Talk
        </a>
      </nav>
    </header>
  );
}
