import { motion } from "motion/react";
import { ArrowRight, CheckCircle } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-navy/5 skew-x-12 transform translate-x-1/4" />
      <div className="absolute top-1/4 left-10 -z-10 w-64 h-64 bg-teal/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal/10 text-teal text-xs font-bold uppercase tracking-wider mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal"></span>
            </span>
            2026 Applications Now Open
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-navy leading-[1.1] mb-6">
            Shape the Future of <span className="text-teal bg-navy px-2">Global</span> Communication.
          </h1>
          
          <p className="text-lg md:text-xl text-slate mb-8 max-w-xl leading-relaxed">
            Premium scholarships for the next generation of language technology pioneers. Pursue your linguistics and international tech studies with full financial backing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(100, 255, 218, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-teal text-navy px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-2 transition-all"
            >
              Apply for Scholarship <ArrowRight size={20} />
            </motion.button>
            <button className="px-8 py-4 rounded-full font-bold text-lg text-navy border-2 border-navy/10 hover:bg-navy/5 transition-all">
              View Eligibility
            </button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-slate">
            <div className="flex items-center gap-1">
              <CheckCircle size={16} className="text-teal" />
              <span>Full Tuition</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={16} className="text-teal" />
              <span>Monthly Stipend</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle size={16} className="text-teal" />
              <span>Mentorship</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl relative z-10">
            <img 
              src="https://picsum.photos/seed/linguistics/800/800" 
              alt="Student studying linguistics" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
          </div>
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 max-w-[240px] border border-navy/5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center text-teal font-bold">98%</div>
              <div className="text-xs font-bold text-navy uppercase tracking-tighter">Placement Rate</div>
            </div>
            <p className="text-xs text-slate leading-tight">Our graduates are leading teams at Google, DeepL, and OpenAI.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
