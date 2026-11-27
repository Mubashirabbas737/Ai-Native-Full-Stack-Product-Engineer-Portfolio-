'use client';
import { useRef, useState } from 'react';
import { MobileDeviceMockup } from './MobileDeviceMockup';
import { BrowserMockup } from './BrowserMockup';
import type { Project } from '@/data/projects';

const statusConfig: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  'LIVE IN PRODUCTION': {
    bg: 'bg-emerald-500/15',
    text: 'text-emerald-300',
    border: 'border-emerald-500/35',
    dot: 'bg-emerald-400',
  },
  'IN DEVELOPMENT': {
    bg: 'bg-blue-500/15',
    text: 'text-blue-300',
    border: 'border-blue-500/35',
    dot: 'bg-blue-400',
  },
  BETA: {
    bg: 'bg-yellow-500/15',
    text: 'text-yellow-300',
    border: 'border-yellow-500/35',
    dot: 'bg-yellow-400',
  },
  COMPLETED: {
    bg: 'bg-purple-500/15',
    text: 'text-purple-300',
    border: 'border-purple-500/35',
    dot: 'bg-purple-400',
  },
};

interface ProductCard3DProps {
  project: Project;
  index: number;
  featured?: boolean;
}

export function ProductCard3D({ project, index, featured = false }: ProductCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 7, y: x * 7 });
  };

  const status = statusConfig[project.status] ?? statusConfig['IN DEVELOPMENT'];

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
      onMouseEnter={() => setHovered(true)}
      style={{
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${hovered ? 'translateY(-4px)' : ''}`,
        transition: 'transform 0.18s ease-out, box-shadow 0.3s ease',
        boxShadow: hovered
          ? '0 30px 70px rgba(0,229,255,0.15), 0 0 0 1px rgba(0,229,255,0.3)'
          : '0 8px 32px rgba(0,0,0,0.4)',
      }}
      className={`relative rounded-3xl backdrop-blur-md bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-cyan-500/20 p-6 cursor-default overflow-hidden ${featured ? 'md:col-span-2' : ''}`}
    >
      {/* Top glow on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0 }}
      />

      {/* Card header */}
      <div className="flex items-start justify-between mb-5 gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-cyan-400/50 text-xs font-mono font-bold">#{project.number}</span>
            <span className="text-white/20 text-xs">•</span>
            <span className="text-white/35 text-xs">Logicive {project.gen}</span>
          </div>
          <h3
            className="text-white font-bold text-xl leading-tight mb-1"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {project.name}
          </h3>
          <p className="text-white/40 text-sm">{project.category}</p>
        </div>
        {/* Status badge */}
        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold flex-shrink-0 ${status.bg} ${status.text} ${status.border}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot} ${project.status === 'LIVE IN PRODUCTION' ? 'animate-pulse' : ''}`} />
          {project.status}
        </div>
      </div>

      {/* Mockup preview */}
      <div
        className={`mb-5 flex justify-center transition-transform duration-300 ${hovered ? 'scale-[1.02]' : ''} ${featured ? 'md:flex-row gap-6' : ''}`}
      >
        {project.mockupType === 'mobile' ? (
          featured ? (
            <>
              <MobileDeviceMockup src={project.primaryImage} alt={`${project.name} screenshot`} />
              {project.images[1] && (
                <MobileDeviceMockup
                  src={project.images[1]}
                  alt={`${project.name} screenshot 2`}
                  className="hidden md:block opacity-70 scale-95"
                />
              )}
            </>
          ) : (
            <MobileDeviceMockup src={project.primaryImage} alt={`${project.name} screenshot`} />
          )
        ) : (
          <BrowserMockup
            src={project.primaryImage}
            alt={`${project.name} dashboard`}
            className="w-full"
            urlText={project.id === 'apna-radar' ? 'apna-radar.vercel.app' : 'apna-restaurants.vercel.app'}
          />
        )}
      </div>

      {/* Description */}
      <p className="text-white/55 text-sm leading-relaxed mb-4">{project.description}</p>

      {/* Features */}
      <div className="mb-5">
        <p className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-2.5">Key Features</p>
        <ul className="space-y-1.5">
          {project.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2 text-white/55 text-sm">
              <span className="text-[#00E5FF] text-xs mt-0.5 flex-shrink-0">▸</span>
              {f}
            </li>
          ))}
          {project.features.length > 4 && (
            <li className="text-cyan-400/40 text-xs pl-5 italic">
              +{project.features.length - 4} more features
            </li>
          )}
        </ul>
      </div>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {project.technologies.slice(0, featured ? 10 : 5).map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-lg bg-cyan-500/8 border border-cyan-500/18 text-cyan-300/65 text-xs transition-all duration-200 hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-cyan-500/15"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > (featured ? 10 : 5) && (
          <span className="px-2.5 py-1 rounded-lg bg-white/5 text-white/30 text-xs">
            +{project.technologies.length - (featured ? 10 : 5)}
          </span>
        )}
      </div>

      {/* Target markets for Bankey Jobs */}
      {project.targetMarkets && project.targetMarkets.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/8">
          <p className="text-white/30 text-xs uppercase tracking-widest font-semibold mb-2">Target Markets</p>
          <div className="flex flex-wrap gap-1.5">
            {project.targetMarkets.map((m) => (
              <span key={m} className="px-2 py-0.5 rounded bg-white/5 text-white/45 text-xs">
                {m}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
