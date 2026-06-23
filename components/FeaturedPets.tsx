'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const pets = [
  { id: 1, name: 'Luna', breed: 'Golden Retriever', age: '8 Weeks', price: '₹25,000', available: true, image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 2, name: 'Milo', breed: 'Persian Cat', age: '10 Weeks', price: '₹15,000', available: true, image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 3, name: 'Rio', breed: 'Cockatiel', age: '4 Months', price: '₹3,500', available: true, image: 'https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 4, name: 'Bubbles', breed: 'Betta Fish', age: 'Adult', price: '₹250', available: true, image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 5, name: 'Bella', breed: 'Beagle', age: '9 Weeks', price: '₹18,000', available: false, image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 6, name: 'Simba', breed: 'British Shorthair', age: '12 Weeks', price: '₹35,000', available: true, image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&q=80&w=500&h=500' },
  { id: 7, name: 'Mango', breed: 'Sun Conure', age: '6 Months', price: '₹12,000', available: true, image: 'https://picsum.photos/seed/sunconure/500/500' },
  { id: 8, name: 'Charlie', breed: 'Labrador', age: '8 Weeks', price: '₹20,000', available: true, image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=500&h=500' },
];

export function FeaturedPets() {
  return (
    <section className="py-24 bg-[#F7F8FC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl md:text-4xl font-normal text-[#111827] mb-4"
            >
              Featured Companions
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#6B7280] text-lg leading-relaxed max-w-sm"
            >
              Meet some of our beautiful, healthy pets currently waiting for a loving home.
            </motion.p>
          </div>
          <div className="mt-6 md:mt-0">
             <a href="#contact" className="px-5 py-2.5 bg-[#2F80ED] text-white rounded-full text-sm font-semibold hover:bg-blue-600 transition-colors shadow-sm shadow-blue-200 inline-flex items-center gap-1 group">
               View All 
               <span className="transform group-hover:translate-x-1 transition-transform">→</span>
             </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pets.map((pet, index) => (
            <motion.div
              key={pet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col p-4"
            >
              <div className="relative aspect-square overflow-hidden bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <Image
                  src={pet.image}
                  alt={pet.name}
                  fill
                  referrerPolicy="no-referrer"
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase">
                    Vet Checked
                  </span>
                </div>
                {pet.available ? (
                   <div className="absolute top-3 right-3 px-2 py-1 bg-white text-[#22C55E] text-[10px] font-bold rounded uppercase border border-[#22C55E]/20">
                     Available
                   </div>
                ) : (
                   <div className="absolute top-3 right-3 px-2 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded uppercase border border-gray-200">
                     Reserved
                   </div>
                )}
              </div>
              <div className="pt-5 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-serif text-2xl font-medium text-[#111827]">{pet.name}</h3>
                  <span className="font-semibold text-[#111827]">{pet.price}</span>
                </div>
                <p className="text-[#6B7280] text-sm mb-4">{pet.breed}</p>
                <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#6B7280] flex items-center gap-1.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {pet.age}
                  </span>
                  <button suppressHydrationWarning className="text-[#2F80ED] text-sm font-semibold hover:text-blue-600 transition-colors">
                    Inquire
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
