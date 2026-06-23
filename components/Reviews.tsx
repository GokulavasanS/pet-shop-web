'use client';

import { motion } from 'motion/react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Priya Rajan',
    location: 'Adyar, Chennai',
    text: 'We found our beautiful Golden Retriever through Paws & Tails. The process was transparent, and the puppy was incredibly healthy and well-socialized. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Arun Kumar',
    location: 'Anna Nagar, Chennai',
    text: 'Very professional pet shop in Chennai. They answered all my questions about bringing home a Persian kitten and provided great post-adoption support.',
    rating: 5,
  },
  {
    name: 'Sneha V.',
    location: 'Velachery, Chennai',
    text: 'Loved the calm environment and how ethical they are. They really care about the pets. Our Beagle is the joy of our home now.',
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#F7F8FC]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
           <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl md:text-4xl font-normal text-[#111827] mb-4"
            >
              Families Love Us
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#6B7280] text-lg leading-relaxed max-w-sm"
            >
              Hear from our happy pet parents across Chennai.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex text-[#F59E0B] mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-[#6B7280] text-base mb-6 leading-relaxed italic">
                  &quot;{review.text}&quot;
                </p>
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-semibold font-serif">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-[#111827]">{review.name}</p>
                  <p className="text-xs text-[#6B7280]">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
