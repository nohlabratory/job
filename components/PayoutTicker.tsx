
import React, { useState, useEffect } from 'react';
import { Banknote } from 'lucide-react';

const PayoutTicker: React.FC = () => {
  const [data, setData] = useState({ ticket: "1000***9893", amount: 3300 });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const generateData = () => {
      const randomAccountLast4 = Math.floor(Math.random() * 9000) + 1000;
      const randomStep = Math.floor(Math.random() * 30); 
      const randomAmount = 3000 + (randomStep * 300);
      return {
        ticket: `1000***${randomAccountLast4}`,
        amount: randomAmount
      };
    };

    const interval = setInterval(() => {
      setIsExiting(true); // Trigger exit animation

      setTimeout(() => {
        setData(generateData());
        setIsExiting(false); // Trigger enter animation (new data)
      }, 800); // Wait for exit animation to complete (match css duration)
      
    }, 5000); 

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center w-full mb-8 px-4">
      <style>{`
        @keyframes contentSlideOut {
          0% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
          100% { opacity: 0; transform: translateY(-20px) scale(0.95); filter: blur(8px); }
        }
        @keyframes contentSlideIn {
          0% { opacity: 0; transform: translateY(20px) scale(0.95); filter: blur(8px); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
        }
        .animate-out {
          animation: contentSlideOut 0.8s cubic-bezier(0.65, 0, 0.35, 1) forwards;
        }
        .animate-in {
          animation: contentSlideIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

      <div className="bg-white border border-blue-200 rounded-2xl px-6 sm:px-8 py-3 flex items-center justify-between gap-4 shadow-xl shadow-blue-100/40 relative overflow-hidden w-full max-w-2xl ring-1 ring-blue-50">
        
        {/* Glossy Background Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white via-transparent to-blue-50/40 pointer-events-none"></div>

        {/* Content Container - Wraps everything to animate together smoothly */}
        <div className={`flex items-center justify-between w-full relative z-10 ${isExiting ? 'animate-out' : 'animate-in'}`}>
            
            <div className="flex items-center gap-4">
                <div className="flex relative items-center justify-center w-12 h-12 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200 flex-shrink-0">
                   <Banknote className="w-6 h-6" />
                   <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                
                <div className="flex flex-col items-start">
                    <div className="flex items-center gap-2 mb-1">
                         <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">Recent Payout</span>
                    </div>
                    
                    <span className="text-lg sm:text-xl font-black text-slate-800 font-mono tracking-tight">
                        {data.ticket}
                    </span>
                </div>
            </div>

            <div className="flex items-center">
                <span className="text-lg sm:text-xl font-black text-blue-600 whitespace-nowrap drop-shadow-sm bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">
                    {data.amount.toLocaleString()} ETB
                </span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PayoutTicker;
