import Image from 'next/image';

interface BrowserMockupProps {
  src: string;
  alt: string;
  className?: string;
  urlText?: string;
}

export function BrowserMockup({ src, alt, className = '', urlText }: BrowserMockupProps) {
  const encodedSrc = src.replace(/ /g, '%20');

  return (
    <div
      className={`relative rounded-xl overflow-hidden border border-white/10 shadow-2xl shadow-black/60 ${className}`}
    >
      {/* Browser chrome */}
      <div className="bg-[#0d1b2e] border-b border-white/10 px-3 py-2.5 flex items-center gap-2.5">
        {/* Traffic lights */}
        <div className="flex gap-1.5 flex-shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        </div>
        {/* URL bar */}
        <div className="flex-1 bg-black/50 rounded-md px-3 py-1 text-white/25 text-xs font-mono truncate">
          {urlText || 'logicive.app'}
        </div>
        {/* Reload icon placeholder */}
        <div className="w-4 h-4 rounded-sm border border-white/10 flex-shrink-0" />
      </div>
      {/* Screen */}
      <div className="relative bg-[#001A3D]" style={{ height: '220px' }}>
        {src ? (
          <Image
            src={encodedSrc}
            alt={alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 90vw, 500px"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-3 px-6">
            {/* Placeholder dashboard UI */}
            <div className="w-full space-y-2">
              <div className="flex gap-2">
                <div className="h-14 flex-1 rounded-lg bg-white/5 border border-cyan-500/15 flex items-center justify-center">
                  <span className="text-cyan-400/40 text-xs">Revenue</span>
                </div>
                <div className="h-14 flex-1 rounded-lg bg-white/5 border border-cyan-500/15 flex items-center justify-center">
                  <span className="text-cyan-400/40 text-xs">Expenses</span>
                </div>
                <div className="h-14 flex-1 rounded-lg bg-white/5 border border-cyan-500/15 flex items-center justify-center">
                  <span className="text-cyan-400/40 text-xs">Profit</span>
                </div>
              </div>
              <div className="h-24 w-full rounded-lg bg-white/5 border border-cyan-500/15 flex items-center justify-center">
                <span className="text-cyan-400/30 text-xs">Analytics Dashboard</span>
              </div>
              <div className="flex gap-2">
                <div className="h-8 flex-1 rounded bg-white/5 border border-white/10" />
                <div className="h-8 flex-1 rounded bg-white/5 border border-white/10" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
