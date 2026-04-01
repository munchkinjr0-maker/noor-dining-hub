import React from "react";
import { motion } from "framer-motion";

export const About = () => {
  return (
    <section id="about" className="py-32 bg-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-stone-50/50 -skew-x-12 transform translate-x-1/2 -z-0" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white group">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/about-image-0c9376bb-1775079131101.webp"
                alt="Noor Restaurant Interior Decor"
                className="w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-[2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-600 rounded-[2rem] flex items-center justify-center p-8 text-white shadow-2xl rotate-6 hidden md:flex"
            >
              <div className="text-center -rotate-6">
                <p className="text-6xl font-black mb-1">10+</p>
                <p className="text-sm font-bold uppercase tracking-widest opacity-90">Years of Culinary Passion</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="inline-flex items-center gap-2 text-amber-600 font-black uppercase tracking-[0.2em] text-xs mb-6">
              <span className="w-10 h-px bg-amber-600" />
              Our Story
            </span>
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-8 leading-tight">
              A Culinary Gem in <br />
              <span className="italic text-amber-700 font-serif">Bungoma's Heart</span>
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Discover Noor Restaurant, a culinary gem conveniently located in the heart of Bungoma. We offer a diverse range of flavorful dishes, from beloved local Kenyan favorites to sophisticated international cuisine, catering to every palate.
              </p>
              <p className="font-medium text-gray-800">
                Our warm, welcoming atmosphere is complemented by a tastefully designed interior blending modern and traditional decor, creating a relaxed and comfortable environment.
              </p>
              <p>
                Our friendly and attentive staff are dedicated to ensuring you feel right at home, providing an exceptional dining experience from the moment you step in. We pride ourselves on great service, good food, and friendly prices.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-6">
              {[
                { label: "Modern Decor", sub: "Elegant & Cozy" },
                { label: "Local Roots", sub: "Kenyan Soul" },
                { label: "Global Taste", sub: "World Flavors" },
                { label: "Attentive Staff", sub: "Warm Service" }
              ].map((item, i) => (
                <div key={i} className="group p-5 bg-stone-50 rounded-2xl hover:bg-amber-600 transition-colors duration-500">
                  <h4 className="font-black text-gray-900 group-hover:text-white transition-colors">{item.label}</h4>
                  <p className="text-xs text-gray-500 group-hover:text-white/80 transition-colors uppercase font-bold tracking-tighter">{item.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};