import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const MENU_ITEMS = [
  {
    title: "Toasted Chicken Sandwich",
    description: "Golden toasted sourdough bread filled with succulent herb-marinated grilled chicken, crisp greens, and our secret signature aioli.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/chicken-sandwich-a919aa2a-1775079131264.webp",
    price: "KES 850",
    tag: "Classic"
  },
  {
    title: "Mutton Biryani",
    description: "Premium cuts of tender mutton slow-cooked with aromatic long-grain basmati rice and a royal blend of exotic spices.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/mutton-biryani-5daa9577-1775079131318.webp",
    price: "KES 1,200",
    tag: "Signature"
  },
  {
    title: "Aristotle and Rice",
    description: "A unique local specialty featuring perfectly seasoned traditional meats served alongside fluffy white rice and fresh local greens.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/aristotle-rice-8ee7e7f1-1775079137404.webp",
    price: "KES 950",
    tag: "Local Hero"
  },
  {
    title: "Cappuccino Coffee",
    description: "Expertly pulled double-shot espresso with velvety steamed milk and a dense, luxurious micro-foam, dusted with fine cocoa.",
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/cappuccino-55d0cf16-1775079136076.webp",
    price: "KES 350",
    tag: "Barista Pick"
  },
];

export const MenuHighlights = () => {
  return (
    <section id="menu" className="py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Our Selection</span>
            <h2 className="text-4xl md:text-6xl font-black text-stone-900 mb-6">Savor Our Signature Dishes</h2>
            <p className="text-stone-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Experience the perfect harmony of flavors, where every ingredient is selected with uncompromising standards of quality.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MENU_ITEMS.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-xl shadow-stone-200/50 hover:shadow-2xl hover:shadow-amber-900/10 transition-all duration-500"
            >
              <div className="h-72 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-5 left-5">
                   <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-amber-700">
                     {item.tag}
                   </span>
                </div>
                <div className="absolute bottom-5 right-5">
                  <div className="bg-amber-600 text-white px-4 py-2 rounded-xl font-black text-sm shadow-xl">
                    {item.price}
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="#d97706" className="text-amber-600" />)}
                </div>
                <h3 className="text-2xl font-black text-stone-900 mb-3 group-hover:text-amber-600 transition-colors">{item.title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-6 line-clamp-3 font-medium">{item.description}</p>
                <button className="flex items-center gap-2 text-stone-900 font-bold text-sm group/btn">
                  Explore Details 
                  <span className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center group-hover/btn:bg-amber-600 group-hover/btn:text-white transition-all">
                    <ArrowRight size={14} />
                  </span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-5 bg-stone-900 text-white font-black rounded-2xl hover:bg-stone-800 transition-all shadow-2xl shadow-stone-900/20"
          >
            Explore Our Full Menu
          </motion.button>
        </div>
      </div>
    </section>
  );
};