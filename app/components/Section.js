"use client";

import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, memo } from "react";
import Image from "next/image";
import Weather from "./Weather";

const Section = ({ id, type, align, subtitle, title, titleSpan, desc, buttonText, bgClass, imagePath, setActiveSection, scrollRef }) => {
  const ref = useRef(null);
  const requestRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(ref, { amount: 0.2 }); // Reduced threshold for earlier mounting

  useEffect(() => {
    if (isInView) {
      setActiveSection(id);
    }
  }, [isInView, id, setActiveSection]);

  const { scrollYProgress } = useScroll({
    target: ref,
    container: scrollRef,
    offset: ["start end", "end start"]
  });

  // Camera push (scale) and smooth fade (opacity) based on scroll
  // Start scale at 1.05 to give a buffer for the mouse parallax translation
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.20]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.1, 1, 1, 0.1]);

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX;
    const cy = e.clientY;

    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    
    requestRef.current = requestAnimationFrame(() => {
      const x = (cx - left - width / 2) / (width / 2);
      const y = (cy - top - height / 2) / (height / 2);
      mouseX.set(x);
      mouseY.set(y);
    });
  };

  useEffect(() => {
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const smoothMouseX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const translateX = useTransform(smoothMouseX, [-1, 1], ["-1.5%", "1.5%"]);
  const translateY = useTransform(smoothMouseY, [-1, 1], ["-1.5%", "1.5%"]);

  const alignmentClass = align === "left" 
    ? "self-center text-center items-center lg:self-start lg:text-left lg:items-start" 
    : align === "right" 
      ? "self-center text-center items-center lg:self-end lg:text-right lg:items-end" 
      : "self-center text-center items-center max-w-[600px]";

  const contentVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 } 
    }
  };

  const childVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  if (type === "interstitial") {
    return (
      <section 
        id={id} 
        ref={ref}
        className="aspect-video w-full flex flex-col justify-center items-center px-4 relative overflow-hidden bg-black text-center"
      >
        <motion.div 
          className="relative z-10 flex flex-col items-center justify-center max-w-[800px]"
          variants={contentVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
        >
          <motion.h2 variants={childVariants} className="text-2xl md:text-5xl font-light tracking-[10px] md:tracking-[20px] uppercase text-gray-400">
            {title}
          </motion.h2>
        </motion.div>
      </section>
    );
  }

  return (
    <section 
      id={id} 
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleMouseLeave();
      }}
      className="aspect-video w-full flex flex-col justify-center px-4 md:px-[10%] relative border-b border-white/5 overflow-hidden group"
    >
      {/* Background Image Layer */}
      {imagePath ? (
        <>
          <motion.div 
            className="absolute inset-0 z-0 transition-all duration-1000 ease-out will-change-transform"
            style={{ 
              scale,
              opacity,
              x: translateX,
              y: translateY,
              filter: isHovered ? "brightness(1.1) contrast(1.2)" : "brightness(1) contrast(1)",
              transform: "translateZ(0)"
            }}
          >
            <Image 
              src={imagePath}
              alt={title || "Background Image"}
              fill
              priority={id === "sec-hero"}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
          {/* Overlay to ensure text readability */}
          <div className={`absolute inset-0 z-0 transition-colors duration-1000 ease-out ${isHovered ? 'bg-black/70' : 'bg-black/50'}`} />
        </>
      ) : (
        /* Fallback if no image is provided */
        <div className={`absolute inset-0 z-0 ${bgClass}`} />
      )}

      {/* Weather Particle Engine (Only renders when in view for performance) */}
      <Weather id={id} isHovered={isHovered} isInView={isInView} />

      <motion.div 
        className={`w-full max-w-[400px] lg:max-w-[500px] relative z-10 flex flex-col ${alignmentClass}`}
        variants={contentVariants}
        initial="hidden"
        whileInView="visible"
        animate={{ x: isHovered ? (align === "left" ? 20 : align === "right" ? -20 : 0) : 0 }}
        viewport={{ once: false, amount: 0.3 }}
      >
        {subtitle && (
          <motion.div variants={childVariants} className="text-[8px] md:text-xs tracking-[2px] md:tracking-[3px] uppercase text-gray-400 mb-1 md:mb-2">
            {subtitle}
          </motion.div>
        )}
        
        <motion.h2 variants={childVariants} className={`font-bold uppercase leading-[1.1] mb-2 md:mb-6 ${id === "sec-hero" ? "text-3xl md:text-8xl tracking-[6px] md:tracking-[20px]" : "text-xl md:text-3xl tracking-[2px] md:tracking-[4px]"}`}>
          {title}
          {titleSpan && <span className={`block font-normal ${id === "sec-hero" ? "text-xs md:text-2xl text-[#cc1111] tracking-[10px] md:tracking-[35px] mt-2 md:mt-4 ml-[5px] md:ml-[20px]" : "text-xs md:text-base text-[#ff3333] tracking-[1px] md:tracking-[2px]"}`}>{titleSpan}</span>}
        </motion.h2>

        {desc && (
          <motion.p variants={childVariants} className="text-[9px] md:text-sm leading-[1.4] md:leading-[1.8] text-gray-300 mb-2 md:mb-6">
            {desc}
          </motion.p>
        )}

        {buttonText && id !== "sec-hero" && (
          <motion.div variants={childVariants} className="group text-[8px] md:text-[10px] font-bold tracking-[1px] md:tracking-[2px] uppercase text-gray-500 cursor-pointer inline-flex items-center gap-2 md:gap-4 hover:text-white transition-colors duration-300">
            {buttonText}
            <div className="w-[15px] md:w-[30px] h-[1px] bg-[#ff3333] transition-all duration-300 group-hover:w-[30px] md:group-hover:w-[50px]"></div>
          </motion.div>
        )}

        {id === "sec-hero" && (
          <motion.div variants={childVariants}>
            <div className="text-[7px] md:text-[10px] tracking-[1px] md:tracking-[3px] text-gray-400 uppercase border border-white/20 py-1 px-3 md:py-2 md:px-6 inline-block mb-1 md:mb-4">
              SCROLL TO BEGIN
            </div>
            <div className="text-gray-400 text-[10px] md:text-base">↓</div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
};

export default memo(Section);
