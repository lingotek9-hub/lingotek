import { motion } from "motion/react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { TrustBar } from "./components/TrustBar";
import { HowItWorks } from "./components/HowItWorks";
import { ValueProps } from "./components/ValueProps";
import { Testimonials } from "./components/Testimonials";
import { FinalCTA } from "./components/FinalCTA";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <HeroSection />
        <TrustBar />
        <HowItWorks />
        <ValueProps />
        <Testimonials />
        <FinalCTA />
      </main>
      <footer className="bg-navy py-12 px-6 border-t border-teal/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-teal rounded-lg flex items-center justify-center font-bold text-navy">L</div>
            <span className="text-white font-bold text-xl tracking-tight">LingoTek</span>
          </div>
          <div className="text-slate text-sm">
            © 2026 LingoTek Scholarship Fund. All rights reserved.
          </div>
          <div className="flex gap-6 text-slate text-sm">
            <a href="#" className="hover:text-teal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-teal transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
