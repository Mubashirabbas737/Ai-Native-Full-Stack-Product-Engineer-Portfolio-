'use client';
import { aiModels, aiTools } from '@/data/ai-models';

const providerColors: Record<string, string> = {
  Anthropic: 'from-orange-500/20 to-orange-800/10 border-orange-500/25',
  OpenAI: 'from-green-500/20 to-green-800/10 border-green-500/25',
  Google: 'from-blue-500/20 to-blue-800/10 border-blue-500/25',
  DeepSeek: 'from-cyan-500/20 to-cyan-800/10 border-cyan-500/25',
  'Zhipu AI': 'from-purple-500/20 to-purple-800/10 border-purple-500/25',
  'Moonshot AI': 'from-yellow-500/20 to-yellow-800/10 border-yellow-500/25',
  Alibaba: 'from-red-500/20 to-red-800/10 border-red-500/25',
  MiniMax: 'from-indigo-500/20 to-indigo-800/10 border-indigo-500/25',
};

const providerDot: Record<string, string> = {
  Anthropic: 'bg-orange-400',
  OpenAI: 'bg-green-400',
  Google: 'bg-blue-400',
  DeepSeek: 'bg-cyan-400',
  'Zhipu AI': 'bg-purple-400',
  'Moonshot AI': 'bg-yellow-400',
  Alibaba: 'bg-red-400',
  MiniMax: 'bg-indigo-400',
};

export function AIModelsSection() {
  const duplicated = [...aiModels, ...aiModels, ...aiModels];

  const workflowSteps = [
    { icon: '📋', label: 'Product Requirements' },
    { icon: '🤖', label: 'AI-Assisted Planning' },
    { icon: '⚙️', label: 'Code Generation' },
    { icon: '🏗️', label: 'Frontend & Backend' },
    { icon: '🐛', label: 'Debugging & Testing' },
    { icon: '👁️', label: 'Code Review' },
    { icon: '🚀', label: 'Deployment' },
    { icon: '🔄', label: 'Product Improvements' },
  ];

  return (
    <>
      {/* AI Models section */}
      <section id="ai-models" className="section-padding max-w-7xl mx-auto overflow-hidden">
        <div className="text-center mb-14">
          <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">AI Experience</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            AI Models &amp; Platforms
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Selecting and working with different AI models according to the requirements of each development task.
          </p>
        </div>

        {/* Scrolling AI model cards */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-black to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-black to-transparent pointer-events-none" />

          <div className="flex overflow-hidden">
            <div
              className="flex gap-4"
              style={{ animation: 'marquee-ltr 40s linear infinite' }}
            >
              {duplicated.map((model, i) => (
                <div
                  key={`m-${i}`}
                  className={`flex-shrink-0 w-52 rounded-2xl p-4 border backdrop-blur-sm bg-gradient-to-br ${
                    providerColors[model.provider] ?? 'from-white/10 to-white/5 border-white/15'
                  } hover:scale-105 transition-transform duration-300 cursor-default`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        providerDot[model.provider] ?? 'bg-white/50'
                      }`}
                    />
                    <span className="text-white/40 text-xs font-medium truncate">{model.provider}</span>
                  </div>
                  <p
                    className="text-white font-semibold text-base mb-1 leading-tight"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {model.name}
                  </p>
                  <span className="inline-block px-2 py-0.5 rounded bg-white/5 text-white/40 text-xs">
                    {model.category}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Tools grid */}
        <div className="mt-14">
          <p className="text-white/35 text-sm font-semibold uppercase tracking-widest text-center mb-8">
            AI Coding Tools &amp; Environments
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {aiTools.map((tool) => (
              <div
                key={tool.name}
                className="glass-card glass-card-hover rounded-xl p-4 text-center group"
              >
                <p className="text-white/80 text-sm font-semibold mb-1 group-hover:text-[#00E5FF] transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {tool.name}
                </p>
                <p className="text-white/35 text-xs leading-tight">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow section */}
      <section id="workflow" className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-cyan-400/60 text-sm font-semibold uppercase tracking-widest mb-3">Process</p>
          <h2
            className="text-4xl sm:text-5xl font-bold text-white mb-5"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            AI-Powered Development Workflow
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            I use AI as an engineering partner throughout the software development lifecycle — from product planning and
            code generation to debugging, testing and deployment.
          </p>
        </div>

        {/* Workflow steps */}
        <div className="relative">
          {/* Mobile: vertical */}
          <div className="flex flex-col gap-0 max-w-sm mx-auto sm:hidden">
            {workflowSteps.map((step, i) => (
              <div key={step.label} className="relative">
                <div className="glass-card glass-card-hover rounded-2xl p-4 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-xl flex-shrink-0">
                    {step.icon}
                  </div>
                  <span className="text-white/80 text-sm font-medium">{step.label}</span>
                </div>
                {i < workflowSteps.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-px h-5 bg-gradient-to-b from-cyan-500/40 to-cyan-500/10" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop: grid 4×2 */}
          <div className="hidden sm:grid grid-cols-4 gap-4">
            {workflowSteps.map((step, i) => (
              <div key={step.label} className="relative">
                <div className="glass-card glass-card-hover rounded-2xl p-5 text-center h-full">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 border border-cyan-500/25 flex items-center justify-center text-2xl mx-auto mb-3">
                    {step.icon}
                  </div>
                  <div className="w-6 h-6 rounded-full bg-[#001A3D] border border-cyan-500/40 flex items-center justify-center text-xs font-bold text-cyan-400 mx-auto mb-2">
                    {i + 1}
                  </div>
                  <p className="text-white/80 text-sm font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {step.label}
                  </p>
                </div>
                {/* Arrow connector */}
                {i < 3 && (
                  <div className="absolute top-1/2 -right-2 -translate-y-1/2 text-cyan-500/40 text-sm z-10">→</div>
                )}
                {i === 3 && (
                  <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-cyan-500/40 text-sm z-10">↓</div>
                )}
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-10 max-w-2xl mx-auto text-center">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-white/55 text-sm leading-relaxed italic">
                &quot;My development workflow combines AI coding agents with hands-on engineering.
                AI-generated implementations are reviewed, tested and refined before being integrated into applications.&quot;
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
