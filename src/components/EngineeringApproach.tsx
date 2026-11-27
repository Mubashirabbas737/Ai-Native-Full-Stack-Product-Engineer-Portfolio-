'use client';

const approachCards = [
  {
    number: '01',
    icon: '🔍',
    title: 'Product Understanding',
    description:
      'Understand requirements, objectives, users and business problems before writing a single line of code.',
    color: 'from-blue-500/15 to-blue-900/5 border-blue-500/25',
    textColor: 'text-blue-300',
  },
  {
    number: '02',
    icon: '🏛️',
    title: 'Planning & Architecture',
    description:
      'Choose suitable technologies, design application architecture and organize development tasks into clear milestones.',
    color: 'from-indigo-500/15 to-indigo-900/5 border-indigo-500/25',
    textColor: 'text-indigo-300',
  },
  {
    number: '03',
    icon: '⚙️',
    title: 'Frontend & Backend',
    description:
      'Build responsive interfaces, backend functionality, REST APIs and database integrations that work together seamlessly.',
    color: 'from-cyan-500/15 to-cyan-900/5 border-cyan-500/25',
    textColor: 'text-cyan-300',
  },
  {
    number: '04',
    icon: '🤖',
    title: 'AI-Assisted Engineering',
    description:
      'Use suitable coding agents and AI models for implementation, debugging, refactoring and development acceleration.',
    color: 'from-purple-500/15 to-purple-900/5 border-purple-500/25',
    textColor: 'text-purple-300',
  },
  {
    number: '05',
    icon: '🧪',
    title: 'Testing & Quality',
    description:
      'Validate workflows, review code, debug errors and improve reliability. AI code is always reviewed and tested before integration.',
    color: 'from-emerald-500/15 to-emerald-900/5 border-emerald-500/25',
    textColor: 'text-emerald-300',
  },
  {
    number: '06',
    icon: '🚀',
    title: 'Production Deployment',
    description:
      'Deploy applications to cloud environments, configure infrastructure and maintain software after release.',
    color: 'from-orange-500/15 to-orange-900/5 border-orange-500/25',
    textColor: 'text-orange-300',
  },
];

export function EngineeringApproach() {
  return (
    <section id="approach" className="section-padding max-w-7xl mx-auto">
      <div className="text-center mb-14">
        <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Methodology</p>
        <h2
          className="text-4xl sm:text-5xl font-bold text-white mb-5"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          From Idea to Production
        </h2>
        <p className="text-white/50 text-lg max-w-2xl mx-auto">
          A complete engineering approach — from understanding the problem to deploying the solution.
        </p>
        <div className="flex items-center justify-center gap-4 mt-8">
          <div className="h-px flex-1 max-w-24 bg-gradient-to-r from-transparent to-cyan-500/40" />
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <div className="h-px flex-1 max-w-24 bg-gradient-to-l from-transparent to-cyan-500/40" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {approachCards.map((card) => (
          <div
            key={card.number}
            className={`relative rounded-2xl p-6 border backdrop-blur-sm bg-gradient-to-br ${card.color} group hover:scale-[1.02] transition-transform duration-300 overflow-hidden`}
          >
            {/* Number watermark */}
            <div
              className="absolute -top-2 -right-2 text-7xl font-black opacity-5 leading-none select-none"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {card.number}
            </div>

            {/* Icon */}
            <div className="w-12 h-12 rounded-xl bg-black/30 border border-white/10 flex items-center justify-center text-2xl mb-4">
              {card.icon}
            </div>

            {/* Number pill */}
            <span className={`text-xs font-bold uppercase tracking-widest ${card.textColor} mb-2 block`}>
              Step {card.number}
            </span>

            <h3
              className="text-white font-bold text-lg mb-3 leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {card.title}
            </h3>
            <p className="text-white/55 text-sm leading-relaxed">{card.description}</p>
          </div>
        ))}
      </div>

      {/* Bottom callout */}
      <div className="mt-12 max-w-3xl mx-auto">
        <div className="glass-card rounded-2xl p-6 sm:p-8 text-center border-cyan-500/25">
          <p className="text-white/80 text-lg leading-relaxed" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            This end-to-end ownership is what separates{' '}
            <span className="text-[#00E5FF] font-semibold">product engineering</span> from individual
            specialist work. I handle the complete lifecycle — not just one layer of the stack.
          </p>
        </div>
      </div>
    </section>
  );
}
