import Image from 'next/image';

interface MobileDeviceMockupProps {
  src: string;
  alt: string;
  className?: string;
}

export function MobileDeviceMockup({ src, alt, className = '' }: MobileDeviceMockupProps) {
  // Encode spaces in src path for Next.js Image
  const encodedSrc = src.replace(/ /g, '%20');

  return (
    <div className={`relative mx-auto ${className}`} style={{ width: '170px', height: '340px' }}>
      {/* Phone outer shell */}
      <div
        className="absolute inset-0 rounded-[2.4rem] shadow-2xl shadow-black/70"
        style={{
          background: 'linear-gradient(145deg, #1a2a4a 0%, #0d1b2e 100%)',
          border: '3px solid #1e3050',
        }}
      >
        {/* Screen bezel */}
        <div className="absolute inset-[3px] rounded-[2.1rem] overflow-hidden bg-black">
          {/* Status bar notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-b-2xl z-10 flex items-center justify-center">
            <div className="w-8 h-1.5 rounded-full bg-[#0d1b2e]" />
          </div>
          {/* Screen content */}
          <div className="absolute inset-0 rounded-[2rem] overflow-hidden">
            {src ? (
              <Image
                src={encodedSrc}
                alt={alt}
                fill
                className="object-cover object-top"
                sizes="170px"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-b from-[#001A3D] to-black flex items-center justify-center">
                <span className="text-cyan-400/40 text-xs text-center px-3">Screen Preview</span>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Volume buttons left */}
      <div className="absolute left-[-4px] top-20 w-1 h-8 bg-[#1a2a4a] rounded-l-sm" />
      <div className="absolute left-[-4px] top-32 w-1 h-8 bg-[#1a2a4a] rounded-l-sm" />
      {/* Power button right */}
      <div className="absolute right-[-4px] top-24 w-1 h-10 bg-[#1a2a4a] rounded-r-sm" />
      {/* Bottom home indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-14 h-1 bg-white/20 rounded-full" />
    </div>
  );
}
