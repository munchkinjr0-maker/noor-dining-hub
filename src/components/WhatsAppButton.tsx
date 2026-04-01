import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/254748882269"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, y: 50 }}
      animate={{ scale: 1, y: 0 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 group"
      aria-label="Contact on WhatsApp"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-[#25D366] rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity" />
        <div className="relative w-16 h-16 bg-[#25D366] text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl border-4 border-white/20">
          <MessageCircle size={32} fill="currentColor" className="text-white" />
        </div>
      </div>
    </motion.a>
  );
};