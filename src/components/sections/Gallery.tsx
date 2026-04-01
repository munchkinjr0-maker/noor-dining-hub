import React from "react";
import { motion } from "framer-motion";

const IMAGES = [
  { url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/restaurant-exterior-c0e4388a-1775079130263.webp", span: "md:col-span-2 md:row-span-2", title: "Elegant Exterior" },
  { url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/cocktail-image-af779918-1775079130490.webp", span: "", title: "Exquisite Drinks" },
  { url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/dining-area-e2156f61-1775079138002.webp", span: "", title: "Modern Dining" },
  { url: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/staff-serving-80041bcc-1775079138468.webp", span: "md:col-span-2", title: "Warm Service" },
];

export const Gallery = () => {
  return (
    <section id="gallery" className="py-32 bg-stone-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-500 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Our Visual Story</span>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">A Glimpse of Noor</h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg">
              Step into our world. A curated collection of moments, flavors, and the inviting atmosphere that awaits you.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
          {IMAGES.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`relative group overflow-hidden rounded-[2rem] ${img.span}`}
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10">
                <p className="text-white font-black text-2xl tracking-tight translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.title}</p>
                <p className="text-amber-500 font-bold text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75 uppercase tracking-widest mt-1">View Collection</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};