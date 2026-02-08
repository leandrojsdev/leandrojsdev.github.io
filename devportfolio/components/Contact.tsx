import React from 'react';
import { Mail, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-brand-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-purple-matte/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-brand-purple-matte/10 rounded-full mb-6 text-brand-purple-light">
            <Mail className="w-6 h-6" />
          </div>
          <h2 className="text-4xl font-bold text-white mb-4">Let's Build Something Scalable</h2>
          <p className="text-gray-400 text-lg">
            I am currently available for full-time opportunities. <br/>
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <form className="space-y-6 bg-brand-dark p-8 rounded-2xl border border-white/5 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
              <input 
                type="text" 
                id="name" 
                className="w-full bg-brand-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple-matte focus:ring-1 focus:ring-brand-purple-matte transition-all"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
              <input 
                type="email" 
                id="email" 
                className="w-full bg-brand-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple-matte focus:ring-1 focus:ring-brand-purple-matte transition-all"
                placeholder="john@example.com"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
            <textarea 
              id="message" 
              rows={4} 
              className="w-full bg-brand-black border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-purple-matte focus:ring-1 focus:ring-brand-purple-matte transition-all"
              placeholder="Hi, I'd like to discuss a potential role..."
            ></textarea>
          </div>

          <button 
            type="submit" 
            className="w-full bg-brand-purple-matte hover:bg-brand-purple-light text-white font-bold py-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-brand-purple-matte/20 hover:shadow-brand-purple-matte/40"
          >
            Send Message <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
};