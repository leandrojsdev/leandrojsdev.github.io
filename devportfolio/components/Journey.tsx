import React from 'react';
import { BookOpen, Rocket, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const Journey: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">My Professional Journey</h2>
          <div className="h-1 w-20 bg-brand-purple-matte mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-brand-silver text-lg leading-relaxed mb-6">
              Since 2021, I have dedicated myself to an intensive, self-directed study of software engineering. 
              My journey is defined by disciplined learning and a relentless pursuit of technical excellence.
            </p>
            <p className="text-brand-silver text-lg leading-relaxed mb-8">
              While I may be early in my professional tenure, my foundational knowledge exceeds typical entry-level boundaries. 
              I don't just write code; I study <span className="text-white font-semibold">architecture, scalability, and maintainability</span>. 
              My approach combines the robustness of backend systems with modern development practices.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Continuous Learning</h3>
                  <p className="text-gray-400 text-sm">Over 300+ hours of specialized coursework in Python, Go, and SQL.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Open Source Impact</h3>
                  <p className="text-gray-400 text-sm">Active contributor improving core frameworks like Django Ninja.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Engineering Best Practices</h3>
                  <p className="text-gray-400 text-sm">Focus on TDD, Clean Architecture, and Design Patterns.</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Abstract representation of code/structure */}
            <div className="bg-brand-black border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl relative z-10">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <div className="ml-auto text-xs text-gray-500 font-mono">main.py</div>
              </div>
              <div className="space-y-3 font-mono text-sm">
                <div className="text-purple-400">class <span className="text-yellow-300">BackendEngineer</span>:</div>
                <div className="pl-4 text-gray-400">def <span className="text-blue-400">__init__</span>(self):</div>
                <div className="pl-8 text-gray-300">self.stack = [<span className="text-green-400">"Python"</span>, <span className="text-green-400">"Go"</span>]</div>
                <div className="pl-8 text-gray-300">self.passion = <span className="text-blue-300">True</span></div>
                <div className="pl-8 text-gray-300">self.goals = <span className="text-green-400">"Build Scalable Systems"</span></div>
                <br/>
                <div className="pl-4 text-gray-400">def <span className="text-blue-400">solve_problem</span>(self, complexity):</div>
                <div className="pl-8 text-purple-400">return <span className="text-gray-300">Architecture.design(complexity)</span></div>
              </div>
            </div>
            {/* Background accent */}
            <div className="absolute -top-4 -right-4 w-full h-full bg-brand-purple-matte/20 rounded-2xl -z-10 blur-sm"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};