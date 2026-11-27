'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Linkedin, Github, Mail, Download, ArrowRight, ExternalLink } from 'lucide-react';
import { profile } from '@/data/profile';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 max-w-7xl mx-auto"
    >
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* ── Left column ── */}
        <div className="order-2 lg:order-1 animate-[fadeInLeft_0.8s_ease_forwards]">
          {/* Status pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse-cyan" />
            <span className="text-cyan-300 text-sm font-medium">Founder & CEO at Logicive</span>
          </div>

          {/* Heading */}
          <h1 className="font-bold leading-tight mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            <span className="block text-white/50 text-xl sm:text-2xl mb-2 font-normal">Hi, I&apos;m</span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl bg-gradient-to-r from-white via-white to-blue-100 bg-clip-text text-transparent">
              MUBASHIR
            </span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl bg-gradient-to-r from-[#00E5FF] to-[#67EEFF] bg-clip-text text-transparent">
              ABBAS
            </span>
          </h1>

          <p
            className="text-[#00E5FF]/80 text-lg sm:text-xl font-semibold mb-5"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            AI-Native Full-Stack Product Engineer
          </p>

          <p className="text-white/55 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
            I build complete digital products from idea to production — web applications, mobile apps and
            SaaS platforms. I combine modern full-stack technologies with AI-native coding workflows to
            build, improve, debug and deploy real-world software products.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() => scrollTo('products')}
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00E5FF] to-[#00CCEB] text-black font-semibold text-sm hover:shadow-xl hover:shadow-cyan-500/40 transition-all duration-200 hover:scale-105"
            >
              Explore My Products
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="px-6 py-3.5 rounded-xl border border-cyan-500/40 text-cyan-300 font-semibold text-sm hover:bg-cyan-500/10 hover:border-cyan-400 transition-all duration-200"
            >
              Contact Me
            </button>
            <a
              href={profile.resume}
              download
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-white/60 font-medium text-sm hover:border-white/35 hover:text-white transition-all duration-200"
            >
              <Download size={14} /> Resume
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            <span className="text-white/35 text-sm">Connect:</span>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00E5FF] hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all"
            >
              <Linkedin size={17} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00E5FF] hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all"
            >
              <Github size={17} />
            </a>
            <a
              href={profile.email}
              aria-label="Email"
              className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00E5FF] hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        {/* ── Right column — Portrait ── */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="relative">
            {/* Ambient glow */}
            <div className="absolute inset-0 -z-10 blur-3xl bg-[#00E5FF]/15 rounded-full scale-110 animate-pulse" />

            {/* Portrait card */}
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 lg:w-[22rem] lg:h-[26rem] rounded-3xl overflow-hidden border border-cyan-500/30 shadow-2xl shadow-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-[#001A3D]">
              {!imgError ? (
                <Image
                  src="/images/mubashir-abbas.jpg"
                  alt="Mubashir Abbas — AI-Native Full-Stack Product Engineer, Founder & CEO of Logicive"
                  fill
                  className="object-cover object-center"
                  priority
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#001A3D] to-[#000D1F]">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-700 flex items-center justify-center text-black font-bold text-3xl mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    MA
                  </div>
                  <p className="text-white/60 text-sm">Mubashir Abbas</p>
                </div>
              )}
              {/* Bottom overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#001A3D]/50 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating badge — top left */}
            <div
              className="absolute -left-8 top-10 glass-card px-3 py-2.5 rounded-xl backdrop-blur-md bg-[#001A3D]/90 border border-cyan-500/30 shadow-xl animate-float"
              style={{ zIndex: 10 }}
            >
              <p className="text-white text-xs font-semibold">Founder & CEO</p>
              <p className="text-[#00E5FF] text-xs font-medium">Logicive</p>
            </div>

            {/* Floating badge — right */}
            <div
              className="absolute -right-8 top-1/2 -translate-y-1/2 glass-card px-3 py-2.5 rounded-xl backdrop-blur-md bg-[#001A3D]/90 border border-cyan-500/30 shadow-xl animate-float-slow"
              style={{ zIndex: 10 }}
            >
              <p className="text-white text-xs font-semibold">Full-Stack</p>
              <p className="text-[#00E5FF] text-xs font-medium">Product Engineering</p>
            </div>

            {/* Floating badge — bottom */}
            <div
              className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 glass-card px-4 py-2 rounded-xl backdrop-blur-md bg-[#001A3D]/90 border border-cyan-500/30 shadow-xl animate-float whitespace-nowrap"
              style={{ zIndex: 10 }}
            >
              <p className="text-[#00E5FF] text-xs font-semibold">AI-Native Development</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-24 sm:mt-28">
        {profile.stats.map((stat) => (
          <div
            key={stat.label}
            className="glass-card glass-card-hover rounded-2xl p-5 text-center"
          >
            <p
              className="text-4xl font-bold text-[#00E5FF] mb-1"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {stat.value}
            </p>
            <p className="text-white/55 text-sm leading-tight">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
