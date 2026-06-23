'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-blue-50/50 to-[#F7F8FC]">
      <div className="absolute inset-0 z-0">
         <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
         <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
         <div className="absolute -bottom-8 left-1/3 w-96 h-96 bg-amber-50 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#2F80ED] px-3 py-1 bg-blue-50 rounded-full inline-block mb-6">
            Chennai&apos;s Premier Boutique
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-normal leading-[1.1] text-[#111827] mb-6">
            Find Your Perfect <br className="hidden md:block"/><span className="italic text-[#2F80ED]">Pet Companion.</span>
          </h1>
          <p className="text-lg text-[#6B7280] leading-relaxed max-w-sm mx-auto mb-10">
            Healthy, vet-checked puppies, kittens, birds, and fish from trusted local breeders. Minimal stress, maximum joy.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#categories" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#111827] text-white font-semibold shadow-lg shadow-gray-200 hover:bg-gray-800 transition-colors">
              View Pets
            </a>
            <a href="#contact" className="w-full sm:w-auto px-8 py-4 border border-gray-200 bg-white text-[#111827] rounded-xl font-semibold hover:bg-gray-50 transition-colors">
              Contact Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
