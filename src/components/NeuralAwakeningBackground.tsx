import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  color: string; // 'blue' | 'gold' | 'cyan'
  pulsePhase: number;
  pulseSpeed: number;
  depth: number;
}

interface SignalPulse {
  fromIndex: number;
  toIndex: number;
  progress: number;
  speed: number;
  color: string;
}

export const NeuralAwakeningBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let signals: SignalPulse[] = [];
    let startTime = performance.now();

    const maxDistance = 140; // Max connection distance between nodes
    const colors = {
      blue: '#60A5FA',
      gold: '#E8B735',
      cyan: '#93C5FD',
      deepBlue: '#1267D3',
    };

    const initParticles = (w: number, h: number) => {
      // Density based on width
      const count = Math.min(Math.floor((w * h) / 7500), 55);
      const newParticles: Particle[] = [];

      for (let i = 0; i < count; i++) {
        const isGold = Math.random() < 0.28; // ~28% warm gold, ~72% electric blue/cyan
        const isCyan = !isGold && Math.random() < 0.4;
        const colorType = isGold ? colors.gold : isCyan ? colors.cyan : colors.blue;
        const depth = 0.5 + Math.random() * 0.5;

        newParticles.push({
          x: Math.random() * w,
          y: Math.random() * h * 0.9, // Keep mostly in upper 90%
          vx: (Math.random() - 0.5) * 0.18 * depth,
          vy: (Math.random() - 0.5) * 0.12 * depth,
          radius: (1.2 + Math.random() * 1.8) * depth,
          baseAlpha: 0.25 + Math.random() * 0.45,
          color: colorType,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.0015 + Math.random() * 0.002,
          depth,
        });
      }
      particles = newParticles;
      signals = [];
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      initParticles(width, height);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);
    handleResize();

    // Render loop
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle Radial Ambient Glow Center Top
      const radialGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.3,
        20,
        width * 0.5,
        height * 0.35,
        width * 0.6
      );
      radialGlow.addColorStop(0, 'rgba(18, 103, 211, 0.12)');
      radialGlow.addColorStop(0.5, 'rgba(75, 46, 155, 0.06)');
      radialGlow.addColorStop(1, 'rgba(7, 10, 19, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Update & Draw Connected Neural Mesh Lines
      const activeConnections: { from: number; to: number; dist: number }[] = [];

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        if (!prefersReducedMotion) {
          // Slow floating drift
          p1.x += p1.vx;
          p1.y += p1.vy;

          // Wrap edges smoothly
          if (p1.x < 0) p1.x = width;
          if (p1.x > width) p1.x = 0;
          if (p1.y < 0) p1.y = height * 0.95;
          if (p1.y > height * 0.95) p1.y = 0;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p2.x - p1.x;
          const dy = p2.y - p1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            activeConnections.push({ from: i, to: j, dist });
            const lineAlpha = (1 - dist / maxDistance) * 0.22 * Math.min(p1.baseAlpha, p2.baseAlpha);

            // Vertical gradient fade towards bottom of container
            const yFade = 1 - Math.max(p1.y, p2.y) / height;
            const finalAlpha = Math.max(0, lineAlpha * yFade);

            if (finalAlpha > 0.01) {
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(96, 165, 250, ${finalAlpha})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }
        }
      }

      // 3. Occasional Signal Pulses along connections (8–12s natural cadence)
      if (!prefersReducedMotion && activeConnections.length > 0) {
        // Spawn a gentle signal packet periodically
        if (Math.random() < 0.035 && signals.length < 5) {
          const conn = activeConnections[Math.floor(Math.random() * activeConnections.length)];
          signals.push({
            fromIndex: conn.from,
            toIndex: conn.to,
            progress: 0,
            speed: 0.008 + Math.random() * 0.012,
            color: Math.random() < 0.4 ? colors.gold : colors.cyan,
          });
        }

        // Advance & draw active signals
        for (let s = signals.length - 1; s >= 0; s--) {
          const sig = signals[s];
          sig.progress += sig.speed;

          if (sig.progress >= 1) {
            signals.splice(s, 1);
            continue;
          }

          const pFrom = particles[sig.fromIndex];
          const pTo = particles[sig.toIndex];
          if (!pFrom || !pTo) {
            signals.splice(s, 1);
            continue;
          }

          const curX = pFrom.x + (pTo.x - pFrom.x) * sig.progress;
          const curY = pFrom.y + (pTo.y - pFrom.y) * sig.progress;
          const sigFade = (1 - Math.abs(sig.progress - 0.5) * 2) * (1 - curY / height);

          if (sigFade > 0.05) {
            ctx.beginPath();
            ctx.arc(curX, curY, 1.8, 0, Math.PI * 2);
            ctx.fillStyle = sig.color;
            ctx.globalAlpha = sigFade * 0.85;
            ctx.shadowColor = sig.color;
            ctx.shadowBlur = 6;
            ctx.fill();
            ctx.shadowBlur = 0;
            ctx.globalAlpha = 1.0;
          }
        }
      }

      // 4. Draw Particles (Neural nodes)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = prefersReducedMotion ? 1 : 0.8 + 0.3 * Math.sin(time * p.pulseSpeed + p.pulsePhase);
        const yFade = 1 - p.y / height;
        const alpha = Math.max(0, p.baseAlpha * pulse * yFade);

        if (alpha > 0.02) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * pulse, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = alpha;
          ctx.fill();

          // Delicate outer aura for gold/luminous nodes
          if (p.color === colors.gold || p.radius > 2.0) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = alpha * 0.25;
            ctx.fill();
          }

          ctx.globalAlpha = 1.0;
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    if (prefersReducedMotion) {
      render(startTime);
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute top-0 left-0 right-0 w-full h-[160px] sm:h-[190px] md:h-[240px] lg:h-[280px] pointer-events-none overflow-hidden z-0 select-none"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Bottom gradient mask for a seamless transition into the Hero content */}
      <div className="absolute inset-x-0 bottom-0 h-16 sm:h-24 bg-gradient-to-t from-[#070A13] via-[#070A13]/60 to-transparent pointer-events-none" />
    </div>
  );
};
