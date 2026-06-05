import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
}

export default function TechCoreGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Hardcode stable nodes to avoid resetting layout positions on every second's clock render inside App.tsx
  const nodes = [
    { x: '20%', y: '15%', label: 'NODE::PRIME_AI' },
    { x: '75%', y: '25%', label: 'CORE::Q_CRYPT' },
    { x: '10%', y: '65%', label: 'SECURE::CYBER_PHY' },
    { x: '85%', y: '70%', label: 'HYPER::EDGE' },
    { x: '45%', y: '85%', label: 'COMPUTED::SECURE_CLOUD' },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const maxParticles = 45;
    const connectionDistance = 140;
    const mouseConnectionDistance = 180;

    // Set dimensions with physical pixels multiplier for absolute high-DPI retina sharpness
    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);

      // Reinitialize particles based on updated client boundaries
      initParticles(rect.width, rect.height);
    };

    const initParticles = (width: number, height: number) => {
      particles = [];
      for (let i = 0; i < maxParticles; i++) {
        const radius = Math.random() * 2 + 1;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          radius: radius,
          baseRadius: radius,
        });
      }
    };

    // Tracks container size dynamically
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Capture mouse coordinate references globally
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: null, y: null };
    };

    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Initial sizing execution
    const initialRect = canvas.getBoundingClientRect();
    resizeCanvas();

    // Constant canvas draw refresh loop
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      // Clear using transparent off-white layer as background is supplied by CSS container
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // Update and render particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move drift particles
        p.x += p.vx;
        p.y += p.vy;

        // Bounce of boundaries safely
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        } else if (p.x > width) {
          p.x = width;
          p.vx *= -1;
        }

        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        } else if (p.y > height) {
          p.y = height;
          p.vy *= -1;
        }

        // Magnetized interaction around cursor
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseConnectionDistance) {
            // Apply a minor attractive force vector to pull nodes closer
            const force = (mouseConnectionDistance - dist) / mouseConnectionDistance;
            p.x += (dx / dist) * force * 0.4;
            p.y += (dy / dist) * force * 0.4;
            p.radius = p.baseRadius + force * 2;
          } else {
            p.radius = p.baseRadius;
          }
        } else {
          p.radius = p.baseRadius;
        }

        // Render individual particle node point
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        // Use brand teal with beautiful subtle opacities
        ctx.fillStyle = 'rgba(38, 166, 154, 0.45)';
        ctx.fill();

        // Check proximity connection constraints (distance formula)
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - dist / connectionDistance) * 0.16;
            ctx.strokeStyle = `rgba(38, 166, 154, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouseConnectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            const alpha = (1 - dist / mouseConnectionDistance) * 0.22;
            ctx.strokeStyle = `rgba(0, 77, 64, ${alpha})`;
            ctx.lineWidth = 1.0;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Clean up animation on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      {/* Absolute Geometric Light Off-White Paper Canvas Background */}
      <div className="absolute inset-0 bg-[#F9F9F4]" />

      {/* Radial soft lighting highlights (ambient corporate teal glow) */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full bg-[#26A69A]/8 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#004D40]/5 blur-[120px]" />

      {/* Precise Animated Technology Video Background - Sovereign Connectivity Loop */}
      <div className="absolute top-0 left-0 right-0 h-[100vh] min-h-[750px] max-h-[1000px] overflow-hidden opacity-[0.24] sm:opacity-[0.26] transition-opacity duration-1000 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-1000 ${
            videoLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            // Apply a custom filter to shift colors slightly towards the Aloine brand teals and emeralds
            filter: 'hue-rotate(145deg) saturate(1.2) brightness(0.95)',
          }}
        >
          {/* Main high fidelity connectivity video */}
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-digital-connectivity-network-background-loop-35017-large.mp4" 
            type="video/mp4" 
          />
        </video>
        {/* Soft elegant vignette and vertical fade mask to blend beautifully back into solid off-white paper */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#F9F9F4]/40 to-[#F9F9F4]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F9F4]/10 via-transparent to-[#F9F9F4]/10" />
      </div>

      {/* Dynamic interactive digital constellation canvas overlay */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-80" 
      />

      {/* Precise Cybernetic Line Grid Mask */}
      <div 
        className="absolute inset-0 opacity-[0.03] sm:opacity-[0.05]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #004D40 1px, transparent 1px),
            linear-gradient(to bottom, #004D40 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      {/* Micro Status Indicators (Classic blueprint label aesthetic) */}
      <div className="absolute inset-0">
        {nodes.map((node, i) => (
          <div
            key={i}
            className="absolute hidden md:flex flex-col items-start gap-1"
            style={{ left: node.x, top: node.y }}
          >
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#26A69A] opacity-60" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#26A69A]/90" />
            </span>
            <span className="text-[8px] font-mono tracking-widest text-[#004D40]/40 font-bold">{node.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
