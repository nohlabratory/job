
import React from 'react';
import { Play, Info } from 'lucide-react';

const VideoSection: React.FC = () => {
  return (
    <section id="tutorial-video" className="w-full max-w-4xl mx-auto py-8 px-4">
      <div className="text-center mb-6">
        <h2 className="amharic-text text-2xl md:text-3xl font-extrabold text-[#1D4586] mb-2">
          የስራውን ሂደት የሚያሳይ ቪዲዮ
        </h2>
        <p className="amharic-text text-slate-500 font-bold text-sm md:text-base">
          እንዴት መስራት እንደሚችሉ ደረጃ በደረጃ ይማሩ
        </p>
      </div>

      <div className="relative group rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-video bg-slate-900">
        {/* Placeholder for Video - In a real app, replace this div with an <iframe> or <video> tag */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          
          {/* Play Button Overlay */}
          <button className="relative z-10 w-20 h-20 bg-[#E6911A] rounded-full flex items-center justify-center shadow-2xl shadow-orange-500/40 transform transition-transform group-hover:scale-110 active:scale-95">
            <Play className="w-10 h-10 text-white fill-current ml-1" />
          </button>

          {/* Video Metadata Mockup */}
          <div className="absolute bottom-6 left-6 text-white z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase">Tutorial</span>
              <span className="text-sm font-medium text-slate-300">5:24 min</span>
            </div>
            <h3 className="amharic-text font-bold text-lg">G-mail አካውንት አከፋፈት መመሪያ</h3>
          </div>
        </div>

        {/* This is where you would put the actual video iframe */}
        {/* <iframe 
            className="absolute inset-0 w-full h-full"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID" 
            title="Tutorial Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
        ></iframe> */}
      </div>

      <div className="mt-6 flex items-start gap-3 p-4 bg-blue-50 rounded-2xl border border-blue-100">
        <Info className="w-5 h-5 text-[#1D4586] mt-0.5 flex-shrink-0" />
        <p className="amharic-text text-sm font-bold text-[#1D4586] leading-snug">
          ማሳሰቢያ፡ ቪዲዮውን እስከመጨረሻው መመልከትዎን እርግጠኛ ይሁኑ፤ ስራውን በትክክል ለመስራት ይረዳዎታል።
        </p>
      </div>
    </section>
  );
};

export default VideoSection;
