import { useState, useEffect } from "react";
import { motion } from "motion/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-teal rounded-xl flex items-center justify-center font-bold text-navy shadow-lg shadow-teal/20">L</div>
          <span className={`font-bold text-2xl tracking-tight ${isScrolled ? "text-white" : "text-navy"}`}>LingoTek</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className={`text-sm font-medium hover:text-teal transition-colors ${isScrolled ? "text-slate-light" : "text-navy/70"}`}>How It Works</a>
          <a href="#benefits" className={`text-sm font-medium hover:text-teal transition-colors ${isScrolled ? "text-slate-light" : "text-navy/70"}`}>Benefits</a>
          <a href="#testimonials" className={`text-sm font-medium hover:text-teal transition-colors ${isScrolled ? "text-slate-light" : "text-navy/70"}`}>Success Stories</a>
          <button className="bg-teal hover:bg-teal-hover text-navy px-6 py-2.5 rounded-full font-bold text-sm transition-all transform hover:scale-105 shadow-lg shadow-teal/20">
            Apply Now
          </button>
        </div>

        <button className="md:hidden text-teal">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
