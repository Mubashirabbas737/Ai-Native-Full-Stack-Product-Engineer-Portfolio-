'use client';
import { experience } from '@/data/experience';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Career</p>
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-5"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          Professional Experience
        </h2>
        <div className="flex items-center justify-center gap-4 mt-6">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/60 via-cyan-500/20 to-transparent" />

        <div className="space-y-10">
          {experience.map((exp, i) => (
            <div key={exp.id} className="relative pl-16 sm:pl-20">
              {/* Timeline dot */}
              <div
                className={`absolute left-4 sm:left-6 top-6 w-4 h-4 rounded-full border-2 flex items-center justify-center -translate-x-1/2 ${
                  exp.type === 'primary'
                    ? 'border-[#00E5FF] bg-[#00E5FF]/20 shadow-lg shadow-cyan-500/40'
                    : 'border-white/30 bg-white/10'
                }`}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    exp.type === 'primary' ? 'bg-[#00E5FF]' : 'bg-white/50'
                  }`}
                />
              </div>

              {/* Card */}
              <div
                className={`glass-card glass-card-hover rounded-2xl p-6 ${
                  exp.type === 'primary' ? 'border-cyan-500/25' : 'border-white/8 opacity-80'
                }`}
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3
                      className="text-white font-bold text-xl mb-1"
                      style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      {exp.role}
                    </h3>
                    <p className="text-cyan-400/80 font-semibold text-base">{exp.company}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border ${
                        exp.type === 'primary'
                          ? 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30'
                          : 'bg-white/5 text-white/50 border-white/15'
                      }`}
                    >
                      {exp.period}
                    </span>
                    <p className="text-white/40 text-xs mt-1.5">📍 {exp.location}</p>
                  </div>
                </div>

                <p className="text-white/55 text-sm leading-relaxed mb-5">{exp.description}</p>

                {/* Highlight badge (primary only) */}
                {'highlight' in exp && exp.highlight && (
                  <div className="flex items-center gap-2 mb-5 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 w-fit">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-300 text-xs font-semibold">{exp.highlight}</span>
                  </div>
                )}

                {/* Responsibilities */}
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-5">
                  {exp.responsibilities.map((r) => (
                    <div key={r} className="flex items-start gap-2 text-white/50 text-sm">
                      <span className="text-cyan-400/60 mt-0.5 flex-shrink-0 text-xs">▸</span>
                      {r}
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/8">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-cyan-500/8 border border-cyan-500/18 text-cyan-300/60 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
