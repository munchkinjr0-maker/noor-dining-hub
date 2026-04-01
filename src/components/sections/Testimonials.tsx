import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Hope Vallery",
    role: "Local Guide",
    content: "Pretty good atmosphere! I have loved this restaurant since it opened. It remains my favorite in Bungoma. I liked the service especially from Viola, our waiter.",
    rating: 5,
    avatar: "HV"
  },
  {
    name: "Remmy Okonda",
    role: "Local Guide",
    content: "Convenient location, very tasty food (especially if you are into spicy food)... Loved the diversity of the menu.",
    rating: 5,
    avatar: "RO"
  },
  {
    name: "Marylyne Malomba",
    role: "Local Guide",
    content: "Great service, good food and friendly prices. The ambience is also good.",
    rating: 4,
    avatar: "MM"
  }
];

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-24 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-6xl font-black text-stone-900 mb-8 leading-tight">What Our Guests Say</h2>
            <div className="flex items-center gap-8 bg-stone-50 p-6 rounded-[2rem] border border-stone-100 w-fit">
              <div className="flex flex-col">
                <span className="text-4xl font-black text-stone-900">4.2</span>
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill={i < 4 ? "currentColor" : "none"} />
                  ))}
                </div>
              </div>
              <div className="h-10 w-px bg-stone-200" />
              <div className="text-stone-500 font-bold">
                <p className="text-lg text-stone-900">127 Reviews</p>
                <p className="text-sm">Across Local Guides</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <button className="px-10 py-5 border-2 border-stone-900 rounded-2xl font-black text-stone-900 hover:bg-stone-900 hover:text-white transition-all duration-300">
              Read More Reviews
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-10 bg-stone-50 rounded-[2.5rem] relative hover:bg-white hover:shadow-2xl hover:shadow-stone-200 transition-all duration-500 border border-transparent hover:border-stone-100"
            >
              <div className="absolute top-10 right-10 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={60} fill="currentColor" className="text-stone-900" />
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-700 font-black text-xl">
                  {review.avatar}
                </div>
                <div>
                   <p className="font-black text-stone-900 text-lg leading-none mb-1">{review.name}</p>
                   <p className="text-xs text-amber-600 font-bold uppercase tracking-widest">{review.role}</p>
                </div>
              </div>

              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                ))}
              </div>
              
              <p className="text-stone-600 font-medium italic text-lg leading-relaxed group-hover:text-stone-900 transition-colors">
                "{review.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};