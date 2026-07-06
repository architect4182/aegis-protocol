import { useEffect, useState, memo } from "react";

const Weather = ({ id, isHovered, isInView }) => {
  const [isMounted, setIsMounted] = useState(false);
  const [counts, setCounts] = useState({ hero: 25, pyron: 35, voltara: 60, nightshade: 25, aurora: 35 });

  useEffect(() => {
    setIsMounted(true);
    
    const updateCounts = () => {
      const w = window.innerWidth;
      if (w > 1024) {
        // Desktop
        setCounts({ hero: 100, pyron: 120, voltara: 150, nightshade: 100, aurora: 120 });
      } else if (w > 768) {
        // Laptop/Tablet
        setCounts({ hero: 60, pyron: 80, voltara: 80, nightshade: 60, aurora: 80 });
      } else {
        // Mobile
        setCounts({ hero: 20, pyron: 30, voltara: 30, nightshade: 20, aurora: 30 });
      }
    };
    
    updateCounts();
    window.addEventListener('resize', updateCounts);
    return () => window.removeEventListener('resize', updateCounts);
  }, []);

  // Performance: Completely pause rendering of particles if section is not in view
  if (!isInView) return null;

  // Helper to generate an array of n items
  const generateParticles = (n) => Array.from({ length: n });

  return (
    <div className={`absolute inset-0 z-0 pointer-events-none overflow-hidden transition-all duration-1000 ease-out will-change-transform transform-gpu ${isHovered ? 'scale-110 opacity-100' : 'scale-100 opacity-70'}`}>
      {/* 1. Hero: Ash, Smoke, Lightning */}
      {id === "sec-hero" && (
        <>
          <div className="absolute inset-0 bg-white opacity-0 animate-flash mix-blend-overlay will-change-opacity" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-30 animate-drift will-change-transform transform-gpu" />
          {isMounted && generateParticles(counts.hero).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-1 h-1 bg-gray-400 rounded-full animate-fall opacity-0 will-change-transform transform-gpu"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            />
          ))}
        </>
      )}

      {/* 2. Pyron: Embers, Heat Distortion */}
      {id === "sec-pyron" && (
        <>
          <div className="absolute bottom-0 inset-x-0 h-[40%] bg-gradient-to-t from-orange-900/30 to-transparent backdrop-blur-[2px] animate-drift will-change-transform transform-gpu" />
          {isMounted && generateParticles(counts.pyron).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-1.5 h-1.5 bg-orange-400 rounded-full animate-float-up opacity-0 drop-shadow-[0_0_8px_rgba(255,136,0,0.8)] will-change-transform transform-gpu"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${4 + Math.random() * 3}s`
              }}
            />
          ))}
        </>
      )}

      {/* 3. Voltara: Rain, Lightning, Clouds */}
      {id === "sec-voltara" && (
        <>
          <div className="absolute inset-0 bg-white opacity-0 animate-flash mix-blend-overlay will-change-opacity" style={{ animationDuration: '7s' }} />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/30 to-transparent opacity-50 animate-drift will-change-transform transform-gpu" />
          {isMounted && generateParticles(counts.voltara).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-[1px] h-[15vh] bg-blue-100/30 animate-fall opacity-0 will-change-transform transform-gpu"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${0.6 + Math.random() * 0.4}s`,
                transform: 'rotate(15deg)'
              }}
            />
          ))}
        </>
      )}

      {/* 4. Nightshade: Purple Fog, Shadow Particles */}
      {id === "sec-nightshade" && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent animate-drift mix-blend-overlay blur-2xl will-change-transform transform-gpu" />
          {isMounted && generateParticles(counts.nightshade).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-2 h-2 bg-black rounded-full animate-float-up opacity-0 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)] will-change-transform transform-gpu"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${6 + Math.random() * 4}s`
              }}
            />
          ))}
        </>
      )}

      {/* 5. Aurora: Golden Particles, Sun Rays */}
      {id === "sec-aurora" && (
        <>
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_30%,rgba(255,255,200,0.15)_50%,transparent_70%)] animate-drift mix-blend-overlay will-change-transform transform-gpu" />
          {isMounted && generateParticles(counts.aurora).map((_, i) => (
            <div 
              key={i} 
              className="absolute w-1 h-1 bg-yellow-100 rounded-full animate-float-up opacity-0 drop-shadow-[0_0_10px_rgba(255,221,0,0.8)] will-change-transform transform-gpu"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${5 + Math.random() * 5}s`
              }}
            />
          ))}
        </>
      )}
    </div>
  );
};

export default memo(Weather);
