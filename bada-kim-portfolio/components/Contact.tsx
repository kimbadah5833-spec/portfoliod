import React from 'react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-black py-20 px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: false, amount: 0.5 }}
        className="text-center space-y-12"
      >
        <h2 className="text-5xl md:text-8xl font-light tracking-tighter">
          Let's <span className="font-bold text-white">create</span> with me
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-lg md:text-xl max-w-2xl mx-auto mt-20">
            <div className="text-right text-gray-400 font-medium">Role</div>
            <div className="text-left font-bold text-white">Video Designer</div>

            <div className="text-right text-gray-400 font-medium">Email</div>
            <div className="text-left font-bold text-white hover:text-gray-300 transition-colors cursor-pointer">
              kimbadah5833@gmail.com
            </div>

            <div className="text-right text-gray-400 font-medium">Instagram</div>
            <div className="text-left font-bold text-white hover:text-gray-300 transition-colors cursor-pointer">
              @bad.a.ai
            </div>
        </div>

        <div className="pt-20">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Bada Kim. All rights reserved.
          </p>
        </div>
      </motion.div>
    </section>
  );
};