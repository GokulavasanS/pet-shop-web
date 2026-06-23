'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Syringe, HeartHandshake, Truck } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Vet Checked',
    description: 'Every pet undergoes a thorough health screening by certified veterinarians before joining your family.',
  },
  {
    icon: Syringe,
    title: 'Vaccinated',
    description: 'Up-to-date on all essential vaccinations and deworming protocols for a healthy start.',
  },
  {
    icon: HeartHandshake,
    title: 'Ethical Breeding',
    description: 'We partner strictly with responsible, ethical breeders who prioritize animal welfare.',
  },
  {
    icon: Truck,
    title: 'Chennai Support',
    description: 'Safe, stress-free local delivery and dedicated post-adoption support within Chennai.',
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl md:text-4xl font-normal text-[#111827] mb-4"
          >
            The Paws & Tails Promise
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#6B7280] text-lg leading-relaxed"
          >
            We believe in transparency, health, and ethical practices to bring you the best companion.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
            >
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-[#2F80ED]">
                <feature.icon strokeWidth={1.5} className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-medium font-serif text-[#111827] mb-3">{feature.title}</h3>
              <p className="text-[#6B7280] leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
