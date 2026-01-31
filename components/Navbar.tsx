
import React from 'react';
import { Globe, Briefcase } from 'lucide-react';

// Explicitly define component as React.FC to help TypeScript resolve JSX intrinsic elements
const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 h-24 bg-white/95 backdrop-blur-md border-b border-slate-100 z-50 flex items-center px-6 md:px-12">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-4 cursor-pointer group py-2">
          <div className="relative h-14 flex-shrink-0 flex items-center justify-center">
            <div className="w-14 h-14 bg-blue-50/50 rounded-xl flex items-center justify-center border border-blue-100 shadow-sm transition-transform group-hover:scale-105">
              <Briefcase className="w-7 h-7 text-[#1D4586]" />
            </div>
          </div>
          
          <div className="flex flex-col justify-center">
            <div className="flex items-baseline text-3xl font-bold tracking-tight leading-none">
              <span className="text-[#1D4586] font-extrabold">Ethio</span>
              <span className="text-[#E6911A] font-medium ml-1">Job</span>
            </div>
            <span className="text-[11px] text-[#1D4586] font-semibold tracking-tight mt-1 whitespace-nowrap">
              Gateway to Online Jobs
            </span>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="hidden lg:flex items-center gap-10 text-sm font-bold text-slate-600">
          <a href="#" className="hover:text-[#1D4586] transition-colors relative group/link">
            Find Jobs
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1D4586] transition-all group-hover/link:w-full"></span>
          </a>
          <a href="#" className="hover:text-[#1D4586] transition-colors relative group/link">
            Instructors
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1D4586] transition-all group-hover/link:w-full"></span>
          </a>
          <a href="#" className="hover:text-[#1D4586] transition-colors relative group/link">
            Resources
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1D4586] transition-all group-hover/link:w-full"></span>
          </a>
          <a href="#" className="hover:text-[#1D4586] transition-colors relative group/link">
            About Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#1D4586] transition-all group-hover/link:w-full"></span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <button className="hidden sm:flex items-center gap-2 text-sm font-bold text-slate-700 hover:text-[#1D4586] transition-colors">
            <Globe className="w-4 h-4 text-[#1D4586]" />
            <span>EN</span>
          </button>
          <a 
            href="https://t.me/+oiANaSMMVzFiMTBk" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#E6911A] hover:bg-[#cf8216] text-white px-10 py-3.5 rounded-xl text-sm font-extrabold shadow-xl shadow-orange-200/50 transition-all active:scale-95 hover:-translate-y-0.5 flex items-center justify-center"
          >
            Join Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
