"use client";

import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import Sidebar from "./components/Sidebar";

const Section = dynamic(() => import("./components/Section"), {
  ssr: true, // Preserve SSR for SEO and initial paint
});

export default function Home() {
  const [activeSection, setActiveSection] = useState("sec-hero");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const audioRef = useRef(null);
  const scrollRef = useRef(null);

  const toggleSound = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Audio playback failed. Is public/audio/cinematic.mp3 missing?", error);
        alert("Please add your music file to 'public/audio/cinematic.mp3' for this to work!");
      }
    }
  };


  const sectionsData = [
    {
      id: "sec-hero",
      type: "character",
      align: "center",
      subtitle: "THE WORLD DID NOT SEE IT COMING",
      title: "AEGIS",
      titleSpan: "PROTOCOL",
      bgClass: "bg-[radial-gradient(circle_at_center,#1a2035_0%,#030408_70%)]",
      imagePath: "/images/01-hero.jpg",
    },
    {
      id: "sec-burn",
      type: "interstitial",
      title: "WORLD STARTS BURNING",
    },
    {
      id: "sec-pyron",
      type: "character",
      align: "right",
      subtitle: "🔥",
      title: "PYRON",
      titleSpan: "THE FLAME",
      desc: "He burns corruption to protect the innocent.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_left,#4a1000_0%,#030408_80%)]",
      imagePath: "/images/03-pyron.jpg",
    },
    {
      id: "sec-storm",
      type: "interstitial",
      title: "STORM BEGINS",
    },
    {
      id: "sec-voltara",
      type: "character",
      align: "left",
      subtitle: "⚡",
      title: "VOLTARA",
      titleSpan: "THE STORM",
      desc: "She commands the heavens and the power within.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_right,#001f4d_0%,#030408_80%)]",
      imagePath: "/images/04-voltara.jpg",
    },
    {
      id: "sec-night",
      type: "interstitial",
      title: "NIGHT FALLS",
    },
    {
      id: "sec-nightshade",
      type: "character",
      align: "right",
      subtitle: "🌙",
      title: "NIGHTSHADE",
      titleSpan: "THE SHADOW",
      desc: "He moves unseen. He strikes without sound.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_left,#1a0033_0%,#030408_80%)]",
      imagePath: "/images/05-nightshade.jpg",
    },
    {
      id: "sec-hope",
      type: "interstitial",
      title: "AURORA RESTORES HOPE",
    },
    {
      id: "sec-aurora",
      type: "character",
      align: "left",
      subtitle: "✧",
      title: "AURORA",
      titleSpan: "THE LIGHT",
      desc: "She brings hope where darkness reigns.",
      buttonText: "VIEW PROFILE",
      bgClass: "bg-[linear-gradient(to_right,#33261a_0%,#030408_80%)]",
      imagePath: "/images/06-aurora.jpg",
    },
    {
      id: "sec-void",
      type: "interstitial",
      title: "VOID APPEARS",
    },
    {
      id: "sec-unite",
      type: "interstitial",
      title: "HEROES UNITE",
    },
    {
      id: "sec-battle",
      type: "character",
      align: "center",
      title: "FINAL BATTLE",
      desc: "The fate of all rests on this moment.",
      bgClass: "bg-[linear-gradient(to_left,#2b112c_0%,#030408_100%)]",
      imagePath: "/images/09-finalbattle.jpg",
    },
    {
      id: "sec-silence",
      type: "interstitial",
      title: "SILENCE",
    },
    {
      id: "sec-aftermath",
      type: "character",
      align: "center",
      title: "AFTERMATH",
      titleSpan: "HOPE RESTORED",
      desc: "The world remains. Stronger. Safer. Together.",
      bgClass: "bg-[linear-gradient(to_right,#2a1a10_0%,#030408_100%)]",
      imagePath: "/images/10-aftermath.jpg",
    }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#030408] text-white">
      {/* Sidebar - Fixed */}
      <Sidebar 
        activeSection={activeSection} 
        isMobileMenuOpen={isMobileMenuOpen} 
        setIsMobileMenuOpen={setIsMobileMenuOpen} 
      />

      {/* Main Content - Scrollable */}
      <main ref={scrollRef} className="flex-grow h-full overflow-y-auto scroll-smooth relative no-scrollbar">
        {/* Top Bar */}
        <div className="fixed top-0 right-0 left-0 lg:left-[200px] p-6 lg:p-8 flex justify-end items-center gap-6 z-50 pointer-events-none">
          <span 
            onClick={toggleSound}
            className="pointer-events-auto cursor-pointer hover:text-white transition-colors text-[10px] tracking-[2px] uppercase text-gray-400 flex items-center gap-2"
          >
            {isPlaying ? "SOUND ON" : "SOUND OFF"} 
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              {isPlaying ? (
                <path d="M12 2L8 8H4V16H8L12 22V2M15 9.5V14.5M18 7.5V16.5M21 5.5V18.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M12 2L8 8H4V16H8L12 22V2M22 2L2 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </span>
          <div 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="pointer-events-auto flex flex-col gap-[4px] cursor-pointer lg:hidden"
          >
            <span className="block w-6 h-[2px] bg-white"></span>
            <span className="block w-6 h-[2px] bg-white"></span>
            <span className="block w-6 h-[2px] bg-white"></span>
          </div>
        </div>

        {/* Dynamic Sections */}
        {sectionsData.map((data) => (
          <Section
            key={data.id}
            {...data}
            setActiveSection={setActiveSection}
            scrollRef={scrollRef}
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

      {/* Hidden Audio Element */}
      <audio ref={audioRef} src="/audio/cinematic.mp3" loop />
    </div>
  );
}
