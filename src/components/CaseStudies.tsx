import React from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ArtworkViewer } from './ArtworkViewer';
import { Layers, Lightbulb, Sparkles, Send, CheckCircle2, Shield } from 'lucide-react';

interface CaseStudiesProps {
  onOpenLightbox?: (artwork: { src: string; title: string; caption?: string }) => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onOpenLightbox }) => {
  // Select top 4 projects with full case studies
  const caseStudyProjects = PORTFOLIO_PROJECTS.slice(0, 4);

  return (
    <section id="case-studies" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5 text-[#E8B735]" />
            <span>Process & Delivery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            কাজের পেছনের প্রক্রিয়া ও ফলাফল
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            সমস্যা চিহ্নিতকরণ থেকে শুরু করে স্ট্র্যাটেজি, ক্রিয়েশন এবং বাস্তবসম্মত ডেলিভারির সম্পূর্ণ বিশ্লেষণ।
          </p>
        </div>

        {/* In-Depth Case Study Stack */}
        <div className="space-y-16 lg:space-y-24">
          {caseStudyProjects.map((project, index) => {
            if (!project.caseStudy) return null;
            const cs = project.caseStudy;
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                id={`case-study-${project.id}`}
                className="bg-[#F8FAFC] rounded-3xl border border-[#1267D3]/15 shadow-sm p-6 sm:p-8 lg:p-10"
              >
                {/* Project Header Info */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-[#1267D3]/15">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-3 py-1 rounded-md bg-[#1267D3] text-white text-xs font-mono font-bold">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-[#4B2E9B]/70">
                        {project.code}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1267D3] font-hind">
                      {project.title}
                    </h3>
                  </div>

                  {project.clientOrIndustry && (
                    <div className="text-right">
                      <span className="text-[11px] font-mono text-[#4B2E9B]/60 uppercase tracking-wider block">
                        Industry / Focus
                      </span>
                      <span className="text-sm font-semibold text-[#1267D3]">
                        {project.clientOrIndustry}
                      </span>
                    </div>
                  )}
                </div>

                {/* 2-Column Storytelling Grid */}
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}>
                  
                  {/* Left Column: Visual Artwork Frame */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="bg-white p-3 rounded-2xl border border-[#1267D3]/20 shadow-md">
                      <ArtworkViewer
                        type={project.artwork.type}
                        variant={project.artwork.variant}
                        aspectRatio={project.artwork.aspectRatio}
                        interactive={true}
                        onOpenLightbox={() => {
                          if (onOpenLightbox) {
                            onOpenLightbox({
                              src:
                                project.artwork.type === 'vedix'
                                  ? 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_00000000d32071faa93f5ef3caaf1c47.png'
                                  : project.artwork.type === 'nivea'
                                  ? 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_00000000c86871fdb49ae03934ab2f4f.png'
                                  : project.artwork.type === 'mamaearth'
                                  ? 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_0000000031fc7209bb5d3238fb9abbe1.png'
                                  : 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_00000000d32071faa93f5ef3caaf1c47.png',
                              title: project.title,
                              caption: project.description,
                            });
                          }
                        }}
                      />
                    </div>
                    
                    {/* Tool Badges */}
                    <div className="mt-4 flex flex-wrap gap-1.5 justify-center">
                      {project.tools.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md bg-white border border-[#1267D3]/15 text-[#4B2E9B] text-xs font-mono font-medium shadow-2xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: 5-Phase Detailed Analysis */}
                  <div className={`lg:col-span-7 space-y-4 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    
                    {/* 1. সমস্যা (Problem) */}
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#1267D3]/10 shadow-2xs">
                      <div className="flex items-center gap-2 text-rose-600 font-bold text-sm mb-1.5 font-hind">
                        <Shield className="w-4 h-4" />
                        <span>সমস্যা (Challenge)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed">
                        {cs.problem}
                      </p>
                    </div>

                    {/* 2. Strategy */}
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#1267D3]/10 shadow-2xs">
                      <div className="flex items-center gap-2 text-[#1267D3] font-bold text-sm mb-1.5 font-hind">
                        <Lightbulb className="w-4 h-4" />
                        <span>Strategy (পরিকল্পনা ও পদ্ধতি)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed">
                        {cs.strategy}
                      </p>
                    </div>

                    {/* 3. Creation */}
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#1267D3]/10 shadow-2xs">
                      <div className="flex items-center gap-2 text-[#4B2E9B] font-bold text-sm mb-1.5 font-hind">
                        <Sparkles className="w-4 h-4 text-[#E8B735]" />
                        <span>Creation (এক্সিকিউশন ও ডিজাইন)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed">
                        {cs.creation}
                      </p>
                    </div>

                    {/* 4. Delivery */}
                    <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#1267D3]/10 shadow-2xs">
                      <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm mb-1.5 font-hind">
                        <Send className="w-4 h-4" />
                        <span>Delivery (চূড়ান্ত ডেলিভারেবল)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed">
                        {cs.delivery}
                      </p>
                    </div>

                    {/* 5. ফলাফল (Result) */}
                    <div className="bg-[#1267D3]/5 p-4 sm:p-5 rounded-2xl border border-[#1267D3]/20 shadow-2xs">
                      <div className="flex items-center gap-2 text-[#1267D3] font-bold text-sm mb-1.5 font-hind">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>ফলাফল (Outcome / Validation)</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#4B2E9B] font-medium leading-relaxed">
                        {cs.result}
                      </p>
                    </div>

                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
