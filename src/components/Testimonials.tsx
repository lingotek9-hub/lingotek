import { motion } from "motion/react";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "LingoTek didn't just fund my degree; they opened doors to the NLP industry I never knew existed. The community is incredible.",
    author: "Sarah Chen",
    role: "NLP Researcher, MIT '25",
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    quote: "The mentorship program was life-changing. I'm now leading a research team at a major AI lab thanks to the connections I made.",
    author: "David Miller",
    role: "AI Lead, Oxford '24",
    avatar: "https://i.pravatar.cc/150?u=david"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Success Stories</h2>
          <p className="text-slate text-lg">Hear from the scholars who are defining the future of linguistics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-white p-10 rounded-3xl shadow-xl border border-navy/5 relative"
            >
              <div className="flex gap-1 mb-6">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} size={18} className="fill-teal text-teal" />
                ))}
              </div>
              
              <p className="text-xl text-navy italic mb-8 leading-relaxed">"{t.quote}"</p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={t.avatar} 
                  alt={t.author} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-teal"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-navy">{t.author}</h4>
                  <p className="text-sm text-slate">{t.role}</p>
                </div>
              </div>
              
              <div className="absolute top-10 right-10 text-teal/10">
                <svg width="60" height="45" viewBox="0 0 60 45" fill="currentColor">
                  <path d="M13.5 0C6.04416 0 0 6.04416 0 13.5C0 20.9558 6.04416 27 13.5 27H18C18 36.9411 9.94112 45 0 45V45C12.4264 45 22.5 34.9264 22.5 22.5V13.5C22.5 6.04416 16.4558 0 9 0H13.5Z" />
                  <path d="M51 0C43.5442 0 37.5 6.04416 37.5 13.5C37.5 20.9558 43.5442 27 51 27H55.5C55.5 36.9411 47.4411 45 37.5 45V45C49.9264 45 60 34.9264 60 22.5V13.5C60 6.04416 53.9558 0 46.5 0H51Z" />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
