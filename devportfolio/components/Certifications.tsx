import React from 'react';
import { Award, Clock, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../constants';

export const Certifications: React.FC = () => {
  return (
    <section className="py-24 bg-brand-dark border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Certifications & Training</h2>
        
        <div className="space-y-6">
          {CERTIFICATIONS.map((cert) => (
            <div 
              key={cert.id}
              className="bg-brand-black p-6 rounded-lg border border-gray-800 hover:border-brand-purple-matte/30 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-brand-purple-matte/10 rounded text-brand-purple-light">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{cert.title}</h3>
                    <p className="text-brand-silver text-sm">{cert.issuer}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 font-mono">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{cert.hours} Hours</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{cert.date}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 pl-0 md:pl-14">
                {cert.details.map((detail, idx) => (
                  <span key={idx} className="text-xs text-gray-400 bg-gray-900 px-2 py-1 rounded border border-gray-800">
                    {detail}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};