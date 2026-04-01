import React from "react";
import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/hero-image-4a9bbf7c-1775079130718.webp"
          alt="Noor Restaurant Interior"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="inline-block px-4 py-1 bg-amber-600/20 backdrop-blur-md border border-amber-600/30 text-amber-400 font-bold rounded-full text-xs uppercase tracking-widest mb-6"
          >
            Welcome to Noor
          </motion.span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tight">
            Experience <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              Culinary Excellence
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-white/80 mb-12 max-w-xl leading-relaxed font-medium">
            Indulge in a blend of local Kenyan favorites and exquisite international cuisine in a warm, welcoming atmosphere.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a
              href="#menu"
              className="px-10 py-5 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-2xl transition-all text-center shadow-2xl shadow-amber-600/40 hover:-translate-y-1 active:scale-95"
            >
              View Our Menu
            </a>
            <a
              href="#contact"
              className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 text-white font-black rounded-2xl transition-all text-center hover:-translate-y-1 active:scale-95"
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-7 h-12 border-2 border-white/20 rounded-full flex justify-center p-2">
          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-amber-500 rounded-full" 
          />
        </div>
      </motion.div>
    </section>
  );
};