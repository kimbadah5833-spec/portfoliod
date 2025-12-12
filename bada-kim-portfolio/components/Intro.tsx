import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export const Intro: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Gradient Spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gray-800/20 rounded-full blur-[100px]" />

      <div className="z-10 flex flex-col items-center text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-light mb-4 tracking-tight"
        >
          Hi, I'm <span className="font-bold">Bada Kim</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative w-64 h-64 md:w-96 md:h-96 my-8"
        >
           {/* Placeholder for the initial 3D Character (Center) */}
          <img 
            src="https://picsum.photos/800/800?grayscale&blur=1" 
            alt="3D Character Model" 
            className="w-full h-full object-contain drop-shadow-2xl grayscale contrast-125 brightness-90"
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span className="text-sm uppercase tracking-widest text-gray-400">Scroll</span>
        <ChevronDown className="w-6 h-6 animate-bounce text-gray-400" />
      </motion.div>
    </section>
  );
};