import React from 'react';
import { Award, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';
import { motion } from 'framer-motion';

export const Certifications: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark border-t border-white/5 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple-matte/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Certifications & Training</h2>
            <p className="text-brand-silver text-sm max-w-lg">
              Continuous professional development focusing on architecture, database systems, and modern engineering practices.
            </p>
          </div>
          <div className="h-px bg-white/10 flex-1 ml-8 hidden md:block"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div 
              key={cert.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 hover:border-brand-purple-light/30 rounded-xl p-6 transition-all duration-300 overflow-hidden"
            >
              {/* Abstract Watermark */}
              <Award className="absolute -right-4 -bottom-4 w-32 h-32 text-white/[0.02] group-hover:text-brand-purple-light/[0.05] transition-colors duration-500 rotate-12" />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-brand-purple-light font-bold mb-1 block">
                      {cert.issuer}
                    </span>
                    <h3 className="text-lg font-bold text-white leading-tight group-hover:text-brand-purple-light transition-colors duration-300">
                      {cert.title}
                    </h3>
                  </div>
                  <div className="bg-white/5 border border-white/5 rounded px-2 py-1 flex flex-col items-end min-w-[80px]">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                      <Clock className="w-3 h-3" />
                      <span>{cert.hours}h</span>
                    </div>
                    <div className="text-[10px] text-gray-600 font-mono mt-0.5">
                      {cert.date.split(' ').slice(-1)[0]}
                    </div>
                  </div>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-white/10 to-transparent my-4"></div>
                
                <div className="flex flex-wrap gap-2">
                  {cert.details.map((detail, idx) => (
                    <span 
                      key={idx} 
                      className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 bg-black/20 px-2.5 py-1 rounded-full border border-white/5 group-hover:border-white/10 transition-colors"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 text-brand-purple-matte" />
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};