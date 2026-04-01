import React from "react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-stone-950 text-white py-24 relative border-t border-stone-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <h3 className="text-3xl font-black mb-8 tracking-tighter text-amber-500">NOOR</h3>
            <p className="text-stone-400 text-lg leading-relaxed mb-8">
              Bringing the best of Kenyan and international flavors to the heart of Bungoma. Quality redefined.
            </p>
          </div>
          
          <div>
            <h4 className="font-black mb-8 uppercase text-xs tracking-[0.3em] text-stone-200">The Restaurant</h4>
            <ul className="space-y-4 font-bold text-stone-400">
              <li><a href="#home" className="hover:text-amber-500 transition-colors">Home Experience</a></li>
              <li><a href="#about" className="hover:text-amber-500 transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-amber-500 transition-colors">Curated Menu</a></li>
              <li><a href="#testimonials" className="hover:text-amber-500 transition-colors">Guest Reviews</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 uppercase text-xs tracking-[0.3em] text-stone-200">Services</h4>
            <ul className="space-y-4 font-bold text-stone-400">
              <li>Dine-in Excellence</li>
              <li>Speedy Drive-through</li>
              <li>No-contact Delivery</li>
              <li>Private Occasions</li>
            </ul>
          </div>

          <div>
            <h4 className="font-black mb-8 uppercase text-xs tracking-[0.3em] text-stone-200">Visit Us</h4>
            <div className="space-y-6 text-stone-400 font-bold">
              <p>Heart of Bungoma,<br />Kenya</p>
              <p className="text-amber-500 text-xl font-black">+254 748 882269</p>
              <div className="pt-4">
                <p className="text-[10px] text-stone-500 uppercase tracking-widest mb-2">Operating Hours</p>
                <p className="text-white">Daily: 6:00 AM — Late</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-stone-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-xs font-bold text-stone-500 uppercase tracking-widest">
            © {currentYear} Noor Restaurant Bungoma. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};