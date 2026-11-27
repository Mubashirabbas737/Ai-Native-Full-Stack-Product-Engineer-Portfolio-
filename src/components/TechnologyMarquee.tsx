'use client';
import { techLine1, techLine2 } from '@/data/technologies';

function TechPill({ name }: { name: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2.5 mx-2 rounded-xl bg-white/5 border border-cyan-500/18 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all duration-300 cursor-default group flex-shrink-0">
      <span className="text-white/70 text-sm font-medium group-hover:text-white transition-colors whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export function TechnologyMarquee() {
  // Triple-duplicate for seamless infinite scroll
  const line1 = [...techLine1, ...techLine1, ...techLine1];
  const line2 = [...techLine2, ...techLine2, ...techLine2];

  return (
    <div className="relative overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-black to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-black to-transparent pointer-events-none" />

      {/* Row 1 → */}
      <div className="flex overflow-hidden mb-4">
        <div
          className="flex"
          style={{
            animation: 'marquee-ltr 35s linear infinite',
          }}
        >
          {line1.map((tech, i) => (
            <TechPill key={`r1-${i}`} name={tech.name} />
          ))}
        </div>
      </div>

      {/* Row 2 ← */}
      <div className="flex overflow-hidden">
        <div
          className="flex"
          style={{
            animation: 'marquee-rtl 35s linear infinite',
          }}
        >
          {line2.map((tech, i) => (
            <TechPill key={`r2-${i}`} name={tech.name} />
          ))}
        </div>
      </div>
    </div>
  );
}
