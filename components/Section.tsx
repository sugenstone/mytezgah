"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface SectionProps {
  title: string;
  subtitle?: string;
  bgImage: string;
  buttons?: ReactNode;
  showArrow?: boolean;
}

export default function Section({ title, subtitle, bgImage, buttons, showArrow }: SectionProps) {
  return (
    <section 
      className="relative h-screen w-full flex flex-col items-center justify-between snap-center overflow-hidden"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center filter grayscale-[10%]"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#fdfdfc]/40 via-transparent to-[#1c1c1c]/80" />

      {/* Text Content */}
      <div className="relative z-10 pt-[15vh] text-center px-4 w-full">
        <motion.h1 
          className="text-4xl md:text-5xl lg:text-6xl font-light text-[var(--accent-deep)] drop-shadow-sm mb-3 tracking-tight"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p 
            className="text-sm md:text-base lg:text-lg text-[var(--accent-deep)] font-medium uppercase tracking-widest"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {/* Buttons */}
      <div className="relative z-10 pb-[10vh] px-4 w-full flex flex-col md:flex-row items-center justify-center gap-4">
        {buttons}
      </div>
      
      {/* Down Arrow */}
      {showArrow && (
        <motion.div 
          className="absolute bottom-6 z-20 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={32} color="#11182a" className="opacity-80" />
        </motion.div>
      )}
    </section>
  );
}