import React from 'react';
import { Palette, Video, Globe, TrendingUp, Check } from 'lucide-react';
import { CORE_SERVICES } from '../data/portfolioData';

interface ServicesProps {
  onSelectService?: (serviceName: string) => void;
}

export const Services: React.FC<ServicesProps> = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Palette':
        return <Palette className="w-6 h-6 text-[#1267D3]" />;
      case 'Video':
        return <Video className="w-6 h-6 text-[#1267D3]" />;
      case 'Globe':
        return <Globe className="w-6 h-6 text-[#1267D3]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6 text-[#1267D3]" />;
      default:
        return <Palette className="w-6 h-6 text-[#1267D3]" />;
    }
  };

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <span>Core Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            আমি যেসব সার্ভিস দিই
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            আপনার ব্র্যান্ডকে ডিজিটাল মাধ্যমে শক্তিশালী করতে চারটি সুনির্দিষ্ট ক্রিয়েটিভ সার্ভিস।
          </p>
        </div>

        {/* 4 Core Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-[#F8FAFC] p-6 sm:p-7 rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow card-shadow-hover flex flex-col justify-between"
            >
              <div>
                {/* Number & Icon Header */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#1267D3]/20 flex items-center justify-center shadow-sm">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xl font-bold text-[#1267D3]/30">
                    {service.number}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-[#1267D3] font-hind mb-1">
                  {service.title}
                </h3>
                <span className="text-xs font-semibold text-[#4B2E9B]/80 font-hind mb-3 block">
                  {service.bengaliTitle}
                </span>

                {/* 25-40 Words Description */}
                <p className="text-sm text-[#4B2E9B] leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="space-y-2 pt-4 border-t border-[#1267D3]/10">
                  <span className="text-[11px] font-mono font-bold text-[#1267D3] uppercase tracking-wider block mb-2">
                    Key Deliverables:
                  </span>
                  {service.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#4B2E9B]">
                      <Check className="w-3.5 h-3.5 text-[#1267D3] shrink-0 mt-0.5" />
                      <span>{item}</span>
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
