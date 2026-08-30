import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, ShieldCheck, Film, CheckCircle2, Award, ExternalLink } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../data/portfolioData';

export const ProjectProof: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleMuteToggle = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (!videoRef.current) return;
    videoRef.current.currentTime = time;
    setCurrentTime(time);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const proofPoints = [
    {
      title: 'Cinematic AI Video Stream',
      desc: 'লাইভ ক্লাউডিনারি সিডিএন থেকে ব্রডকাস্ট কোয়ালিটির 16:9 কমার্শিয়াল ভিডিও বিজ্ঞাপন।',
      type: 'Video Deliverable',
    },
    {
      title: 'Ultra-HD Botanical Skincare Art',
      desc: 'বেদিক্স এবং নিভিয়া প্রজেক্টের জন্য নিখুঁত টাইপোগ্রাফি ও লেয়ার আইসোলেশন স্পেক্স।',
      type: 'Graphic Master',
    },
    {
      title: 'Full Packaging Dieline Architecture',
      desc: 'মামাআর্থ ৩:২ ল্যান্ডস্কেপ প্যাকেজিং ও কার্টন ডাইলাইন ব্লুপ্রিন্ট লেআউট।',
      type: 'Packaging Spec',
    },
    {
      title: 'Production React Frontend Suite',
      desc: 'আধুনিক রিঅ্যাক্ট ১৯, টাইপস্ক্রিপ্ট ও টেলউইন্ড ভিত্তিক সিঙ্গেল-পেজ রেসপনসিভ আর্কিটেকচার।',
      type: 'Web Engineering',
    },
  ];

  return (
    <section id="proof" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t border-[#1267D3]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1267D3]/10 border border-[#1267D3]/20 text-[#1267D3] text-xs font-semibold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E8B735]" />
            <span>Verified Work Evidence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1267D3] font-hind mb-3">
            কাজের প্রমাণ
          </h2>
          <p className="text-base sm:text-lg text-[#4B2E9B]">
            বাস্তব ভিডিও স্ট্রিম, হাই-রেজোলিউশন আর্টওয়ার্ক এবং লাইভ ডেলিভারেবলের স্বচ্ছ প্রমাণ।
          </p>
        </div>

        {/* 2-Column Proof Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column (Col-7): Cloudinary Video Player Showcase */}
          <div className="lg:col-span-7">
            <div className="bg-white p-3 sm:p-4 rounded-3xl border border-[#1267D3]/20 shadow-xl overflow-hidden">
              
              <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-[#1267D3]/10">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#1267D3]" />
                  <span className="text-xs font-mono font-bold text-[#1267D3]">
                    COMMERCIAL_VIDEO_BROADCAST_STREAM
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-mono font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  HD 1080p Stream
                </span>
              </div>

              {/* Video Player Container */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black shadow-inner group">
                <video
                  ref={videoRef}
                  src={PORTFOLIO_OWNER.videoShowcaseUrl}
                  preload="metadata"
                  playsInline
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={handlePlayPause}
                  className="w-full h-full object-contain cursor-pointer"
                />

                {/* Big Center Play Trigger (when paused) */}
                {!isPlaying && (
                  <button
                    onClick={handlePlayPause}
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#E8B735] hover:bg-[#D9A624] text-[#070A13] flex items-center justify-center shadow-2xl transition-all transform hover:scale-110 z-20 cursor-pointer"
                    aria-label="Play Video"
                  >
                    <Play className="w-7 h-7 fill-current ml-1" />
                  </button>
                )}

                {/* Video Controls Bar */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3 flex flex-col gap-2 opacity-95 group-hover:opacity-100 transition-opacity">
                  {/* Progress Bar */}
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-white/30 accent-[#E8B735] rounded-lg appearance-none cursor-pointer"
                  />

                  <div className="flex items-center justify-between text-white text-xs font-mono">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handlePlayPause}
                        className="hover:text-[#E8B735] transition-colors cursor-pointer"
                      >
                        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                      </button>

                      <button
                        onClick={handleMuteToggle}
                        className="hover:text-[#E8B735] transition-colors cursor-pointer"
                      >
                        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                      </button>

                      <span>
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <button
                      onClick={handleFullscreen}
                      className="hover:text-[#E8B735] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>

          {/* Right Column (Col-5): Real Deliverable Proof Points */}
          <div className="lg:col-span-5 space-y-4">
            <div className="mb-2">
              <h3 className="text-xl font-bold text-[#1267D3] font-hind mb-1">
                প্রকৃত কাজের নমুনা ও ডেলিভারেবলস
              </h3>
              <p className="text-xs sm:text-sm text-[#4B2E9B]">
                কোনো কাল্পনিক রিভিউ নয়—প্রতিটি কাজের পেছনে রয়েছে বাস্তব আর্টওয়ার্ক, ভিডিও এবং কোডিং প্রমাণ।
              </p>
            </div>

            <div className="space-y-3">
              {proofPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-white p-4 rounded-2xl border border-[#1267D3]/15 shadow-sm flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#1267D3]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4 text-[#1267D3]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h4 className="text-sm font-bold text-[#1267D3] font-hind">
                        {pt.title}
                      </h4>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F1F5F9] text-[#4B2E9B]">
                        {pt.type}
                      </span>
                    </div>
                    <p className="text-xs text-[#4B2E9B] leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <div className="p-3.5 rounded-xl bg-[#1267D3]/5 border border-[#1267D3]/15 text-xs text-[#4B2E9B] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#1267D3] shrink-0" />
                <span>
                  প্রজেক্টের সম্পূর্ণ হাই-রেজোলিউশন সোর্স ও ভিডিও প্রিভিউ দেখতে সরাসরি যোগাযোগ করুন।
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
