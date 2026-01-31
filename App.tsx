
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PayoutTicker from './components/PayoutTicker';
import { CheckCircle2, X, AlertCircle, ArrowUpCircle } from 'lucide-react';

// Explicitly define component as React.FC to help TypeScript resolve JSX intrinsic elements
const App: React.FC = () => {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [modalStep, setModalStep] = useState<1 | 2>(1);
  const [highlightInstructions, setHighlightInstructions] = useState(false);

  const handleStartJobClick = () => {
    setModalStep(1);
    setShowConfirmation(true);
  };

  const handleConfirmStart = () => {
    setModalStep(2);
  };

  const handleBack = () => {
    setShowConfirmation(false);
    setHighlightInstructions(true);
    // Scroll to the instruction area (slightly offset for navbar)
    const heroElement = document.getElementById('instructions-container');
    if (heroElement) {
      const y = heroElement.getBoundingClientRect().top + window.scrollY - 140; // Adjust for navbar
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    // Turn off highlight after 3 seconds
    setTimeout(() => {
      setHighlightInstructions(false);
    }, 3000);
  };

  const logoImage = "data:image/jpeg;base64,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";

  return (
    <div className="min-h-screen relative bg-slate-50 pb-10">
      {/* Background Elements - Kept subtle, removed heavy blurs near header if requested */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1D4586]/5 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-[#E6911A]/5 rounded-full blur-[100px]"></div>
      </div>

      <Navbar />
      
      <main className="pt-28 md:pt-32 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-8 md:mb-10 relative">
          
          {/* Payout Ticker Inserted Here */}
          <PayoutTicker />

          {/* Header Text - Cleaned up, solid colors, smaller font size */}
          <div className="relative inline-block mb-6">
            <h1 className="relative text-3xl sm:text-4xl md:text-5xl font-black tracking-tight z-10 flex items-center justify-center gap-2 drop-shadow-sm font-sans">
              <span className="text-[#1D4586]">5 ደቂቃ</span>
              <span className="text-slate-300 font-light text-2xl sm:text-3xl">=</span>
              <span className="text-[#E6911A]">300 ብር</span>
              <span className="text-3xl sm:text-4xl">🔥</span>
            </h1>
          </div>

          <div className="relative inline-block w-full px-2">
             <p className="amharic-text text-slate-700 font-extrabold text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed px-6 py-3 rounded-2xl bg-white border border-slate-100 shadow-sm text-[#1D4586]">
              ስራውን ከመጀመርዎ በፊት ከታች ያለውን ቅደም ተከተል በደንብ ያንብቡት
            </p>
          </div>
        </div>

        <Hero onStartJob={handleStartJobClick} highlightInstructions={highlightInstructions} />
        
      </main>

      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity duration-300"
            onClick={() => setShowConfirmation(false)}
          ></div>
          
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl transform transition-all animate-in slide-in-from-bottom-10 sm:zoom-in-95 duration-300 overflow-hidden ring-1 ring-slate-900/5">
             
             {/* Close Button */}
             <button 
              onClick={() => setShowConfirmation(false)}
              className="absolute top-4 right-4 p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-8 flex flex-col items-center text-center">
              
              {modalStep === 1 ? (
                <>
                  <div className="mb-6 relative group">
                     <div className="absolute inset-0 bg-orange-100 rounded-full animate-ping opacity-25 duration-1000"></div>
                     <div className="w-24 h-24 bg-gradient-to-br from-orange-50 to-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-orange-100 relative z-10 transform transition-transform group-hover:scale-105 duration-300">
                        <AlertCircle className="w-12 h-12 text-[#E6911A]" />
                     </div>
                  </div>

                  <h3 className="amharic-text text-3xl font-black text-slate-800 mb-4 tracking-tight">
                    እርግጠኛ ኖት?
                  </h3>
                  
                  <p className="amharic-text text-slate-500 font-bold text-lg mb-8 leading-relaxed max-w-[280px] mx-auto">
                    ከላይ የተቀመጠውን መረጃ በደንብ አንብበው ተረድተዋል? ስራውን ለመጀመር ዝግጁ ኖት?
                  </p>
                  
                  <div className="flex flex-col gap-3 w-full">
                    {/* Green Button */}
                    <button 
                      onClick={handleConfirmStart}
                      className="w-full py-4 px-6 bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-2xl font-bold shadow-lg shadow-green-200 transition-all active:scale-95 flex items-center justify-center gap-3 group"
                    >
                      <div className="bg-white/20 p-1 rounded-full group-hover:bg-white/30 transition-colors">
                          <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <span className="amharic-text text-lg">አዎ፣ ገብቶኛል ልጀምር</span>
                    </button>

                    {/* Red Button */}
                    <button 
                      onClick={handleBack}
                      className="w-full py-4 px-6 bg-white border-2 border-red-100 hover:border-red-200 hover:bg-red-50 text-red-500 rounded-2xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2 group"
                    >
                       <ArrowUpCircle className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                      <span className="amharic-text">አላነበብኩትም</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Telegram Style UI */}
                  <div className="mb-6 relative group animate-in zoom-in duration-300">
                     <div className="absolute inset-0 bg-[#229ED9]/20 rounded-full animate-pulse opacity-50 duration-2000"></div>
                     <div className="w-24 h-24 bg-gradient-to-br from-[#229ED9]/10 to-white rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(34,158,217,0.15)] border border-[#229ED9]/20 relative z-10">
                        <span className="text-5xl">💰</span>
                     </div>
                  </div>

                  <h3 className="amharic-text text-2xl font-black text-slate-800 mb-4 tracking-tight">
                    ቀጣይ እርምጃ
                  </h3>
                  
                  <div className="bg-blue-50/50 p-5 rounded-2xl border border-blue-100 mb-8">
                    <p className="amharic-text text-slate-700 font-bold text-lg leading-relaxed">
                      "ከታች ባለው አካውንት በመግባት መጀመር እፈልጋለሁ በማለት ይላኩ እንዴት እንደሚከፈት የሚያሳይ Video እንልክልዎታለን።"
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-3 w-full">
                    <a 
                      href="#" 
                      onClick={(e) => e.preventDefault()}
                      className="w-full py-3 px-6 bg-[#229ED9] hover:bg-[#1e8dbf] text-white rounded-2xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-3"
                    >
                      <img src={logoImage} alt="Logo" className="w-9 h-9 rounded-full object-cover border-2 border-white/30" />
                      <span className="amharic-text text-lg">መልእክት ይላኩ</span>
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
