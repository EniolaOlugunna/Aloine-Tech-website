import React from 'react';

interface AloineLogoProps {
  className?: string; // Tailwind class, e.g., 'w-10 h-10'
  showText?: boolean;
}

export default function AloineLogo({
  className = 'w-10 h-10',
  showText = true,
}: AloineLogoProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`shrink-0 ${className}`}>
        {/* Abstract 'A' Logo Representation */}
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="glowingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#26A69A" />
                <stop offset="50%" stopColor="#209287" />
                <stop offset="100%" stopColor="#004D40" />
              </linearGradient>

              {/* High-precision mask to dynamically carve the inner parallel tracks */}
              <mask id="doubleLineMask">
                {/* Default black masks everything out */}
                <rect width="100" height="100" fill="black" />
                
                {/* White paths define the solid shapes of our lines */}
                <circle cx="45" cy="52" r="14" stroke="white" strokeWidth="11" fill="none" />
                <path 
                  d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" 
                  stroke="white" 
                  strokeWidth="11" 
                  strokeLinecap="round" 
                  fill="none" 
                />
                <path 
                  d="M 68 20 L 53 65 L 66 65 L 66 58" 
                  stroke="white" 
                  strokeWidth="11" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  fill="none" 
                />

                {/* Black channels cut a clean transparent line exactly in the middle */}
                <circle cx="45" cy="52" r="14" stroke="black" strokeWidth="3.2" fill="none" />
                <path 
                  d="M 66.65 39.5 A 25 25 0 1 0 66.65 64.5" 
                  stroke="black" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  fill="none" 
                />
                <path 
                  d="M 68 20 L 53 65 L 66 65 L 66 58" 
                  stroke="black" 
                  strokeWidth="3.2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  fill="none" 
                />
              </mask>
            </defs>

            {/* Glowing dropshadow-like background layer */}
            <g mask="url(#doubleLineMask)" className="opacity-25 blur-[1px]">
              <rect width="100" height="100" fill="#004D40" />
            </g>

            {/* High fidelity front layer styled with our premium emerald brand gradient */}
            <g mask="url(#doubleLineMask)">
              <rect width="100" height="100" fill="url(#glowingGradient)" />
            </g>
          </svg>
      </div>

      {showText && (
        <div className="flex flex-col items-start leading-[1.1]">
          <span className="font-sans font-extrabold text-xl tracking-tight text-brand-teal">
            Aloine
          </span>
          <span className="text-[9px] uppercase font-mono tracking-[0.3em] text-[#26A69A] font-bold">
            Technologies
          </span>
        </div>
      )}
    </div>
  );
}
