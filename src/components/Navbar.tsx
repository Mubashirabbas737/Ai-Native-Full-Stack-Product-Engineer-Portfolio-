'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Products', href: 'products' },
  { label: 'Experience', href: 'experience' },
  { label: 'Technologies', href: 'technologies' },
  { label: 'Contact', href: 'contact' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 }
    );
    navLinks.forEach(({ href }) => {
      const el = document.getElementById(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'pt-3 pb-2' : 'pt-5 pb-4'}`}>
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 transition-all duration-500 ${
          scrolled
            ? 'rounded-2xl backdrop-blur-xl bg-[#001A3D]/70 border border-cyan-500/20 shadow-xl shadow-black/50 mx-3 sm:mx-6'
            : ''
        }`}
      >
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <button onClick={() => scrollTo('home')} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#0099BB] flex items-center justify-center font-bold text-black text-sm shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-shadow">
              MA
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-white font-semibold text-sm leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                MUBASHIR ABBAS
              </p>
              <p className="text-cyan-400/60 text-xs">AI-Native Product Engineer</p>
            </div>
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeSection === href
                    ? 'text-cyan-400 bg-cyan-500/10'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-1.5 text-sm text-white/50 hover:text-cyan-400 transition-colors"
            >
              <Download size={13} /> Resume
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00CCEB] text-black font-semibold text-sm hover:shadow-lg hover:shadow-cyan-500/40 transition-all duration-200 hover:scale-105"
            >
              Let&apos;s Connect
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white/70 hover:text-cyan-400 transition-colors p-1"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isOpen && (
        <div className="lg:hidden mt-2 mx-3 rounded-2xl backdrop-blur-xl bg-[#001A3D]/95 border border-cyan-500/20 p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeSection === href
                    ? 'text-cyan-400 bg-cyan-500/10'
                    : 'text-white/70 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-4 py-3 text-white/50 hover:text-cyan-400 transition-colors text-sm"
            >
              <Download size={14} /> Download Resume
            </a>
            <button
              onClick={() => scrollTo('contact')}
              className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00CCEB] text-black font-semibold text-sm"
            >
              Let&apos;s Connect
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
