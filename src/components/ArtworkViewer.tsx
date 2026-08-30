import React, { useState } from 'react';
import { ArrowUpRight, ZoomIn, ImageOff } from 'lucide-react';

export interface ArtworkViewerProps {
  type: 'vedix' | 'nivea' | 'mamaearth' | 'custom';
  variant?: 'master' | 'detail' | 'typography' | 'carton' | 'tube';
  aspectRatio?: 'portrait' | 'square' | 'landscape';
  imageSrc?: string;
  interactive?: boolean;
  className?: string;
  showOverlayButton?: boolean;
  onOpenCaseStudy?: () => void;
  onOpenLightbox?: () => void;
}

// Direct authentic GitHub repository mapping
const ASSET_MAP: Record<string, string> = {
  vedix: 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_00000000d32071faa93f5ef3caaf1c47.png',
  nivea: 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_00000000c86871fdb49ae03934ab2f4f.png',
  mamaearth: 'https://raw.githubusercontent.com/mouuniquegurukul-droid/Images/main/file_0000000031fc7209bb5d3238fb9abbe1.png',
};

export const ArtworkViewer: React.FC<ArtworkViewerProps> = ({
  type,
  variant = 'master',
  aspectRatio,
  imageSrc,
  interactive = true,
  className = '',
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const finalImageSrc = imageSrc || ASSET_MAP[type] || ASSET_MAP.vedix;

  const handleClick = () => {
    if (onOpenLightbox) {
      onOpenLightbox();
    } else if (onOpenCaseStudy) {
      onOpenCaseStudy();
    }
  };

  // Determine computed aspect ratio style based on prop or asset
  let computedAspectRatio = '2/3'; // Default portrait (Vedix)
  let bgGradient = 'from-[#02140D] to-[#010604]';
  let borderColor = 'border-[#E8B735]/40';
  let badgeColor = 'bg-[#E8B735] text-[#02140D]';
  let projectLabel = 'Vedix Ayurvedic Campaign Artwork';

  if (
    type === 'nivea' || 
    aspectRatio === 'square' || 
    finalImageSrc.includes('773c72098042aa58633bb5be') || 
    finalImageSrc.includes('c86871fdb49ae03934ab2f4f')
  ) {
    computedAspectRatio = '1/1'; // 1:1 Square
    bgGradient = 'from-[#C2D9F5]/20 to-[#FFFFFF]/5';
    borderColor = 'border-[#1267D3]/40';
    badgeColor = 'bg-[#002E6E] text-white';
    projectLabel = type === 'nivea' ? 'NIVEA Bengali Campaign Artwork' : 'Vedix Campaign Artwork';
  } else if (
    type === 'mamaearth' || 
    aspectRatio === 'landscape' || 
    finalImageSrc.includes('31fc7209bb5d3238fb9abbe1')
  ) {
    computedAspectRatio = '3/2'; // 3:2 Landscape
    bgGradient = 'from-[#10B981]/15 to-[#062D1D]/20';
    borderColor = 'border-[#10B981]/40';
    badgeColor = 'bg-[#0F4229] text-white';
    projectLabel = 'Mamaearth Packaging Dieline Artwork';
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-[#03070B] select-none border ${borderColor} shadow-2xl transition-all duration-300 group ${className} ${
        interactive ? 'cursor-pointer' : ''
      }`}
      style={{ aspectRatio: computedAspectRatio }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={interactive ? handleClick : undefined}
    >
      {/* Background container glow */}
      <div className={`absolute inset-0 bg-gradient-to-b ${bgGradient} opacity-30 pointer-events-none`} />

      {/* Loading Skeleton */}
      {!imgLoaded && !imgError && (
        <div className="absolute inset-0 bg-[#070A13] animate-pulse flex flex-col items-center justify-center gap-2">
          <div className="w-8 h-8 rounded-full border-2 border-[#1267D3]/40 border-t-[#E8B735] animate-spin" />
          <span className="text-[10px] font-mono text-[#94A3B8]">Loading original artwork...</span>
        </div>
      )}

      {/* Neutral Error Fallback (No placeholder or fake images) */}
      {imgError && (
        <div className="absolute inset-0 bg-[#090E1F] flex flex-col items-center justify-center p-4 text-center">
          <ImageOff className="w-8 h-8 text-[#94A3B8] mb-2" />
          <span className="text-xs font-mono text-[#CBD5E1] font-semibold">{projectLabel}</span>
          <span className="text-[11px] font-mono text-[#94A3B8] mt-1">Unable to load image source</span>
        </div>
      )}

      {/* The Authentic Real GitHub Image Asset */}
      {!imgError && (
        <img
          src={finalImageSrc}
          alt={projectLabel}
          referrerPolicy="no-referrer"
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => {
            setImgLoaded(true);
            setImgError(true);
          }}
          className={`w-full h-full object-contain transition-all duration-500 ease-out group-hover:scale-[1.01] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      {/* Subtle Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Floating Action Trigger Badge */}
      {interactive && (
        <div
          className={`absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 px-3 py-1 rounded-full ${badgeColor} text-[11px] font-mono font-bold shadow-xl transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
        >
          <ZoomIn className="w-3.5 h-3.5" />
          <span>VIEW ARTWORK</span>
          <ArrowUpRight className="w-3 h-3 ml-0.5" />
        </div>
      )}
    </div>
  );
};
