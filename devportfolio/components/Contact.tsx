import React from 'react';
import { Mail, Send, MapPin, Github, Linkedin, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-dark relative overflow-hidden border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {/* Left Column: Context & Info */}
          <div>
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">Let's Connect</h2>
              <p className="text-brand-silver text-lg leading-relaxed">
                I'm actively seeking opportunities to build robust backend systems. 
                Whether you have a technical question or a potential role, I'd love to hear from you.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-lg text-brand-purple-light border border-white/5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Email</h3>
                  <a href="mailto:leandro@dev.com" className="text-gray-400 hover:text-brand-purple-light transition-colors">leandro@dev.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/5 rounded-lg text-brand-purple-light border border-white/5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-medium mb-1">Location</h3>
                  <p className="text-gray-400">Remote / Worldwide</p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 mt-8">
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">Social Profiles</h3>
                <div className="flex gap-4">
                  <a href="#" className="p-3 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
                    <Github className="w-5 h-5" />
                  </a>
                  <a href="#" className="p-3 bg-white/5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Minimalist Form */}
          <div className="bg-brand-black p-8 rounded-2xl border border-white/5 shadow-xl relative">
            {/* Subtle decorative glow */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-purple-matte/10 rounded-full blur-3xl pointer-events-none"></div>

            <form className="space-y-5 relative z-10">
              <div className="grid grid-cols-2 gap-5">
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="name" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-purple-light/50 focus:bg-white/[0.05] transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label htmlFor="email" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-purple-light/50 focus:bg-white/[0.05] transition-all"
                    placeholder="jane@company.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Subject</label>
                <select 
                  id="subject"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple-light/50 focus:bg-white/[0.05] transition-all appearance-none"
                >
                  <option className="bg-brand-black">Discuss a Project</option>
                  <option className="bg-brand-black">Job Opportunity</option>
                  <option className="bg-brand-black">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4} 
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-brand-purple-light/50 focus:bg-white/[0.05] transition-all resize-none"
                  placeholder="Hello, I'd like to talk about..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-white text-black font-bold py-3.5 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 mt-2"
              >
                Send Message <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};