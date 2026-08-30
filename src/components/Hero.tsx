import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { HeroEnergyAnimation } from './HeroEnergyAnimation';
import { AiConstellationSignature } from './AiConstellationSignature';

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
    setMousePos({ x, y });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative pt-20 pb-10 sm:pt-24 sm:pb-14 lg:pt-28 lg:pb-16 overflow-hidden bg-[#FFFFFF] bg-light-grid"
    >
      {/* Subtle Ambient Radial Lighting */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#1267D3]/10 via-[#4B2E9B]/5 to-transparent rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Preserved Signature Top AI Digital Energy Orb Animation */}
        <div className="w-full flex justify-center">
          <HeroEnergyAnimation />
        </div>

        {/* 2-Column Responsive Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (Col-7): Identity, Headline, Value Prop & Service Strip */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Small Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs sm:text-sm font-semibold mb-3.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#E8B735]" />
              <span className="font-mono tracking-wide">{PORTFOLIO_OWNER.eyebrow}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1267D3] animate-ping" />
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1267D3] leading-[1.2] tracking-tight font-hind mb-3 sm:mb-4">
              AI Creative Solutions দিয়ে আপনার Brand-কে আরও শক্তিশালী করি
            </h1>

            {/* Concise Outcome-Focused Bengali Subtext */}
            <p className="text-base sm:text-lg text-[#4B2E9B] leading-relaxed font-normal mb-6 max-w-2xl">
              {PORTFOLIO_OWNER.shortBio}
            </p>

            {/* Trust & Service Strip (4 Core Services) */}
            <div className="w-full pt-4 sm:pt-5 border-t border-[#1267D3]/15">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm font-semibold text-[#4B2E9B]">
                <div className="flex items-center gap-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-lg border border-[#1267D3]/10 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1267D3]" />
                  <span>AI Graphic Design</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-lg border border-[#1267D3]/10 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1267D3]" />
                  <span>AI Video Making</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-lg border border-[#1267D3]/10 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1267D3]" />
                  <span>Website Making</span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F8FAFC] px-3 py-1.5 rounded-lg border border-[#1267D3]/10 shadow-2xs">
                  <CheckCircle2 className="w-4 h-4 text-[#1267D3]" />
                  <span>Digital Marketing</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Col-5): Real Photo with AI Constellation Signature */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            <div className="relative w-[280px] sm:w-[340px] lg:w-[400px] aspect-square flex items-center justify-center">
              
              {/* Preserved Constellation Signature Layer */}
              <AiConstellationSignature mousePos={mousePos} />

              {/* Central Circular Profile Photo Frame */}
              <div className="relative z-20 w-[180px] sm:w-[220px] lg:w-[240px] aspect-square rounded-full p-2 bg-gradient-to-tr from-[#1267D3] via-[#E8B735] to-[#4B2E9B] shadow-2xl">
                <div className="w-full h-full rounded-full overflow-hidden bg-white border-2 border-white">
                  <img
                    src={PORTFOLIO_OWNER.photoUrl}
                    alt="Mou Sengupta - AI Creative Professional"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                    loading="eager"
                  />
                </div>
              </div>

            </div>

            {/* Verified Identity Badge */}
            <div className="mt-3 px-4 py-2 rounded-xl bg-white border border-[#1267D3]/20 shadow-md flex items-center gap-2.5 z-30">
              <ShieldCheck className="w-4 h-4 text-[#1267D3]" />
              <div className="text-xs font-semibold text-[#1267D3]">
                <span className="text-[#070A13] font-bold">{PORTFOLIO_OWNER.name}</span> • AI Creative Portfolio
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-signal-pulse" />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
