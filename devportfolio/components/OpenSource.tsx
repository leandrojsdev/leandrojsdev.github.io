import React from 'react';
import { GitPullRequest, ArrowUpRight } from 'lucide-react';
import { CONTRIBUTIONS } from '../constants';

export const OpenSource: React.FC = () => {
  return (
    <section id="opensource" className="py-24 bg-gradient-to-b from-brand-dark to-brand-black border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Open Source Contributions</h2>
            <p className="text-gray-400 max-w-xl">
              Actively improving the ecosystem by fixing complex bugs and optimizing architectural patterns in widely used libraries.
            </p>
          </div>
          <div className="hidden md:block">
            <GitPullRequest className="w-16 h-16 text-brand-purple-matte/20" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {CONTRIBUTIONS.map((contrib) => (
            <div 
              key={contrib.id}
              className="bg-brand-black p-8 rounded-xl border border-gray-800 hover:border-brand-purple-matte/50 transition-all duration-300 group"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 text-xs font-semibold text-brand-purple-light bg-brand-purple-matte/10 rounded-full border border-brand-purple-matte/20">
                  {contrib.role}
                </span>
                <a href={contrib.link} className="text-gray-500 hover:text-white transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-purple-light transition-colors">
                {contrib.project}
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm leading-relaxed">
                {contrib.description}
              </p>
              
              <div className="pt-6 border-t border-gray-800">
                <p className="text-gray-300 text-sm italic">
                  "<span className="text-brand-silver">{contrib.impact}</span>"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};