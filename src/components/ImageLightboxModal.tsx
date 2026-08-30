import React from 'react';
import { X, ZoomIn, ExternalLink } from 'lucide-react';

interface ImageLightboxModalProps {
  artwork: {
    src: string;
    title: string;
    caption?: string;
  } | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({ artwork, onClose }) => {
  if (!artwork) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Container */}
      <div className="relative z-10 max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-b border-[#1267D3]/15 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base sm:text-lg text-[#1267D3] font-hind">
              {artwork.title}
            </h3>
            {artwork.caption && (
              <p className="text-xs text-[#4B2E9B] mt-0.5 line-clamp-1">
                {artwork.caption}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white hover:bg-[#F1F5F9] text-[#4B2E9B] hover:text-[#1267D3] border border-[#1267D3]/15 transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Display Area */}
        <div className="p-4 sm:p-6 flex items-center justify-center bg-[#070A13] overflow-auto max-h-[calc(90vh-130px)]">
          <img
            src={artwork.src}
            alt={artwork.title}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
          />
        </div>

        {/* Footer */}
        <div className="p-3.5 bg-[#F8FAFC] border-t border-[#1267D3]/15 flex items-center justify-between text-xs text-[#4B2E9B]">
          <span className="font-mono text-[11px]">Original Spec Visual Display</span>
          <a
            href={artwork.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#1267D3] hover:text-[#4B2E9B] font-bold"
          >
            <span>Open in Full Screen</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};
