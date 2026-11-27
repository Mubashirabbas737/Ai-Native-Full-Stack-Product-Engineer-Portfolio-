'use client';
import { projects } from '@/data/projects';
import { ProductCard3D } from './ProductCard3D';

export function ProductPortfolio() {
  const mobileProjects = projects.filter((p) => p.mockupType === 'mobile');
  const webProjects = projects.filter((p) => p.mockupType === 'browser');

  return (
    <section id="products" className="section-padding max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-14">
        <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Product Portfolio</p>
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-5"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Products I&apos;ve Built
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto leading-relaxed">
          Real product development work across mobile applications and web-based SaaS platforms.
        </p>
        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
        </div>
      </div>

      {/* Mobile apps label */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-white/8" />
        <span className="text-white/35 text-xs uppercase tracking-widest font-semibold px-3">
          📱 Mobile Applications
        </span>
        <div className="h-px flex-1 bg-white/8" />
      </div>

      {/* Mobile products grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {mobileProjects.map((project, i) => (
          <ProductCard3D key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Web SaaS label */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-white/8" />
        <span className="text-white/35 text-xs uppercase tracking-widest font-semibold px-3">
          🖥️ Web SaaS Platforms
        </span>
        <div className="h-px flex-1 bg-white/8" />
      </div>

      {/* Web products grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {webProjects.map((project, i) => (
          <ProductCard3D key={project.id} project={project} index={mobileProjects.length + i} />
        ))}
      </div>
    </section>
  );
}
