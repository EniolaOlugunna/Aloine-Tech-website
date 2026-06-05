import React, { useState, useRef } from 'react';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string; // "teal", "slate", "gold", "white"
  key?: string | number;
}

export default function ThreeDCard({ children, className = '', glowColor = 'teal' }: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    // Center coordinates relative to card
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Calculate rotation angles (max 12 degrees tilt)
    const maxTilt = 12;
    const rX = -(mouseY / (height / 2)) * maxTilt;
    const rY = (mouseX / (width / 2)) * maxTilt;

    setRotateX(rX);
    setRotateY(rY);

    // Calculate glare circle percentages
    const glowX = ((e.clientX - rect.left) / width) * 100;
    const glowY = ((e.clientY - rect.top) / height) * 100;
    setGlowPos({ x: glowX, y: glowY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  // Determine glow color class
  const getGlowBg = () => {
    switch (glowColor) {
      case 'white':
        return 'rgba(255, 255, 255, 0.25)';
      case 'gold':
        return 'rgba(217, 119, 6, 0.12)';
      case 'brand-teal':
        return 'rgba(0, 77, 64, 0.12)';
      case 'teal':
      default:
        return 'rgba(38, 166, 154, 0.18)';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-2xl transition-all duration-300 ease-out cursor-pointer ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
        transform: isHovered
          ? `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        boxShadow: isHovered
          ? '0 20px 40px -15px rgba(0, 77, 100, 0.15), 0 0 15px 1px rgba(38, 166, 154, 0.15)'
          : '0 8px 24px -12px rgba(0, 77, 64, 0.08)',
      }}
    >
      {/* Glare/Glow reflection track */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300 mix-blend-multiply z-30"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(circle 180px at ${glowPos.x}% ${glowPos.y}%, ${getGlowBg()}, transparent 80%)`,
        }}
      />

      {/* Embedded 3D child alignment wrapper */}
      <div
        className="w-full h-full"
        style={{
          transform: 'translateZ(20px)',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </div>
  );
}
