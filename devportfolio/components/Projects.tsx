import React from 'react';
import { PROJECTS } from '../constants';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32 bg-brand-black relative">
       {/* Section Header */}
       <div className="max-w-[1400px] mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-brand-purple-matte font-bold text-lg">/</span>
              <span className="text-sm text-gray-400 uppercase tracking-widest">Selected Works</span>
            </div>
            <h2 className="font-display font-bold text-5xl md:text-6xl text-white">Featured<br/>Projects.</h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            A selection of projects that demonstrate expertise in backend architecture, data consistency, and system scalability.
          </p>
       </div>

      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-brand-card border border-white/5 rounded-2xl overflow-hidden hover:border-brand-purple-matte/30 transition-colors duration-500"
          >
            {/* Image Area */}
            <div className="aspect-[4/3] overflow-hidden relative">
              <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src={project.imageUrl} 
                alt={project.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Overlay Links */}
              <div className="absolute bottom-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                {project.githubUrl && (
                  <a href={project.githubUrl} className="p-3 bg-white text-black rounded-full hover:bg-brand-silver transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} className="p-3 bg-brand-black text-white rounded-full border border-white/20 hover:bg-brand-dark transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Content Area */}
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                 {project.tags.slice(0, 3).map(tag => (
                   <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-brand-silver border border-white/10 px-2 py-1 rounded">
                     {tag}
                   </span>
                 ))}
              </div>
              
              <h3 className="font-display font-bold text-2xl text-white mb-3 group-hover:text-brand-purple-light transition-colors">
                {project.title}
              </h3>
              
              <p className="text-gray-500 text-sm leading-relaxed mb-6 line-clamp-3">
                {project.description}
              </p>

              <div className="flex items-center text-xs font-bold uppercase tracking-widest text-brand-purple-matte group-hover:text-brand-purple-light transition-colors">
                Read Case Study <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};