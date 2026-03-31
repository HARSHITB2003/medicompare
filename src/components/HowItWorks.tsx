import React from 'react';
import { Search, Scale, PoundSterling } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <Search className="w-12 h-12 text-medical-teal" />,
    title: "Search Medicine",
    desc: "Enter the name and dosage of your prescription medicine."
  },
  {
    icon: <Scale className="w-12 h-12 text-blue-400" />,
    title: "Compare Prices",
    desc: "Instantly see price variations across UK pharmacies."
  },
  {
    icon: <PoundSterling className="w-12 h-12 text-green-400" />,
    title: "Save Money",
    desc: "Find the cheapest option and generic alternatives."
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16">How it works</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
        {steps.map((step, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="glass-card p-10 flex flex-col items-center text-center tilt-on-hover preserve-3d"
          >
            <div className="mb-6 bg-white/5 p-6 rounded-2xl shadow-inner group-hover:scale-110 transition-transform">
              {step.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
            <p className="text-gray-400 leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
