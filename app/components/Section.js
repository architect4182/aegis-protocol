"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

export default function Section({ id, align, subtitle, title, titleSpan, desc, buttonText, bgClass, setActiveSection }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.5 }); // Trigger when 50% in view

  useEffect(() => {
    if (isInView) {
      setActiveSection(id);
    }
  }, [isInView, id, setActiveSection]);

  const alignmentClass = align === "left" ? "self-start" : align === "right" ? "self-end" : "self-center text-center max-w-[600px]";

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

  return (
    <section 
      id={id} 
      ref={ref}
      className={`min-h-[80vh] flex flex-col justify-center px-[10%] relative border-b border-white/5 ${bgClass}`}
    >
      <motion.div 
        className={`max-w-[400px] relative z-10 flex flex-col ${alignmentClass}`}
        variants={contentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.3 }}
      >
        {subtitle && (
          <motion.div variants={childVariants} className="text-xs tracking-[3px] uppercase text-gray-400 mb-2">
            {subtitle}
          </motion.div>
        )}
        
        <motion.h2 variants={childVariants} className={`font-bold uppercase leading-[1.2] mb-6 ${id === "sec-hero" ? "text-7xl tracking-[15px]" : "text-3xl tracking-[4px]"}`}>
          {title}
          {titleSpan && <span className="block text-base text-[#ff3333] font-normal tracking-[2px]">{titleSpan}</span>}
        </motion.h2>

        {desc && (
          <motion.p variants={childVariants} className="text-sm leading-[1.8] text-gray-300 mb-6">
            {desc}
          </motion.p>
        )}

        {buttonText && id !== "sec-hero" && (
          <motion.div variants={childVariants} className="group text-[10px] font-bold tracking-[2px] uppercase text-gray-500 cursor-pointer inline-flex items-center gap-4 hover:text-white transition-colors duration-300">
            {buttonText}
            <div className="w-[30px] h-[1px] bg-[#ff3333] transition-all duration-300 group-hover:w-[50px]"></div>
          </motion.div>
        )}

        {id === "sec-hero" && (
          <motion.div variants={childVariants}>
            <div className="text-[10px] tracking-[3px] text-gray-400 uppercase border border-white/20 py-2 px-6 inline-block mb-4">
              SCROLL TO BEGIN
            </div>
            <div className="text-gray-400">↓</div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
