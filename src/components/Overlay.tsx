"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -100]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.2, 0.3, 0.4, 0.5], [100, 0, 0, -100]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.6, 0.7, 0.8], [100, 0, 0, -100]);

  return (
    <div ref={containerRef} className="absolute top-0 left-0 h-[500vh] w-full pointer-events-none z-10">
      
      {/* Section 1 (0% scroll) */}
      <motion.div 
        style={{ opacity: opacity1, y: y1 }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center text-center px-4"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-4">
          Yuvraj Singh
        </h1>
        <p className="text-xl md:text-2xl text-gray-300 tracking-wide font-light">
          Founder Adwiser.co.in
        </p>
      </motion.div>

      {/* Section 2 (30% scroll) */}
      <div className="absolute top-[150vh] h-screen w-full flex items-center justify-start px-8 md:px-24">
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="max-w-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-white leading-tight">
            Building strong online presence.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-400 font-light">
            A performance marketing agency which helps you build strong online presence and convert leads into money through advance sales funnel.
          </p>
        </motion.div>
      </div>

      {/* Section 3 (60% scroll) */}
      <div className="absolute top-[300vh] h-screen w-full flex items-center justify-end px-8 md:px-24 text-right">
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="max-w-2xl"
        >
          <h2 className="text-4xl md:text-6xl font-semibold text-white leading-tight">
            3+ years of<br/>sales & marketing.
          </h2>
          <p className="mt-6 text-lg md:text-xl text-gray-400 font-light ml-auto">
            Worked in US based MNC forever living products as a manager, but my passion was into building my own agency and help people create results.
          </p>
        </motion.div>
      </div>

    </div>
  );
}
