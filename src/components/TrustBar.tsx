import { motion } from "motion/react";

const partners = [
  "Stanford University",
  "MIT",
  "Oxford University",
  "Google AI",
  "DeepL",
  "Microsoft Research",
  "Cambridge University",
  "Meta AI",
  "ETH Zurich"
];

export function TrustBar() {
  return (
    <section className="py-12 bg-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <p className="text-teal/60 text-xs font-bold uppercase tracking-[0.2em]">Partnered with leading institutions worldwide</p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <div className="py-4 animate-marquee whitespace-nowrap flex items-center">
          {Array(2).fill(0).map((_, i) => (
            <div key={i} className="flex items-center">
              {partners.map((partner) => (
                <span 
                  key={partner} 
                  className="mx-12 text-2xl md:text-3xl font-bold text-white/20 hover:text-teal transition-colors cursor-default"
                >
                  {partner}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
