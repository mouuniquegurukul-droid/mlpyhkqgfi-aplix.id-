import React from 'react';
import { useReducedMotion } from 'motion/react';

export const HeroEnergyAnimation: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      id="hero-energy-orb-container"
      className="w-full flex items-center justify-center relative select-none pointer-events-none mb-2 sm:mb-4 lg:mb-6"
      aria-label="AI Digital Energy Orb Animation"
    >
      {/* Inline styles for custom keyframe animations */}
      <style>{`
        @keyframes orbCorePulse {
          0%, 100% {
            transform: scale(1);
            filter: drop-shadow(0 0 16px #00e5ff) drop-shadow(0 0 32px #1267d3);
            opacity: 0.95;
          }
          50% {
            transform: scale(1.14);
            filter: drop-shadow(0 0 26px #38bdf8) drop-shadow(0 0 50px #60a5fa);
            opacity: 1;
          }
        }

        @keyframes orbRotateClockwise {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes orbRotateCounterClockwise {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes orbPulseRing {
          0%, 100% {
            stroke-opacity: 0.45;
            stroke-width: 1.2px;
          }
          50% {
            stroke-opacity: 0.9;
            stroke-width: 1.8px;
          }
        }

        @keyframes orbNodeGlow {
          0%, 100% {
            r: 3.5px;
            opacity: 0.7;
          }
          50% {
            r: 5.5px;
            opacity: 1;
          }
        }

        @keyframes orbSignalTravel1 {
          0% {
            stroke-dashoffset: 600;
            opacity: 0.2;
          }
          50% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 0.2;
          }
        }

        @keyframes orbSignalTravel2 {
          0% {
            stroke-dashoffset: 0;
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
          100% {
            stroke-dashoffset: 550;
            opacity: 0.3;
          }
        }

        @keyframes orbFloatGentle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }

        .animate-orb-core {
          transform-origin: 250px 130px;
          animation: orbCorePulse 4s ease-in-out infinite;
        }

        .animate-orb-orbit-cw {
          transform-origin: 250px 130px;
          animation: orbRotateClockwise 16s linear infinite;
        }

        .animate-orb-orbit-ccw {
          transform-origin: 250px 130px;
          animation: orbRotateCounterClockwise 22s linear infinite;
        }

        .animate-orb-orbit-cw-fast {
          transform-origin: 250px 130px;
          animation: orbRotateClockwise 11s linear infinite;
        }

        .animate-orb-ring-pulse {
          animation: orbPulseRing 3.5s ease-in-out infinite;
        }

        .animate-orb-node {
          animation: orbNodeGlow 2.5s ease-in-out infinite;
        }

        .animate-orb-signal-1 {
          animation: orbSignalTravel1 4s linear infinite;
        }

        .animate-orb-signal-2 {
          animation: orbSignalTravel2 5s linear infinite;
        }

        .animate-orb-float {
          animation: orbFloatGentle 6s ease-in-out infinite;
        }
      `}</style>

      {/* Atmospheric Soft Cyan/Blue & Gold Center Aura */}
      <div className="absolute w-[240px] sm:w-[380px] lg:w-[460px] h-[140px] sm:h-[180px] lg:h-[220px] bg-gradient-to-r from-[#1267D3]/25 via-[#00E5FF]/20 to-[#E8B735]/15 rounded-full blur-[55px] pointer-events-none" />

      {/* SVG Canvas for AI Digital Energy Orb */}
      <div className="relative w-[280px] sm:w-[380px] md:w-[460px] lg:w-[520px] h-[160px] sm:h-[200px] md:h-[230px] lg:h-[260px] flex items-center justify-center">
        <svg
          viewBox="0 0 500 260"
          className={`w-full h-full overflow-visible ${prefersReducedMotion ? '' : 'animate-orb-float'}`}
        >
          <defs>
            {/* Luminous Glow Filters */}
            <filter id="energyCoreGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="goldNodeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="cyanRayGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Radial Gradients for the Energy Core */}
            <radialGradient id="energyCoreGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="25%" stopColor="#A5F3FC" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#00E5FF" stopOpacity="0.85" />
              <stop offset="85%" stopColor="#1267D3" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#0B1020" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="goldParticleGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="40%" stopColor="#FDE047" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E8B735" stopOpacity="0.75" />
            </radialGradient>

            {/* Linear Gradients for Rings */}
            <linearGradient id="ringGradCyan" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.85" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.35" />
              <stop offset="80%" stopColor="#E8B735" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.85" />
            </linearGradient>

            <linearGradient id="ringGradBlue" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="ringGradGold" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E8B735" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* 1. Background Grid Coordinates & Matrix Rings */}
          <g opacity="0.35">
            {/* Subtle Matrix Compass Rings */}
            <circle
              cx="250"
              cy="130"
              r="115"
              fill="none"
              stroke="#1267D3"
              strokeWidth="0.6"
              strokeDasharray="2 6"
            />
            <circle
              cx="250"
              cy="130"
              r="80"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="0.5"
              strokeDasharray="4 8"
            />
            <circle
              cx="250"
              cy="130"
              r="45"
              fill="none"
              stroke="#E8B735"
              strokeWidth="0.5"
              strokeDasharray="2 4"
            />

            {/* Crosshair Target Ticks */}
            <line x1="250" y1="5" x2="250" y2="25" stroke="#00E5FF" strokeWidth="0.8" opacity="0.6" />
            <line x1="250" y1="235" x2="250" y2="255" stroke="#00E5FF" strokeWidth="0.8" opacity="0.6" />
            <line x1="110" y1="130" x2="130" y2="130" stroke="#00E5FF" strokeWidth="0.8" opacity="0.6" />
            <line x1="370" y1="130" x2="390" y2="130" stroke="#00E5FF" strokeWidth="0.8" opacity="0.6" />

            {/* Futuristic Telemetry Label in micro-typography */}
            <text
              x="250"
              y="252"
              fill="#60A5FA"
              fontSize="7.5"
              fontFamily="monospace"
              letterSpacing="3"
              textAnchor="middle"
              opacity="0.85"
            >
              [AI_NEURAL_ENERGY_FIELD // SYS_ORBIT: ACTIVE]
            </text>
          </g>

          {/* 2. Synaptic Neural Rays / Energy Links from Core */}
          <g filter="url(#cyanRayGlow)" opacity="0.75">
            {/* Dynamic Spoke Lines */}
            <line
              x1="250"
              y1="130"
              x2="115"
              y2="75"
              stroke="#00E5FF"
              strokeWidth="0.8"
              strokeDasharray="3 5"
              className={prefersReducedMotion ? '' : 'animate-orb-signal-1'}
            />
            <line
              x1="250"
              y1="130"
              x2="385"
              y2="75"
              stroke="#E8B735"
              strokeWidth="0.8"
              strokeDasharray="3 5"
              className={prefersReducedMotion ? '' : 'animate-orb-signal-2'}
            />
            <line
              x1="250"
              y1="130"
              x2="95"
              y2="165"
              stroke="#38BDF8"
              strokeWidth="0.7"
              strokeDasharray="4 6"
            />
            <line
              x1="250"
              y1="130"
              x2="405"
              y2="165"
              stroke="#00E5FF"
              strokeWidth="0.7"
              strokeDasharray="4 6"
            />
          </g>

          {/* 3. Outer Orbital Ellipse 1 (Clockwise Rotation - Major Horizontal Angle) */}
          <g className={prefersReducedMotion ? '' : 'animate-orb-orbit-cw'}>
            <ellipse
              cx="250"
              cy="130"
              rx="185"
              ry="65"
              transform="rotate(-15 250 130)"
              fill="none"
              stroke="url(#ringGradCyan)"
              strokeWidth="1.4"
              className="animate-orb-ring-pulse"
              filter="url(#cyanRayGlow)"
            />

            {/* Traveling Node Particles on Orbit 1 */}
            <circle
              cx="435"
              cy="130"
              transform="rotate(-15 250 130)"
              r="4.5"
              fill="url(#goldParticleGrad)"
              filter="url(#goldNodeGlow)"
              className="animate-orb-node"
            />
            <circle
              cx="65"
              cy="130"
              transform="rotate(-15 250 130)"
              r="3.5"
              fill="#00E5FF"
              filter="url(#cyanRayGlow)"
            />
            <circle
              cx="250"
              cy="65"
              transform="rotate(-15 250 130)"
              r="2.5"
              fill="#FFFFFF"
            />
          </g>

          {/* 4. Middle Orbital Ellipse 2 (Counter-Clockwise Rotation - Opposing Angle) */}
          <g className={prefersReducedMotion ? '' : 'animate-orb-orbit-ccw'}>
            <ellipse
              cx="250"
              cy="130"
              rx="155"
              ry="52"
              transform="rotate(28 250 130)"
              fill="none"
              stroke="url(#ringGradGold)"
              strokeWidth="1.3"
              strokeDasharray="18 6 30 6"
              filter="url(#goldNodeGlow)"
            />

            {/* Traveling Node Particles on Orbit 2 */}
            <circle
              cx="405"
              cy="130"
              transform="rotate(28 250 130)"
              r="4"
              fill="#00E5FF"
              filter="url(#cyanRayGlow)"
              className="animate-orb-node"
            />
            <circle
              cx="95"
              cy="130"
              transform="rotate(28 250 130)"
              r="4"
              fill="url(#goldParticleGrad)"
              filter="url(#goldNodeGlow)"
            />
            <circle
              cx="250"
              cy="182"
              transform="rotate(28 250 130)"
              r="3"
              fill="#38BDF8"
            />
          </g>

          {/* 5. Inner Inclined Polar Orbital Ellipse 3 (Fast Clockwise) */}
          <g className={prefersReducedMotion ? '' : 'animate-orb-orbit-cw-fast'}>
            <ellipse
              cx="250"
              cy="130"
              rx="120"
              ry="40"
              transform="rotate(-62 250 130)"
              fill="none"
              stroke="url(#ringGradBlue)"
              strokeWidth="1.2"
              strokeDasharray="12 4"
              filter="url(#cyanRayGlow)"
            />

            {/* Traveling Node Particles on Orbit 3 */}
            <circle
              cx="370"
              cy="130"
              transform="rotate(-62 250 130)"
              r="3.5"
              fill="#E8B735"
              filter="url(#goldNodeGlow)"
            />
            <circle
              cx="130"
              cy="130"
              transform="rotate(-62 250 130)"
              r="3"
              fill="#FFFFFF"
            />
          </g>

          {/* 6. Static Synaptic Nodes (Fixed Coordinate Anchors) */}
          <g filter="url(#goldNodeGlow)">
            {/* Left High Node */}
            <circle cx="115" cy="75" r="4" fill="#00E5FF" className="animate-orb-node" />
            <circle cx="115" cy="75" r="7" fill="none" stroke="#00E5FF" strokeWidth="0.6" opacity="0.6" />

            {/* Right High Node */}
            <circle cx="385" cy="75" r="4.5" fill="url(#goldParticleGrad)" className="animate-orb-node" />
            <circle cx="385" cy="75" r="8" fill="none" stroke="#E8B735" strokeWidth="0.6" opacity="0.6" />

            {/* Left Low Node */}
            <circle cx="95" cy="165" r="3.5" fill="#38BDF8" />
            
            {/* Right Low Node */}
            <circle cx="405" cy="165" r="3.5" fill="#00E5FF" />
          </g>

          {/* 7. Central AI Glowing Digital Energy Orb Core */}
          <g className={prefersReducedMotion ? '' : 'animate-orb-core'}>
            {/* Outer Aura Glow */}
            <circle
              cx="250"
              cy="130"
              r="40"
              fill="url(#energyCoreGrad)"
              filter="url(#energyCoreGlow)"
              opacity="0.85"
            />

            {/* Luminous Inner Core Sphere */}
            <circle
              cx="250"
              cy="130"
              r="24"
              fill="url(#energyCoreGrad)"
              filter="url(#cyanRayGlow)"
            />

            {/* Cyber Ring enclosing Core */}
            <circle
              cx="250"
              cy="130"
              r="28"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="1.2"
              strokeDasharray="6 4"
            />

            {/* Bright Center White Hotspot */}
            <circle
              cx="250"
              cy="130"
              r="10"
              fill="#FFFFFF"
              filter="url(#cyanRayGlow)"
            />

            {/* Diamond Spark in the Nucleus */}
            <path
              d="M 250,116 L 254,130 L 264,130 L 256,134 L 259,144 L 250,138 L 241,144 L 244,134 L 236,130 L 246,130 Z"
              fill="#E8B735"
              opacity="0.9"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};
