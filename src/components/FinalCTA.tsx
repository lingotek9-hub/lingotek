import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-navy rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Decorative background */}
          <div className="absolute top-0 left-0 w-full h-full -z-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>

          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Your Vision, Funded.</h2>
          <p className="text-slate-light text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Applications for the 2026 Academic Year close in <span className="text-teal font-bold">14 days</span>. Don't miss your chance to join the next cohort of pioneers.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-teal text-navy px-10 py-5 rounded-full font-bold text-xl flex items-center gap-3 shadow-xl shadow-teal/20"
            >
              Start My Application <ArrowRight size={24} />
            </motion.button>
            <div className="text-slate-light/60 text-sm">
              Takes less than 5 minutes to start
            </div>
          </div>
          
          <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-teal text-2xl font-bold mb-1">$25M+</div>
              <div className="text-slate-light text-xs uppercase tracking-widest">Total Funded</div>
            </div>
            <div>
              <div className="text-teal text-2xl font-bold mb-1">500+</div>
              <div className="text-slate-light text-xs uppercase tracking-widest">Scholars</div>
            </div>
            <div>
              <div className="text-teal text-2xl font-bold mb-1">45</div>
              <div className="text-slate-light text-xs uppercase tracking-widest">Countries</div>
            </div>
            <div>
              <div className="text-teal text-2xl font-bold mb-1">120+</div>
              <div className="text-slate-light text-xs uppercase tracking-widest">Universities</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
