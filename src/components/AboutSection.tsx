'use client';

export function AboutSection() {
  const cards = [
    {
      icon: '⚡',
      title: 'Full-Stack Engineering',
      description:
        'Frontend, backend, APIs, database design, software debugging and integrations. I build complete digital products — not just isolated frontend or backend layers.',
      items: ['React & Next.js', 'Flutter & Dart', 'Node.js & FastAPI', 'PostgreSQL & MongoDB', 'REST API Design'],
    },
    {
      icon: '🤖',
      title: 'AI-Native Development',
      description:
        'Modern AI models, coding agents, AI-assisted implementation, code review and development automation — integrated throughout the full product lifecycle.',
      items: ['Claude Code & Codex CLI', 'Multi-model workflows', 'AI code review', 'Prompt engineering', 'AI-assisted debugging'],
    },
    {
      icon: '🚀',
      title: 'Product Ownership',
      description:
        'Product planning, feature development, application improvements, testing and deployment. I own the product end-to-end — from requirements to production.',
      items: ['Product architecture', 'Feature planning', 'Cloud deployment', 'Testing & QA', 'Production maintenance'],
    },
  ];

  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-14 items-start">
        {/* Left — text */}
        <div>
          <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-4">About Me</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Building Products.{' '}
            <span className="bg-gradient-to-r from-[#00E5FF] to-[#67EEFF] bg-clip-text text-transparent">
              Solving Problems.
            </span>{' '}
            Shipping Software.
          </h2>
          <div className="space-y-5 text-white/60 leading-relaxed text-base">
            <p>
              I&apos;m Mubashir Abbas, Founder & CEO of Logicive and an AI-Native Full-Stack Product
              Engineer. My work focuses on building practical software products using modern development
              technologies and AI-powered coding workflows.
            </p>
            <p>
              I work across the complete product development lifecycle — understanding requirements,
              planning software architecture, implementing interfaces, developing backend functionality,
              integrating APIs and databases, debugging, testing and deploying applications.
            </p>
            <p>
              My goal is to transform business ideas into functional, useful and scalable digital products.
            </p>
          </div>

          {/* Quick facts */}
          <div className="mt-8 grid grid-cols-2 gap-3">
            {[
              ['🏢', 'Founder & CEO', 'Logicive'],
              ['📍', 'Based in', 'Pakistan'],
              ['📱', 'Speciality', 'Mobile + Web SaaS'],
              ['🤖', 'Workflow', 'AI-Native Engineering'],
            ].map(([icon, label, value]) => (
              <div
                key={label}
                className="flex items-start gap-3 glass-card rounded-xl p-3"
              >
                <span className="text-lg">{icon}</span>
                <div>
                  <p className="text-white/40 text-xs">{label}</p>
                  <p className="text-white/80 text-sm font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — cards */}
        <div className="space-y-5">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className="glass-card glass-card-hover rounded-2xl p-6"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-xl flex-shrink-0">
                  {card.icon}
                </div>
                <div>
                  <h3
                    className="text-white font-bold text-lg"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-white/50 text-sm mt-1 leading-relaxed">{card.description}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 ml-15">
                {card.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-cyan-500/8 border border-cyan-500/18 text-cyan-300/60 text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
