'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
       {/* Background accent */}
       <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#F7F8FC] rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="bg-white rounded-3xl border border-gray-200 shadow-xl shadow-gray-200/20 overflow-hidden flex flex-col md:flex-row">
          <div className="bg-[#111827] p-10 md:p-12 md:w-2/5 text-white flex flex-col justify-between">
            <div>
              <h2 className="font-serif text-3xl font-normal mb-4">Start Your Journey</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                Looking for a specific breed or just want to learn more about our process? Send us a message and we&apos;ll get back to you promptly.
              </p>
            </div>
            
            <div className="space-y-6">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">Location</p>
                <p className="text-sm text-gray-300">Anna Nagar East,<br/>Chennai, Tamil Nadu</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">Operating Hours</p>
                <p className="text-sm text-gray-300">Mon - Sun: 10:00 AM - 8:00 PM</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 font-bold">Direct WhatsApp</p>
                <p className="text-sm font-medium text-[#2F80ED]">+91 98765 43210</p>
              </div>
            </div>
          </div>
          
          <div className="p-10 md:p-12 md:w-3/5 bg-white">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
              >
                <div className="text-[#22C55E]">
                  <CheckCircle2 className="w-16 h-16 mx-auto" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-bold text-[#111827]">Request Received!</h3>
                <p className="text-[#6B7280]">Our team will reach out to you via WhatsApp shortly to discuss your future companion.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-sm font-medium text-[#111827]">Full Name</label>
                  <input 
                    suppressHydrationWarning
                    type="text" 
                    id="name" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/20 outline-none transition-all placeholder:text-gray-400"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-sm font-medium text-[#111827]">WhatsApp Number</label>
                  <input 
                    suppressHydrationWarning
                    type="tel" 
                    id="phone" 
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/20 outline-none transition-all placeholder:text-gray-400"
                    placeholder="+91"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="interest" className="text-sm font-medium text-[#111827]">Pet Interest</label>
                  <select 
                    suppressHydrationWarning
                    id="interest" 
                    defaultValue=""
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#2F80ED] focus:ring-2 focus:ring-[#2F80ED]/20 outline-none transition-all text-[#111827]"
                  >
                    <option value="" disabled>Select an option</option>
                    <option value="puppy">Puppy</option>
                    <option value="kitten">Kitten</option>
                    <option value="bird">Bird</option>
                    <option value="fish">Fish</option>
                    <option value="general">General Inquiry</option>
                  </select>
                </div>

                <button 
                  suppressHydrationWarning
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-[#111827] hover:bg-gray-800 text-white font-semibold shadow-lg shadow-gray-200 transition-colors mt-4"
                >
                  Send Inquiry
                </button>
                <p className="text-xs text-center text-gray-500 mt-4 leading-relaxed">
                  By submitting, you agree to receive WhatsApp communication from us.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
