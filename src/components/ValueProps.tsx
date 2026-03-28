import { motion } from "motion/react";
import { Check } from "lucide-react";

const props = [
  {
    title: "Full Tuition Coverage",
    description: "We remove the financial barrier to elite education. Our scholarships cover 100% of your tuition fees at any of our partner institutions, allowing you to focus entirely on your research and studies.",
    image: "https://picsum.photos/seed/tuition/600/400",
    benefits: ["No student debt", "Direct university payments", "Extended research funding"]
  },
  {
    title: "Industry Mentorship",
    description: "Connect with experts at top tech firms. Every LingoTek scholar is paired with a senior mentor from companies like Google AI or DeepL to guide your career path and provide real-world insights.",
    image: "https://picsum.photos/seed/mentor/600/400",
    benefits: ["Monthly 1-on-1 sessions", "Internship fast-tracking", "Project collaboration"]
  },
  {
    title: "Global Network",
    description: "Join an exclusive community of linguistics innovators. Gain access to private conferences, alumni networks, and collaborative research opportunities across five continents.",
    image: "https://picsum.photos/seed/network/600/400",
    benefits: ["Annual scholar summit", "Private job board", "Lifelong alumni status"]
  }
];

export function ValueProps() {
  return (
    <section id="benefits" className="py-24 bg-navy/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-6">Why LingoTek?</h2>
          <p className="text-slate text-lg max-w-2xl mx-auto">We provide more than just funding. We provide a launchpad for your career in language technology.</p>
        </div>

        <div className="space-y-32">
          {props.map((prop, index) => (
            <div key={index} className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-center`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1"
              >
                <h3 className="text-3xl font-bold text-navy mb-6">{prop.title}</h3>
                <p className="text-slate text-lg mb-8 leading-relaxed">{prop.description}</p>
                <ul className="space-y-4">
                  {prop.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-navy font-medium">
                      <div className="w-6 h-6 rounded-full bg-teal/20 flex items-center justify-center text-teal">
                        <Check size={14} />
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex-1 w-full"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-teal/10 rounded-3xl -z-10 transform rotate-3" />
                  <img 
                    src={prop.image} 
                    alt={prop.title} 
                    className="w-full h-auto rounded-2xl shadow-2xl"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
