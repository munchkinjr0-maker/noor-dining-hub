import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Truck, UtensilsCrossed, Send } from "lucide-react";
import { toast } from "sonner";

export const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message Sent Successfully!", {
      description: "We will contact you shortly regarding your inquiry.",
      duration: 5000,
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-amber-600 font-black uppercase tracking-[0.3em] text-xs mb-4 block">Find Us</span>
            <h2 className="text-4xl md:text-6xl font-black text-stone-900 mb-12 leading-tight">Visit Our <br />Restaurant</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-amber-600 mb-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <MapPin size={20} />
                  </div>
                  <h4 className="font-black text-stone-900 uppercase tracking-widest text-xs">Location</h4>
                </div>
                <p className="text-stone-600 font-medium">Heart of Bungoma, Kenya</p>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=HHV7%2B6X+Bungoma" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block text-amber-600 text-sm font-black hover:underline mt-2"
                >
                  Open in Google Maps
                </a>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-amber-600 mb-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <h4 className="font-black text-stone-900 uppercase tracking-widest text-xs">Contact</h4>
                </div>
                <a href="tel:+254748882269" className="block text-stone-600 font-bold hover:text-amber-600 transition-colors">
                  +254 748 882269
                </a>
                <div className="flex items-center gap-2 text-green-600 font-black text-xs uppercase mt-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Lines are Open
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-amber-600 mb-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <Clock size={20} />
                  </div>
                  <h4 className="font-black text-stone-900 uppercase tracking-widest text-xs">Hours</h4>
                </div>
                <p className="text-stone-600 font-medium">Daily from 6:00 AM</p>
                <p className="text-stone-500 text-xs font-bold italic">Always here to serve you.</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-amber-600 mb-4">
                  <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                    <UtensilsCrossed size={20} />
                  </div>
                  <h4 className="font-black text-stone-900 uppercase tracking-widest text-xs">Services</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Dine-in', 'Drive-through', 'Delivery'].map(s => (
                    <span key={s} className="px-3 py-1 bg-stone-100 text-stone-600 rounded-full text-[10px] font-black uppercase">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-64 relative">
               <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/d436ad53-66aa-42ca-a43a-b72f212d049f/restaurant-exterior-c0e4388a-1775079130263.webp" className="w-full h-full object-cover" alt="Noor Exterior" />
               <div className="absolute inset-0 bg-stone-900/20" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-stone-50 p-10 md:p-16 rounded-[3rem] border border-stone-100 shadow-2xl shadow-stone-200/50"
          >
            <h3 className="text-3xl font-black text-stone-900 mb-8">Send an Inquiry</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full px-6 py-4 rounded-2xl border border-stone-200 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 outline-none transition-all bg-white font-medium"
                    placeholder="Enter full name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    className="w-full px-6 py-4 rounded-2xl border border-stone-200 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 outline-none transition-all bg-white font-medium"
                    placeholder="name@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-stone-500 uppercase tracking-widest mb-2">Your Message</label>
                <textarea
                  rows={5}
                  required
                  className="w-full px-6 py-4 rounded-2xl border border-stone-200 focus:ring-4 focus:ring-amber-500/10 focus:border-amber-600 outline-none transition-all bg-white font-medium resize-none"
                  placeholder="Tell us about your booking or request..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-5 bg-amber-600 text-white font-black rounded-2xl hover:bg-amber-700 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-amber-600/30"
              >
                Send Message <Send size={18} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};