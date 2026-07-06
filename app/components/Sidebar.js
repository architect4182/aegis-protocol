"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Sidebar({ activeSection, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const sections = [
    { id: "sec-hero", num: "01", title: "AEGIS", subtitle: "Opening" },
    { id: "sec-burn", type: "interstitial", title: "World Starts Burning" },
    { id: "sec-pyron", num: "02", title: "PYRON", subtitle: "The Flame" },
    { id: "sec-storm", type: "interstitial", title: "Storm Begins" },
    { id: "sec-voltara", num: "03", title: "VOLTARA", subtitle: "The Storm" },
    { id: "sec-night", type: "interstitial", title: "Night Falls" },
    { id: "sec-nightshade", num: "04", title: "NIGHTSHADE", subtitle: "The Shadow" },
    { id: "sec-hope", type: "interstitial", title: "Aurora Restores Hope" },
    { id: "sec-aurora", num: "05", title: "AURORA", subtitle: "The Light" },
    { id: "sec-void", type: "interstitial", title: "Void Appears" },
    { id: "sec-unite", type: "interstitial", title: "Heroes Unite" },
    { id: "sec-battle", num: "06", title: "FINAL BATTLE", subtitle: "The War" },
    { id: "sec-silence", type: "interstitial", title: "Silence" },
    { id: "sec-aftermath", num: "07", title: "AFTERMATH", subtitle: "Hope Restored" },
    { id: "sec-initiative", num: "08", title: "AEGIS INITIATIVE", subtitle: "Join Us" },
  ];

  return (
    <>
      {/* Mobile Overlay Backdrop */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-30 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside 
        className={`bg-[#05060a] border-r border-white/5 flex flex-col p-8 flex-shrink-0 h-full z-40 transition-transform duration-300 
          w-[250px] lg:w-[200px] 
          ${isMobileMenuOpen ? "fixed inset-y-0 left-0 translate-x-0" : "fixed -translate-x-full lg:relative lg:translate-x-0"}`}
      >
      <div className="mb-12 flex items-center gap-2">
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
          <path d="M12 2L2 22h20L12 2z" />
          <path d="M12 8l-6 10h12l-6-10z" />
        </svg>
        <div className="font-bold tracking-widest text-sm leading-tight uppercase">
          AEGIS
          <span className="block text-[10px] tracking-[3px] text-gray-500">PROTOCOL</span>
        </div>
      </div>

      <div className="flex-grow flex flex-col gap-6 relative overflow-y-auto no-scrollbar">
        {/* Vertical line */}
        <div className="absolute left-[3px] top-0 bottom-0 w-[1px] bg-white/10" />

        {sections.map((sec) => (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex flex-col relative pl-6 transition-colors duration-300 ${
              sec.type === 'interstitial' ? 'py-1' : ''
            } ${
              activeSection === sec.id ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {/* Dot */}
            <div
              className={`absolute left-[1px] transform -translate-x-1/2 transition-all duration-300 ${
                sec.type === 'interstitial' ? 'w-[3px] h-[3px] top-2' : 'w-[5px] h-[5px] top-1.5'
              } rounded-full ${
                activeSection === sec.id ? "bg-red-500 shadow-[0_0_10px_red]" : "bg-gray-500"
              }`}
            />
            
            {activeSection === sec.id && (
              <motion.div 
                layoutId="activeDot"
                className={`absolute left-[1px] transform -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_10px_red] ${
                  sec.type === 'interstitial' ? 'w-[3px] h-[3px] top-2' : 'w-[5px] h-[5px] top-1.5'
                }`}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            {sec.type !== 'interstitial' ? (
              <>
                <div className="text-[10px] font-bold tracking-wider mb-1">{sec.num}</div>
                <div className="text-xs font-bold tracking-[1.5px] uppercase">{sec.title}</div>
                <div className="text-[10px] font-normal text-gray-500">{sec.subtitle}</div>
              </>
            ) : (
              <div className="text-[8px] font-bold tracking-[2px] uppercase opacity-50">{sec.title}</div>
            )}
          </a>
        ))}
      </div>

      <div className="flex gap-4 mt-8 text-gray-500 text-xs">
        <span className="cursor-pointer hover:text-white transition-colors">IN</span>
        <span className="cursor-pointer hover:text-white transition-colors">TW</span>
        <span className="cursor-pointer hover:text-white transition-colors">YT</span>
      </div>
      </aside>
    </>
  );
}
