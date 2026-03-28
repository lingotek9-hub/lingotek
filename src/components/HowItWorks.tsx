import { motion } from "motion/react";
import { Search, FileText, Award } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Check Eligibility",
    description: "Complete our quick 2-minute assessment to see if you qualify for our premium funding tiers."
  },
  {
    icon: FileText,
    title: "Submit Application",
    description: "Upload your academic records, vision statement, and research interests through our secure portal."
  },
  {
    icon: Award,
    title: "Interview & Award",
    description: "Meet our board of experts for a final interview and receive your full scholarship award."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">How It Works</h2>
          <p className="text-slate text-lg">We've streamlined our application process to ensure the brightest minds get the support they need without the bureaucratic hurdles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative group"
            >
              <div className="mb-8 w-20 h-20 bg-navy rounded-2xl flex items-center justify-center text-teal transform transition-transform group-hover:-translate-y-2 group-hover:rotate-3 shadow-xl shadow-navy/10">
                <step.icon size={32} />
              </div>
              
              <div className="absolute top-0 right-0 text-8xl font-bold text-navy/5 -z-10 select-none">
                0{index + 1}
              </div>

              <h3 className="text-2xl font-bold text-navy mb-4">{step.title}</h3>
              <p className="text-slate leading-relaxed">{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-6 text-teal/20">
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                    <path d="M1 10H39M39 10L30 1M39 10L30 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
