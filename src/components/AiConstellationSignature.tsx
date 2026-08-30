import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Palette, Film, Globe, Cpu, Bot, Sparkles } from 'lucide-react';

interface CapabilityNodeData {
  id: string;
  label: string;
  descriptor: string;
  bengaliDescriptor: string;
  x: number; // in 440x440 viewBox
  y: number;
  depth: number; // 1, 2, or 3 for parallax scaling
  icon: React.ReactNode;
}

interface AiConstellationSignatureProps {
  mousePos?: { x: number; y: number };
}

export const AiConstellationSignature: React.FC<AiConstellationSignatureProps> = ({ mousePos = { x: 0, y: 0 } }) => {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<'birth' | 'neural' | 'ms-reveal' | 'active-flow'>('birth');
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [illuminatedNodes, setIlluminatedNodes] = useState<number[]>([]);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [msRevealOpacity, setMsRevealOpacity] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [particleCoord, setParticleCoord] = useState<{ x: number; y: number }>({ x: 220, y: 220 });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Capability nodes configured in asymmetric constellation
  const nodes: CapabilityNodeData[] = useMemo(
    () => [
      {
        id: 'ai-design',
        label: 'AI DESIGN',
        descriptor: 'Brand & Campaign Visuals',
        bengaliDescriptor: 'ব্র্যান্ড ও বিজ্ঞাপন আর্টওয়ার্ক',
        x: 340,
        y: 65,
        depth: 2,
        icon: <Palette className="w-3.5 h-3.5 text-[#E8B735]" />,
      },
      {
        id: 'ai-video',
        label: 'AI VIDEO',
        descriptor: 'Cinematic Ads & Motion',
        bengaliDescriptor: 'সিনেমাটিক ভিডিও ও মোশন',
        x: 385,
        y: 280,
        depth: 3,
        icon: <Film className="w-3.5 h-3.5 text-[#60A5FA]" />,
      },
      {
        id: 'web',
        label: 'WEB',
        descriptor: 'Responsive Digital Experiences',
        bengaliDescriptor: 'রেসপনসিভ ওয়েব এক্সপেরিয়েন্স',
        x: 235,
        y: 385,
        depth: 1,
        icon: <Globe className="w-3.5 h-3.5 text-[#93C5FD]" />,
      },
      {
        id: 'ai-tools',
        label: 'AI TOOLS',
        descriptor: 'Practical AI Utilities',
        bengaliDescriptor: 'কাস্টম এআই টুলস ও ইউটিলিটি',
        x: 55,
        y: 295,
        depth: 2,
        icon: <Cpu className="w-3.5 h-3.5 text-[#E8B735]" />,
      },
      {
        id: 'custom-gpt',
        label: 'CUSTOM GPT',
        descriptor: 'Purpose-Built AI Assistants',
        bengaliDescriptor: 'স্পেশালাইজড জিপিটি ও ওয়ার্কফ্লো',
        x: 75,
        y: 85,
        depth: 1,
        icon: <Bot className="w-3.5 h-3.5 text-[#60A5FA]" />,
      },
    ],
    []
  );

  // Constellation connection network paths
  const edges = useMemo(
    () => [
      [0, 1], // AI DESIGN -> AI VIDEO
      [1, 2], // AI VIDEO -> WEB
      [2, 3], // WEB -> AI TOOLS
      [3, 4], // AI TOOLS -> CUSTOM GPT
      [4, 0], // CUSTOM GPT -> AI DESIGN
      [0, 2], // Diagonal bridge
      [4, 2], // Cross neural link
      [3, 0], // Cross tension link
    ],
    []
  );

  // Lifecycle Sequence Handler:
  // Phase 1 (Birth) -> Phase 2 (Neural 0..4) -> Phase 3 (MS Reveal) -> Phase 4 (Active Flow)
  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase('active-flow');
      setIlluminatedNodes([0, 1, 2, 3, 4]);
      return;
    }

    // Step 1: Birth pulse for 1.2s
    const tBirth = setTimeout(() => {
      setPhase('neural');

      // Step 2: Sequential activation of nodes
      nodes.forEach((_, idx) => {
        setTimeout(() => {
          setIlluminatedNodes((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
        }, (idx + 1) * 550);
      });
    }, 1200);

    // Step 3: MS Signature Reveal after 4.2s (lasts ~1.4s)
    const tMsReveal = setTimeout(() => {
      setPhase('ms-reveal');
      setMsRevealOpacity(1);

      // Fade out MS signature
      setTimeout(() => {
        setMsRevealOpacity(0);
        setPhase('active-flow');
      }, 1400);
    }, 4300);

    return () => {
      clearTimeout(tBirth);
      clearTimeout(tMsReveal);
    };
  }, [prefersReducedMotion, nodes]);

  // Phase 4/5 Continuous Signal Particle Circulation
  useEffect(() => {
    if (prefersReducedMotion) return;

    let animFrame: number;
    let startTime = performance.now();
    const cycleDuration = 3200; // ms per node hop

    const route = [0, 1, 2, 3, 4]; // order of nodes

    const animateParticle = (time: number) => {
      if (!nodes || nodes.length < 5) return;
      const elapsed = (time - startTime) % (cycleDuration * route.length);
      const stepIndex = Math.floor(elapsed / cycleDuration);
      const stepProgress = (elapsed % cycleDuration) / cycleDuration;

      const fromNode = nodes[route[stepIndex]];
      const toNode = nodes[route[(stepIndex + 1) % route.length]];
      if (!fromNode || !toNode) return;

      // Smooth cubic bezier easing for organic motion
      const easeT = stepProgress < 0.5
        ? 2 * stepProgress * stepProgress
        : -1 + (4 - 2 * stepProgress) * stepProgress;

      const currX = fromNode.x + (toNode.x - fromNode.x) * easeT;
      const currY = fromNode.y + (toNode.y - fromNode.y) * easeT;

      setParticleCoord({ x: currX, y: currY });

      // Update active node index for label pulse
      setActiveNodeIndex(route[stepIndex]);

      animFrame = requestAnimationFrame(animateParticle);
    };

    animFrame = requestAnimationFrame(animateParticle);
    return () => cancelAnimationFrame(animFrame);
  }, [prefersReducedMotion, nodes]);

  // Parallax offset computation
  const getParallax = (depth: number) => {
    if (isMobile || prefersReducedMotion || !mousePos) return { x: 0, y: 0 };
    const factor = depth === 1 ? 0.35 : depth === 2 ? 0.65 : 1.0;
    const mx = typeof mousePos?.x === 'number' ? mousePos.x : 0;
    const my = typeof mousePos?.y === 'number' ? mousePos.y : 0;
    return {
      x: mx * factor,
      y: my * factor,
    };
  };

  return (
    <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center select-none">
      
      {/* Background SVG for Constellation Geometry & "MS" Signature */}
      <svg
        viewBox="0 0 440 440"
        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
      >
        <defs>
          {/* Radial Glow Filters */}
          <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="blueGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="royalBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1267D3" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#4B2E9B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#1267D3" stopOpacity="0.8" />
          </linearGradient>

          <linearGradient id="goldSignalGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8B735" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFF275" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Ambient Subtle Background Orbit Grid */}
        <circle
          cx="220"
          cy="220"
          r="190"
          fill="none"
          stroke="#1267D3"
          strokeWidth="0.7"
          strokeDasharray="3 6"
          opacity="0.25"
        />
        <circle
          cx="220"
          cy="220"
          r="140"
          fill="none"
          stroke="#4B2E9B"
          strokeWidth="0.6"
          strokeDasharray="4 8"
          opacity="0.2"
        />

        {/* Phase 1: Center Signal Birth Point */}
        <g
          className="transition-all duration-1000"
          style={{
            opacity: phase === 'birth' ? 1 : 0.25,
            transform: 'scale(1)',
            transformOrigin: '220px 220px',
          }}
        >
          <circle
            cx="220"
            cy="220"
            r={phase === 'birth' ? '12' : '3'}
            fill="#E8B735"
            opacity="0.8"
            filter="url(#goldGlow)"
            className={phase === 'birth' ? 'animate-ping' : ''}
          />
          <circle
            cx="220"
            cy="220"
            r="4"
            fill="#FFFFFF"
          />
        </g>

        {/* Phase 2: Neural Connections from Center to Nodes */}
        {nodes.map((node, idx) => {
          const isReached = illuminatedNodes.includes(idx) || phase === 'active-flow' || prefersReducedMotion;
          return (
            <line
              key={`spoke-${node.id}`}
              x1="220"
              y1="220"
              x2={node.x}
              y2={node.y}
              stroke="#1267D3"
              strokeWidth="0.8"
              strokeDasharray="4 4"
              opacity={isReached ? 0.35 : 0.05}
              className="transition-opacity duration-700"
            />
          );
        })}

        {/* Constellation Edges (Inter-node mesh lines) */}
        {edges.map(([i, j], edgeIdx) => {
          const n1 = nodes[i];
          const n2 = nodes[j];
          if (!n1 || !n2) return null;
          const isActiveEdge =
            (illuminatedNodes.includes(i) && illuminatedNodes.includes(j)) ||
            phase === 'active-flow' ||
            prefersReducedMotion;

          return (
            <g key={`edge-${edgeIdx}`}>
              {/* Base line */}
              <line
                x1={n1.x}
                y1={n1.y}
                x2={n2.x}
                y2={n2.y}
                stroke="#1267D3"
                strokeWidth={isActiveEdge ? '1' : '0.4'}
                strokeOpacity={isActiveEdge ? '0.5' : '0.15'}
                className="transition-all duration-700"
              />
            </g>
          );
        })}

        {/* ========================================================= */}
        {/* PHASE 3: SUBTLE "MS" SIGNATURE PATH REVEAL                */}
        {/* Formed naturally by glowing constellation neural paths    */}
        {/* ========================================================= */}
        <g
          className="transition-opacity duration-1000 ease-out"
          style={{ opacity: msRevealOpacity }}
          filter="url(#goldGlow)"
        >
          {/* Subtle 'M' Path */}
          <path
            d="M 120,270 L 120,150 L 165,210 L 210,150 L 210,270"
            fill="none"
            stroke="#E8B735"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="600"
            strokeDashoffset={msRevealOpacity === 1 ? '0' : '600'}
            className="transition-all duration-1000 ease-in-out"
            opacity="0.9"
          />
          {/* Subtle 'S' Path */}
          <path
            d="M 320,155 C 280,140 240,165 240,195 C 240,240 320,215 320,255 C 320,285 275,295 245,280"
            fill="none"
            stroke="#E8B735"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="600"
            strokeDashoffset={msRevealOpacity === 1 ? '0' : '600'}
            className="transition-all duration-1000 ease-in-out"
            opacity="0.9"
          />
          {/* Subtle micro signature label */}
          <text
            x="220"
            y="310"
            fill="#E8B735"
            fontSize="8"
            fontFamily="monospace"
            letterSpacing="3"
            textAnchor="middle"
            opacity="0.75"
          >
            AI_CONSTELLATION_SIGNATURE
          </text>
        </g>

        {/* Phase 4 & 5: Traveling Gold Signal Particle */}
        {phase === 'active-flow' && !prefersReducedMotion && (
          <g filter="url(#goldGlow)">
            <circle
              cx={particleCoord.x}
              cy={particleCoord.y}
              r="4.5"
              fill="#FFFFFF"
            />
            <circle
              cx={particleCoord.x}
              cy={particleCoord.y}
              r="9"
              fill="#E8B735"
              opacity="0.4"
            />
          </g>
        )}
      </svg>

      {/* ========================================================= */}
      {/* 5 ASYMMETRIC CAPABILITY NODES (HTML Overlay Elements)     */}
      {/* ========================================================= */}
      {nodes.map((node, index) => {
        const isIlluminated = illuminatedNodes.includes(index) || phase === 'active-flow' || prefersReducedMotion;
        const isActive = activeNodeIndex === index && phase === 'active-flow';
        const isHovered = hoveredNodeId === node.id;
        const parallax = getParallax(node.depth);

        // Calculate positioning relative to 440px box
        const leftPercent = (node.x / 440) * 100;
        const topPercent = (node.y / 440) * 100;

        return (
          <motion.div
            key={node.id}
            className="absolute z-30"
            style={{
              left: `${leftPercent}%`,
              top: `${topPercent}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={
              prefersReducedMotion
                ? {}
                : {
                    x: [parallax.x, parallax.x + (index % 2 === 0 ? 2 : -2), parallax.x],
                    y: [parallax.y, parallax.y + (index % 2 === 0 ? -3 : 3), parallax.y],
                  }
            }
            transition={{
              duration: 4.5 + index * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            onMouseEnter={() => setHoveredNodeId(node.id)}
            onMouseLeave={() => setHoveredNodeId(null)}
          >
            {/* Node Capsule Badge */}
            <div
              className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border transition-all duration-500 cursor-pointer backdrop-blur-md select-none ${
                isHovered || isActive
                  ? 'bg-[#0F172E] border-[#E8B735] text-white shadow-[0_0_20px_rgba(232,183,53,0.45)] scale-105'
                  : isIlluminated
                  ? 'bg-[#0B1020]/95 border-[#1267D3]/60 text-[#CBD5E1] hover:border-[#E8B735] hover:text-white shadow-lg'
                  : 'bg-[#070A13]/80 border-[#1E293B] text-[#64748B] opacity-50'
              }`}
            >
              {/* Pulsing indicator on active / hovered */}
              <span className="shrink-0">{node.icon}</span>
              <span className="text-[10px] font-mono font-bold tracking-wider whitespace-nowrap">
                {node.label}
              </span>

              {/* Gold Signal Active Ping */}
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8B735] shadow-[0_0_6px_#E8B735] animate-ping ml-0.5" />
              )}
            </div>

            {/* Micro Descriptor Tooltip Card (Desktop Hover or Active Pulse) */}
            {(isHovered || (isActive && !isMobile)) && (
              <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 p-2.5 rounded-xl bg-[#070A13]/95 border border-[#E8B735]/50 shadow-2xl backdrop-blur-xl pointer-events-none z-40 text-center animate-in fade-in zoom-in-95 duration-200"
              >
                <span className="block text-[10px] font-mono font-bold text-[#E8B735]">
                  {node.descriptor}
                </span>
                <span className="block text-[11px] text-[#E2E8F0] font-hind mt-0.5 font-medium leading-tight">
                  {node.bengaliDescriptor}
                </span>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
