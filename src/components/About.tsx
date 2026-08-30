import React from 'react';
import { Sparkles, Brain, Code2, Rocket, Award, CheckCircle } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: <Brain className="w-5 h-5 text-[#1267D3]" />,
      title: 'AI + Human Craft',
      bengaliTitle: 'এআই ও সূক্ষ্ম ডিজাইনের মেলবন্ধন',
      desc: 'শুধু এআই জেনারেশন নয়, অভিজ্ঞ হিউম্যান ডিজাইনের ছোঁয়ায় প্রতিটি কাজ হয় নিখুঁত ও প্রফেশনাল।',
    },
    {
      icon: <Sparkles className="w-5 h-5 text-[#E8B735]" />,
      title: 'Visual Impact',
      bengaliTitle: 'উচ্চমানের ভিজ্যুয়াল ইমপ্যাক্ট',
      desc: 'বিজ্ঞাপনী পোস্টার ও ভিডিওর মাধ্যমে দর্শকের প্রথম দেখাতেই ব্র্যান্ডের বিশ্বাসযোগ্যতা তৈরি।',
    },
    {
      icon: <Code2 className="w-5 h-5 text-[#1267D3]" />,
      title: 'Modern Web Performance',
      bengaliTitle: 'দ্রুতগতির রেসপনসিভ ওয়েবসাইট',
      desc: 'ক্লিন কোড ও আধুনিক প্রযুক্তিতে তৈরি ওয়েবসাইট যা সব ডিভাইসে স্মুথ অভিজ্ঞতা প্রদান করে।',
    },
    {
      icon: <Rocket className="w-5 h-5 text-[#4B2E9B]" />,
      title: 'Conversion Focus',
      bengaliTitle: 'কনভার্শন ও রেজাল্ট-ওরিয়েন্টেড',
      desc: 'ডিজিটাল মার্কেটিং ও স্ট্র্যাটেজির সমন্বয়ে ভিজিটরকে সরাসরি এনকোয়ারিতে রূপান্তর।',
    },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] border-y border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Introduction</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind">
            আমার সম্পর্কে
          </h2>
        </div>

        {/* 2-Column About Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: 85-Word Narrative */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow">
            <h3 className="text-xl sm:text-2xl font-bold text-[#1267D3] font-hind mb-4">
              AI সৃজনশীলতা ও আধুনিক ডিজিটাল এক্সিকিউশনের মেলবন্ধন
            </h3>
            
            {/* 70-100 Words Bengali Bio */}
            <p className="text-[#4B2E9B] leading-relaxed text-base sm:text-lg mb-6 font-normal">
              {PORTFOLIO_OWNER.aboutLong}
            </p>

            {/* Quick Summary Highlights */}
            <div className="space-y-3 pt-4 border-t border-[#1267D3]/15">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#4B2E9B]">
                <CheckCircle className="w-4 h-4 text-[#1267D3] shrink-0" />
                <span>ব্যবসায়িক লক্ষ্যের সাথে সামঞ্জস্যপূর্ণ ভিজ্যুয়াল ডেলিভারি</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#4B2E9B]">
                <CheckCircle className="w-4 h-4 text-[#1267D3] shrink-0" />
                <span>আন্তর্জাতিক স্ট্যান্ডার্ডের প্রম্পট আর্কিটেকচার ও এডিটিং</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#4B2E9B]">
                <CheckCircle className="w-4 h-4 text-[#1267D3] shrink-0" />
                <span>সরাসরি এবং স্বচ্ছ প্রজেক্ট কমিউনিকেশন</span>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Core Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow card-shadow-hover flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] border border-[#1267D3]/20 flex items-center justify-center mb-4">
                  {pillar.icon}
                </div>
                <h4 className="text-base font-bold text-[#1267D3] font-hind mb-1">
                  {pillar.bengaliTitle}
                </h4>
                <span className="text-[11px] font-mono text-[#1267D3]/70 font-semibold mb-2 block">
                  {pillar.title}
                </span>
                <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
