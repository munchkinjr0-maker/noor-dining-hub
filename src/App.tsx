import React from "react";
import { Toaster } from "sonner";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { MenuHighlights } from "./components/sections/MenuHighlights";
import { Testimonials } from "./components/sections/Testimonials";
import { Gallery } from "./components/sections/Gallery";
import { Contact } from "./components/sections/Contact";
import { CTASection } from "./components/sections/CTASection";
import { WhatsAppButton } from "./components/WhatsAppButton";

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-stone-900 selection:bg-amber-100 selection:text-amber-900 scroll-smooth">
      <Toaster position="bottom-left" richColors />
      <Header />
      
      <main>
        <Hero />
        <About />
        <MenuHighlights />
        <Testimonials />
        <Gallery />
        <CTASection />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;