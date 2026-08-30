import React from 'react';
import { Phone, ArrowDown, Sparkles, MessageSquare, Mail } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export const FinalCta: React.FC = () => {
  const handleScrollToWork = () => {
    const workSection = document.getElementById('work');
    if (workSection) {
      workSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-white to-[#F1F5F9] border-t border-[#1267D3]/15">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Conversion Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 border-2 border-[#1267D3]/20 shadow-xl text-center relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-1/2 translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-b from-[#1267D3]/10 via-[#E8B735]/5 to-transparent rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5 text-[#E8B735]" />
              <span>Let's Build Together</span>
            </div>

            {/* Headline */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1267D3] font-hind mb-4 leading-tight">
              আপনার পরবর্তী Project নিয়ে কথা বলা যাক
            </h2>

            {/* 15-25 Words Bengali Supporting Copy */}
            <p className="text-base sm:text-lg text-[#4B2E9B] max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
              আপনার নতুন আইডিয়া বা বিজনেসের জন্য প্রফেশনাল ক্রিয়েটিভ সল্যুশন প্রয়োজন? সরাসরি WhatsApp-এ কথা বলে আজই শুরু করুন।
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              {/* Primary Gold CTA -> Direct WhatsApp */}
              <a
                href={PORTFOLIO_OWNER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#E8B735] hover:bg-[#D9A624] text-[#070A13] font-bold text-base shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4 fill-current text-[#070A13]" />
                <span>Project নিয়ে কথা বলুন</span>
              </a>

              {/* Secondary CTA -> Smooth Scroll to Portfolio */}
              <button
                onClick={handleScrollToWork}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white hover:bg-[#F8FAFC] text-[#1267D3] font-bold text-base border-2 border-[#1267D3] shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>Portfolio দেখুন</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Channel Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6 border-t border-[#1267D3]/15 text-xs sm:text-sm font-semibold text-[#4B2E9B]">
              <a
                href={PORTFOLIO_OWNER.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#1267D3] transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp: {PORTFOLIO_OWNER.whatsappNumber}</span>
              </a>

              <span className="text-[#1267D3]/30 hidden sm:inline">•</span>

              <a
                href={`mailto:${PORTFOLIO_OWNER.email}`}
                className="flex items-center gap-2 hover:text-[#1267D3] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1267D3]" />
                <span>Email: {PORTFOLIO_OWNER.email}</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
