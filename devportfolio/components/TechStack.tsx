import React from 'react';
import { SKILLS } from '../constants';

export const TechStack: React.FC = () => {
  return (
    <section id="skills" className="py-32 bg-brand-dark relative border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-20">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">Technical <br/>Arsenals.</h2>
          <div className="w-20 h-1 bg-brand-purple-matte"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden">
          {SKILLS.map((category, idx) => (
            <div 
              key={idx} 
              className="bg-brand-black p-12 hover:bg-brand-card transition-colors duration-500 group"
            >
              <h3 className="text-lg font-display font-bold text-white mb-8 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-brand-purple-dark group-hover:bg-brand-purple-matte transition-colors"></span>
                {category.title}
              </h3>
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center justify-between group/skill">
                    <div className="flex items-center gap-4 text-gray-400 group-hover/skill:text-gray-200 transition-colors">
                      {skill.icon && <skill.icon className="w-5 h-5 text-brand-purple-matte/50 group-hover/skill:text-brand-purple-matte transition-colors" />}
                      <span className="font-medium">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};