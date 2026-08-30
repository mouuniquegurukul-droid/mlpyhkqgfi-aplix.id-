import React from 'react';
import { WORK_PROCESS_STEPS } from '../data/portfolioData';
import { GitCommit, Check } from 'lucide-react';

export const WorkProcess: React.FC = () => {
  return (
    <section id="process" className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <GitCommit className="w-3.5 h-3.5 text-[#E8B735]" />
            <span>Structured Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            আমি যেভাবে কাজ করি
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            একটি সফল প্রজেক্ট নিশ্চিত করতে ব্রিফিং থেকে শুরু করে ফাইনাল ডেলিভারি পর্যন্ত ৫ ধাপের সুশৃঙ্খল পদ্ধতি।
          </p>
        </div>

        {/* 5-Step Process Timeline Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {WORK_PROCESS_STEPS.map((p, index) => (
            <div
              key={p.step}
              className="bg-[#F8FAFC] p-6 rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow card-shadow-hover flex flex-col justify-between relative"
            >
              <div>
                {/* Step Number */}
                <div className="w-10 h-10 rounded-xl bg-[#1267D3] text-white font-mono font-bold text-sm flex items-center justify-center mb-4 shadow-sm">
                  {p.step}
                </div>

                {/* Step Titles */}
                <h3 className="text-lg font-bold text-[#1267D3] font-hind mb-1">
                  {p.bengaliTitle}
                </h3>
                <span className="text-xs font-mono font-semibold text-[#4B2E9B]/70 block mb-3">
                  Phase {p.step} • {p.title}
                </span>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed mb-4">
                  {p.description}
                </p>
              </div>

              {/* Key Output Chips */}
              <div className="pt-3 border-t border-[#1267D3]/10 space-y-1.5">
                {p.keyOutputs.map((out, idx) => (
                  <div key={idx} className="flex items-center gap-1.5 text-[11px] text-[#4B2E9B]">
                    <Check className="w-3 h-3 text-[#1267D3] shrink-0" />
                    <span>{out}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
