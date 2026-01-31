
import React from 'react';
import { ShieldCheck, Wallet, Smartphone, LogOut, ArrowRight, ArrowDown, Clock } from 'lucide-react';

interface HeroProps {
  onStartJob: () => void;
  highlightInstructions?: boolean;
}

// Explicitly define component as React.FC to help TypeScript resolve JSX intrinsic elements
const Hero: React.FC<HeroProps> = ({ onStartJob, highlightInstructions = false }) => {
  const instructions = [
    {
      text: "ስራው ስልካችሁን በመጠቀም እኛ በምንልክላችሁ Name, Password እና Gmail Adress G-mail አካውንት መክፈት ነው።",
      icon: <Smartphone className="w-6 h-6 text-[#1D4586] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110" />,
    },
    {
      text: "ስልካችሁም ላይ ሆነ አካውንታችሁ ላይ ምንም ችግር አያመጣም፣ ከፍታችሁ ከጨረሳችሁ በኋላ Logout አድርጋችሁ መውጣት ትችላላችሁ።",
      icon: <LogOut className="w-6 h-6 text-[#1D4586] transition-transform duration-500 group-hover:translate-x-1 group-hover:text-red-500" />,
    },
    {
      text: "አንድ G-mail Account ስትከፍቱ 300 ብር ተከፋይ ትሆናላችሁ፣ እስከ ፈለጋችሁት መጠን ድረስ መክፈት ትችላላችሁ።",
      icon: <Wallet className="w-6 h-6 text-[#E6911A] transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-12" />,
      highlight: true
    },
    {
      text: "በቀን 2-5 Account መክፈት ትችላላችሁ። ነገር ግን Google ብዙ ጊዜ ተደጋጋሚ አካውንት ስትከፍቱ ሊያስቸግር ስለሚችል 1 አካውንት ከከፈታችሁ በኋላ ከ30 ደቂቃ - 1 ሰዓት ብትቆዩ እና በተጨማሪ አዲስ Account በከፈታችሁ ቁጥር Mobile Data አጥፍታችሁ ድጋሜ በማብራት ብትከፍቱ በብዛት ያለ ምንም ማስቸገር መክፈት ትችላላችሁ።",
      icon: <Clock className="w-6 h-6 text-[#1D4586] transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-110" />,
    },
    {
      text: "ክፍያ በማንኛውም የኢትዮጵያ ባንክም ሆነ በMobile Banking ማለትም በቴሌ ብር እና M-pesa ጭምር መቀበል የምትችሉ ሲሆን፣ ዝቅተኛ ማውጣት የምትችሉት የገንዘብ መጠን 3000 ብር ነው።",
      icon: <ShieldCheck className="w-6 h-6 text-[#1D4586] transition-transform duration-500 group-hover:scale-110 group-hover:text-green-600" />,
    }
  ];

  return (
    <div id="instructions-container" className="w-full max-w-4xl mx-auto py-4 relative">
       {/* Animated Arrow when highlighted */}
       {highlightInstructions && (
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="bg-[#E6911A] text-white px-4 py-2 rounded-full font-bold shadow-lg flex items-center gap-2 mb-2">
            <span className="amharic-text">እዚህ ጋር ያንብቡ</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>
      )}

      <div className={`bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100 transition-all duration-500 relative ${
        highlightInstructions 
          ? 'ring-4 ring-[#E6911A]/60 ring-offset-4 scale-[1.02] shadow-[0_0_50px_rgba(230,145,26,0.3)] z-10' 
          : ''
      }`}>
        
        {/* Glow overlay effect inside */}
        {highlightInstructions && (
          <div className="absolute inset-0 bg-[#E6911A]/5 animate-pulse pointer-events-none z-0"></div>
        )}

        <div className="p-6 md:p-8 relative z-10">
          <div className="space-y-4">
            {instructions.map((item, index) => (
              <div 
                key={index} 
                className={`group flex gap-5 p-5 rounded-2xl transition-all duration-300 border hover:shadow-lg hover:-translate-y-1 ${
                    item.highlight 
                    ? 'bg-green-100 border-green-200 ring-2 ring-green-200 hover:bg-green-100' 
                    : 'border-transparent hover:bg-slate-50 hover:border-slate-200'
                }`}
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center border border-slate-100 transition-colors duration-300 ${item.highlight ? 'shadow-green-100 border-green-100' : 'group-hover:border-blue-200 group-hover:shadow-blue-100'}`}>
                  {item.icon}
                </div>
                <p className={`amharic-text text-base md:text-lg leading-tight flex-grow ${
                    item.highlight 
                    ? 'font-black text-green-950' 
                    : 'font-bold text-slate-800'
                }`}>
                  <span className={`inline-block transform transition-transform duration-300 group-hover:scale-125 mr-2 ${item.highlight ? 'text-green-600' : 'text-[#E6911A]'}`}>
                    {item.highlight ? '💸' : '✅'}
                  </span>
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 text-center flex flex-col items-center">
            <p className="amharic-text text-base md:text-lg font-bold text-[#1D4586] mb-6 leading-relaxed max-w-2xl mx-auto">
              ✅ ለመጀመር ካሰባችሁ አሁኑኑ ከታች ያለውን Button በመጫን ወደ ስራ መግባት ትችላላችሁ።
            </p>
            
            <button 
              onClick={onStartJob}
              className="group relative inline-flex items-center gap-3 bg-[#1D4586] hover:bg-[#163a72] text-white px-12 py-5 rounded-2xl text-xl font-extrabold shadow-lg shadow-blue-200 transition-all active:scale-95 hover:-translate-y-1 w-full sm:w-auto justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
              <span className="amharic-text tracking-wide relative z-10">ስራውን ጀምር</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>
            
            <p className="mt-6 text-slate-400 text-xs font-medium flex items-center gap-1">
               <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Join 10,000+ active users in Ethiopia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
