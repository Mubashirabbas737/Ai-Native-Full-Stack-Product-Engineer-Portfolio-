'use client';
import { Linkedin, Github, Mail } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: 'home' },
  { label: 'About', href: 'about' },
  { label: 'Products', href: 'products' },
  { label: 'Experience', href: 'experience' },
  { label: 'Contact', href: 'contact' },
];

export function Footer() {
  const scrollTo = (id: string) => {
    if (typeof window !== 'undefined') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/5 overflow-hidden">
      {/* Grid bg overlay */}
      <div className="absolute inset-0 grid-bg opacity-50 pointer-events-none" />

      {/* Cyan glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00E5FF] to-[#0099BB] flex items-center justify-center font-bold text-black text-sm">
                MA
              </div>
              <div>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  MUBASHIR ABBAS
                </p>
                <p className="text-cyan-400/60 text-xs">AI-Native Product Engineer</p>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed">
              AI-Native Full-Stack Product Engineer
              <br />
              Founder &amp; CEO — Logicive
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">Navigation</p>
            <div className="flex flex-col gap-2.5">
              {navLinks.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className="text-white/55 text-sm hover:text-[#00E5FF] transition-colors text-left"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">Connect</p>
            <div className="flex flex-col gap-3">
              <a
                href="https://linkedin.com/in/mubashir-abbas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/55 hover:text-[#00E5FF] transition-colors group"
              >
                <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a
                href="https://github.com/mubashirabbas"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/55 hover:text-[#00E5FF] transition-colors group"
              >
                <Github size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm">GitHub</span>
              </a>
              <a
                href="mailto:contact@mubashirabbas.dev"
                className="flex items-center gap-3 text-white/55 hover:text-[#00E5FF] transition-colors group"
              >
                <Mail size={16} className="group-hover:scale-110 transition-transform" />
                <span className="text-sm">Email</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {/* Animated dot */}
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse-cyan" />
            <p className="text-white/35 text-sm">
              © 2026 Mubashir Abbas. All Rights Reserved.
            </p>
          </div>
          <p className="text-white/25 text-xs">
            Built with Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
