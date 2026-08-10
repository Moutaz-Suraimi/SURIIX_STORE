import React from 'react';
import { Globe, ChevronDown, ChevronRight, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FloatingNavbar() {
  const navLinks = [
    { label: 'Home', isDropdown: false },
    { label: 'Diensten', isDropdown: true },
    { label: 'Portfolio', isDropdown: false },
    { label: 'Over Ons', isDropdown: false },
    { label: 'Blog', isDropdown: false },
    { label: 'Contact', isDropdown: false },
  ];

  return (
    <div className="w-full fixed top-6 inset-x-0 z-50 px-4 flex justify-center">
      {/* Outer Glass Container */}
      <nav className="flex items-center justify-between p-2 w-full max-w-6xl rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl shadow-indigo-500/10">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-3 pl-4">
          <div className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30">
            <Layers className="w-5 h-5" />
          </div>
          <span className="text-white font-bold tracking-widest text-sm uppercase">
            SURIIX
          </span>
        </div>

        {/* Center: Inner Glass Pill with Links */}
        <div className="hidden md:flex items-center gap-8 px-8 py-3 rounded-full bg-white/5 border border-white/5 shadow-inner">
          {navLinks.map((link, idx) => (
            <button
              key={idx}
              className="flex items-center gap-1.5 text-[13px] font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
              {link.isDropdown && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
            </button>
          ))}
        </div>

        {/* Right: Language Toggle & CTA */}
        <div className="flex items-center gap-3">
          {/* Language Selector: NL changed to AR */}
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-slate-200 text-[13px] font-semibold transition-all">
            <Globe className="w-4 h-4 opacity-80" />
            AR
            <ChevronDown className="w-3.5 h-3.5 opacity-70" />
          </button>

          {/* Primary CTA */}
          <Link
            to="/contact"
            className="hidden sm:flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#8b5cf6] hover:bg-[#7c3aed] text-white text-[13px] font-bold shadow-lg shadow-[#8b5cf6]/30 transition-all border border-[#a78bfa]/30 group"
          >
            Offerte Aanvragen
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
