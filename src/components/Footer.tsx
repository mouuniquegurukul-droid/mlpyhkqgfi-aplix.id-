import React from 'react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';
import { MessageSquare, Mail, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'হোম', href: '#home' },
    { label: 'আমার সম্পর্কে', href: '#about' },
    { label: 'সার্ভিস', href: '#services' },
    { label: 'নির্বাচিত কাজ', href: '#work' },
    { label: 'কেস স্টাডি', href: '#case-studies' },
    { label: 'প্রসেস', href: '#process' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <footer className="bg-white border-t border-[#1267D3]/15 py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-[#1267D3]/10">
          
          {/* Brand & Summary (Col-5) */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1267D3] to-[#4B2E9B] flex items-center justify-center text-white font-bold text-sm shadow-sm">
                MS
              </div>
              <div>
                <span className="font-bold text-lg text-[#1267D3] font-hind leading-tight block">
                  {PORTFOLIO_OWNER.name}
                </span>
                <span className="text-[11px] font-mono text-[#4B2E9B]/70">
                  AI Creative Professional
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed max-w-sm">
              AI Graphic Design, AI Video Making, আধুনিক Website এবং Digital Marketing-এর সমন্বিত প্রফেশনাল সল্যুশন।
            </p>
          </div>

          {/* Quick Links (Col-4) */}
          <div className="md:col-span-4">
            <span className="text-xs font-mono font-bold text-[#1267D3] uppercase tracking-wider block mb-3">
              Navigation
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#4B2E9B] hover:text-[#1267D3] transition-colors py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Direct Channels (Col-3) */}
          <div className="md:col-span-3 space-y-2.5">
            <span className="text-xs font-mono font-bold text-[#1267D3] uppercase tracking-wider block mb-3">
              Direct Contact
            </span>
            <a
              href={PORTFOLIO_OWNER.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs sm:text-sm text-[#4B2E9B] hover:text-[#1267D3] transition-colors"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>WhatsApp: {PORTFOLIO_OWNER.whatsappNumber}</span>
            </a>
            <a
              href={`mailto:${PORTFOLIO_OWNER.email}`}
              className="flex items-center gap-2 text-xs sm:text-sm text-[#4B2E9B] hover:text-[#1267D3] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#1267D3] shrink-0" />
              <span>Email: {PORTFOLIO_OWNER.email}</span>
            </a>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4B2E9B]/80 font-mono">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_OWNER.name}. All Rights Reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 font-hind text-xs">
              Crafted with AI & Human Care
            </span>
            <button
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#1267D3] text-[#4B2E9B] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
