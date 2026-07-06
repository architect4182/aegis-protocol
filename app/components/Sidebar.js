"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Sidebar({ activeSection }) {
  const sections = [
    { id: "sec-hero", num: "01", title: "THE SIGNAL", subtitle: "Opening" },
    { id: "sec-world", num: "02", title: "WORLD", subtitle: "Introduction" },
    { id: "sec-pyron", num: "03", title: "PYRON", subtitle: "The Flame" },
    { id: "sec-voltara", num: "04", title: "VOLTARA", subtitle: "The Storm" },
    { id: "sec-nightshade", num: "05", title: "NIGHTSHADE", subtitle: "The Shadow" },
    { id: "sec-aurora", num: "06", title: "AURORA", subtitle: "The Light" },
    { id: "sec-voidbringer", num: "07", title: "VOIDBRINGER", subtitle: "The Threat" },
    { id: "sec-convergence", num: "08", title: "CONVERGENCE", subtitle: "Assemble" },
    { id: "sec-finalbattle", num: "09", title: "FINAL BATTLE", subtitle: "The War" },
    { id: "sec-aftermath", num: "10", title: "AFTERMATH", subtitle: "Hope Restored" },
    { id: "sec-initiative", num: "11", title: "AEGIS INITIATIVE", subtitle: "Join Us" },
  ];

  return (
    <aside className="w-[200px] bg-[#05060a] border-r border-white/5 flex flex-col p-8 flex-shrink-0 relative z-10 h-full">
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
            className={`flex flex-col relative pl-6 transition-colors duration-300 ${
              activeSection === sec.id ? "text-white" : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {/* Dot */}
            <div
              className={`absolute left-[1px] top-1.5 w-[5px] h-[5px] rounded-full transform -translate-x-1/2 transition-all duration-300 ${
                activeSection === sec.id ? "bg-red-500 shadow-[0_0_10px_red]" : "bg-gray-500"
              }`}
            />
            
            {activeSection === sec.id && (
              <motion.div 
                layoutId="activeDot"
                className="absolute left-[1px] top-1.5 w-[5px] h-[5px] rounded-full bg-red-500 shadow-[0_0_10px_red] transform -translate-x-1/2"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            <div className="text-[10px] font-bold tracking-wider mb-1">{sec.num}</div>
            <div className="text-xs font-bold tracking-[1.5px] uppercase">{sec.title}</div>
            <div className="text-[10px] font-normal text-gray-500">{sec.subtitle}</div>
          </a>
        ))}
      </div>

      <div className="flex gap-4 mt-8 text-gray-500 text-xs">
        <span className="cursor-pointer hover:text-white transition-colors">IN</span>
        <span className="cursor-pointer hover:text-white transition-colors">TW</span>
        <span className="cursor-pointer hover:text-white transition-colors">YT</span>
      </div>
    </aside>
  );
}
