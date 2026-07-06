"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Section from "./components/Section";

export default function Home() {
  const [activeSection, setActiveSection] = useState("sec-hero");

  const sectionsData = [
    {
      id: "sec-hero",
      align: "center",
      subtitle: "THE WORLD DID NOT SEE IT COMING",
      title: "AEGIS",
      titleSpan: "PROTOCOL",
      bgClass: "bg-[radial-gradient(circle_at_center,#1a2035_0%,#030408_70%)]",
    },
    {
      id: "sec-world",
      align: "left",
      title: "A WORLD\nON THE EDGE",
      desc: "Cities fall. Systems fail. From the shadows, a signal awakens. A new order rises.",
      buttonText: "DISCOVER",
      bgClass: "bg-[linear-gradient(to_right,#0a1128_0%,#030408_100%)]",
    },
    {
      id: "sec-pyron",
      align: "right",
      subtitle: "🔥",
      title: "PYRON",
      titleSpan: "THE FLAME",
      desc: "He burns corruption to protect the innocent.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_left,#4a1000_0%,#030408_80%)]",
    },
    {
      id: "sec-voltara",
      align: "left",
      subtitle: "⚡",
      title: "VOLTARA",
      titleSpan: "THE STORM",
      desc: "She commands the heavens and the power within.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_right,#001f4d_0%,#030408_80%)]",
    },
    {
      id: "sec-nightshade",
      align: "right",
      subtitle: "🌙",
      title: "NIGHTSHADE",
      titleSpan: "THE SHADOW",
      desc: "He moves unseen. He strikes without sound.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_left,#1a0033_0%,#030408_80%)]",
    },
    {
      id: "sec-aurora",
      align: "left",
      subtitle: "✧",
      title: "AURORA",
      titleSpan: "THE LIGHT",
      desc: "She brings hope where darkness reigns.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_right,#33261a_0%,#030408_80%)]",
    },
    {
      id: "sec-voidbringer",
      align: "right",
      subtitle: "❂",
      title: "VOIDBRINGER",
      titleSpan: "THE THREAT",
      desc: "He seeks to unmake everything we know.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_left,#330000_0%,#030408_80%)]",
    },
    {
      id: "sec-convergence",
      align: "left",
      title: "CONVERGENCE",
      titleSpan: "ASSEMBLE",
      desc: "Different powers. One purpose. One last stand.",
      bgClass: "bg-[linear-gradient(to_right,#1a2035_0%,#030408_100%)]",
    },
    {
      id: "sec-finalbattle",
      align: "right",
      title: "FINAL BATTLE",
      titleSpan: "THE WAR",
      desc: "The fate of all rests on this moment.",
      bgClass: "bg-[linear-gradient(to_left,#2b112c_0%,#030408_100%)]",
    },
    {
      id: "sec-aftermath",
      align: "left",
      title: "AFTERMATH",
      titleSpan: "HOPE RESTORED",
      desc: "The world remains. Stronger. Safer. Together.",
      bgClass: "bg-[linear-gradient(to_right,#2a1a10_0%,#030408_100%)]",
    }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#030408] text-white">
      {/* Sidebar - Fixed */}
      <Sidebar activeSection={activeSection} />

      {/* Main Content - Scrollable */}
      <main className="flex-grow h-full overflow-y-auto scroll-smooth relative no-scrollbar">
        {/* Top Bar */}
        <div className="fixed top-0 right-0 left-[200px] p-8 flex justify-end items-center gap-6 z-20 pointer-events-none">
          <span className="pointer-events-auto text-[10px] tracking-[2px] uppercase text-gray-400 flex items-center gap-2">
            SOUND ON 
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L8 8H4V16H8L12 22V2M15 9.5V14.5M18 7.5V16.5M21 5.5V18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <div className="pointer-events-auto flex flex-col gap-[4px] cursor-pointer">
            <span className="block w-5 h-[1px] bg-white"></span>
            <span className="block w-5 h-[1px] bg-white"></span>
            <span className="block w-5 h-[1px] bg-white"></span>
          </div>
        </div>

        {/* Dynamic Sections */}
        {sectionsData.map((data) => (
          <Section
            key={data.id}
            {...data}
            setActiveSection={setActiveSection}
          />
        ))}

        {/* Footer / Aegis Initiative */}
        <section 
          id="sec-initiative"
          className="min-h-[50vh] flex flex-col justify-center items-center text-center px-10 py-20 bg-[#030408]"
        >
          <div className="text-xs tracking-[3px] text-gray-400 mb-8 uppercase">THE PROTOCOL LIVES ON</div>
          <h2 className="text-2xl tracking-[4px] mb-2 uppercase font-bold">AEGIS INITIATIVE</h2>
          <p className="text-sm text-gray-500 mb-8">Join the next generation of protectors.</p>
          <button className="bg-[#aa1111] hover:bg-[#ff3333] transition-colors text-white border-none py-3 px-8 text-xs tracking-[2px] font-bold cursor-pointer uppercase mb-8">
            JOIN THE INITIATIVE
          </button>
          
          <form className="flex justify-center items-center mt-8">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-transparent border-b border-gray-600 py-2 px-4 text-white w-[250px] outline-none text-sm placeholder:text-gray-600"
            />
            <button type="submit" className="bg-[#aa1111] hover:bg-[#ff3333] transition-colors border-none text-white py-2 px-4 cursor-pointer text-lg leading-none">
              →
            </button>
          </form>

          <div className="text-[10px] text-gray-600 mt-12 uppercase tracking-widest">
            &copy; 2026 AEGIS PROTOCOL. ALL RIGHTS RESERVED.
          </div>
        </section>
      </main>
    </div>
  );
}
