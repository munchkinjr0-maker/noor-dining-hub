import React from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, ChevronRight } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="relative py-40 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/dining-area-e2156f61-1775079138002.webp"
          alt="Table Set"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/90 backdrop-blur-sm" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-amber-500 font-black uppercase tracking-[0.4em] text-sm mb-8 block">Ready to dine?</span>
          <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter">Your Table <br /> Is Awaiting.</h2>
          <p className="text-xl md:text-2xl text-stone-300 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
            Join us for an unforgettable dining experience. Book your table now or simply walk in.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#contact"
              className="group px-12 py-6 bg-amber-600 hover:bg-amber-700 text-white font-black rounded-[2rem] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-amber-600/40 active:scale-95"
            >
              <Calendar size={20} /> Book a Table Online <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=HHV7%2B6X+Bungoma"
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-6 bg-white text-stone-900 font-black rounded-[2rem] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-white/10 hover:bg-stone-50 active:scale-95"
            >
              <MapPin size={20} /> Get Directions
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};