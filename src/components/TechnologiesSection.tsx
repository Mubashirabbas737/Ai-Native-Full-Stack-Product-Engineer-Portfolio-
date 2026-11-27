'use client';
import { TechnologyMarquee } from './TechnologyMarquee';

export function TechnologiesSection() {
  return (
    <section id="technologies" className="section-padding max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-14">
        <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Tech Stack</p>
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-5"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Technologies I Work With
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto">
          Modern development technologies and tools used across my product engineering workflow.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
        </div>
      </div>

      {/* Row labels */}
      <div className="flex justify-between items-center mb-5 px-2">
        <span className="text-white/25 text-xs uppercase tracking-widest font-semibold">Frontend · Mobile · Languages</span>
        <span className="text-white/25 text-xs">→</span>
      </div>
      <TechnologyMarquee />
      <div className="flex justify-between items-center mt-8 mb-5 px-2">
        <span className="text-white/25 text-xs">←</span>
        <span className="text-white/25 text-xs uppercase tracking-widest font-semibold">Backend · Database · Cloud · DevOps</span>
      </div>
    </section>
  );
}
