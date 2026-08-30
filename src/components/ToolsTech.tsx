import React from 'react';
import { TOOL_CLUSTERS } from '../data/portfolioData';
import { Cpu, Wrench, Sparkles } from 'lucide-react';

export const ToolsTech: React.FC = () => {
  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#E8B735]" />
            <span>Tech Stack & Competencies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            Tools & Skills
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            প্রজেক্টের নিখুঁত ফলাফলের জন্য ব্যবহৃত আধুনিক এআই মডেল, ডিজাইন সফটওয়্যার এবং ফ্রন্টএন্ড টেকনোলজি।
          </p>
        </div>

        {/* 5 Compact Clusters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOOL_CLUSTERS.map((cluster) => (
            <div
              key={cluster.id}
              className="bg-white p-6 rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow card-shadow-hover flex flex-col justify-between"
            >
              <div>
                {/* Cluster Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#1267D3]/10">
                  <div>
                    <h3 className="text-base font-bold text-[#1267D3] font-hind">
                      {cluster.bengaliTitle}
                    </h3>
                    <span className="text-xs font-mono text-[#4B2E9B]/70">
                      {cluster.category}
                    </span>
                  </div>
                  <Wrench className="w-4 h-4 text-[#1267D3]/40" />
                </div>

                {/* Tool Items */}
                <div className="space-y-3">
                  {cluster.tools.map((t, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-[#F8FAFC] border border-[#1267D3]/10 flex flex-col gap-0.5"
                    >
                      <div className="font-bold text-xs sm:text-sm text-[#1267D3] font-mono">
                        {t.name}
                      </div>
                      <div className="text-[11px] text-[#4B2E9B] leading-snug">
                        {t.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
