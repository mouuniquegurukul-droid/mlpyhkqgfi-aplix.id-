import React, { useState } from 'react';
import { FilterCategory, Project } from '../types';
import { FILTER_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import { ArtworkViewer } from './ArtworkViewer';
import { ArrowUpRight, Sparkles, CheckCircle } from 'lucide-react';

interface SelectedWorkProps {
  onSelectProject?: (project: Project) => void;
  onOpenLightbox?: (artwork: { src: string; title: string; caption?: string }) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({
  onSelectProject,
  onOpenLightbox,
}) => {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('সব');

  const filteredProjects =
    activeCategory === 'সব'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  const handleCaseStudyScroll = (projectId: string) => {
    const el = document.getElementById(`case-study-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      const caseStudiesSection = document.getElementById('case-studies');
      if (caseStudiesSection) {
        caseStudiesSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section id="work" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E8B735]" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            নির্বাচিত কাজ
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            Design, Video, Website ও Digital Marketing-এর নির্বাচিত কিছু project দেখুন।
          </p>
        </div>

        {/* Working Category Filter Bar */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10 lg:mb-12">
          {FILTER_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#1267D3] text-white shadow-md'
                    : 'bg-white text-[#4B2E9B] hover:text-[#1267D3] hover:bg-[#F1F5F9] border border-[#1267D3]/15'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Portfolio Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-[#1267D3]/15 shadow-sm card-shadow card-shadow-hover overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Artwork / Preview Visual */}
                <div className="p-4 bg-[#F1F5F9]/50 border-b border-[#1267D3]/10">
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
                    onOpenCaseStudy={() => {
                      if (onSelectProject) onSelectProject(project);
                      handleCaseStudyScroll(project.id);
                    }}
                  />
                </div>

                {/* Content Box */}
                <div className="p-6">
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#1267D3]/10 text-[#1267D3] font-mono text-[11px] font-bold">
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[#4B2E9B]/60 font-medium">
                      {project.code}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-[#1267D3] font-hind mb-2 leading-snug">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-[#4B2E9B] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Goal & Deliverables */}
                  <div className="space-y-1.5 mb-4 text-xs text-[#4B2E9B]">
                    <div className="flex items-start gap-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#1267D3] shrink-0 mt-0.5" />
                      <span><strong>লক্ষ্য:</strong> {project.goal}</span>
                    </div>
                  </div>

                  {/* Tools Used Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tools.slice(0, 3).map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#F1F5F9] text-[#4B2E9B] text-[10px] font-mono font-medium border border-[#1267D3]/10"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Action Strip */}
              <div className="p-4 bg-[#F8FAFC] border-t border-[#1267D3]/10 flex items-center justify-between">
                <button
                  onClick={() => handleCaseStudyScroll(project.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1267D3] hover:text-[#4B2E9B] transition-colors cursor-pointer"
                >
                  <span>কেস স্টাডি দেখুন</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
