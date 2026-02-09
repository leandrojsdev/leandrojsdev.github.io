import React, { useState, useEffect } from 'react';
import { Server, ShieldCheck, Workflow, Activity, Terminal, Code, Database } from 'lucide-react';
import { motion } from 'framer-motion';

const TerminalJourney: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [spinnerIndex, setSpinnerIndex] = useState(0);

  const stages = [
    {
      id: 1,
      title: "Foundations (2021-2022)",
      command: "./init_foundations.sh",
      texts: [
        "Initializing Dev Environment...",
        "Mastering Python & Go Syntax...",
        "Studying Data Structures...",
        "Building Independent Projects..."
      ],
      success: "Foundations Initialized.",
      color: "text-brand-purple-light",
      barColor: "bg-brand-purple-light"
    },
    {
      id: 2,
      title: "Engineering (2023-2024)",
      command: "./compile_architecture.bin",
      texts: [
        "Designing API Contracts...",
        "Modeling Complex Domains...",
        "Implementing Validation Layers...",
        "Enforcing Data Integrity..."
      ],
      success: "Architecture Compiled.",
      color: "text-brand-silver",
      barColor: "bg-brand-silver"
    },
    {
      id: 3,
      title: "Systems (Present)",
      command: "./deploy_systems.sh",
      texts: [
        "Optimizing Performance...",
        "Handling Edge Cases...",
        "Scaling Backend Architecture...",
        "Refining Abstractions..."
      ],
      success: "Systems Online.",
      color: "text-white",
      barColor: "bg-brand-purple-matte"
    }
  ];

  const spinnerChars = ['|', '/', '-', '\\'];

  useEffect(() => {
    const spinnerInterval = setInterval(() => {
      setSpinnerIndex((prev) => (prev + 1) % 4);
    }, 100);
    return () => clearInterval(spinnerInterval);
  }, []);

  useEffect(() => {
    // Reset state if we've gone past the last stage (looping)
    if (currentStage >= stages.length) {
      const resetTimeout = setTimeout(() => {
        setCurrentStage(0);
        setProgress(0);
        setCurrentTextIndex(0);
      }, 2000); // Pause before restarting
      return () => clearTimeout(resetTimeout);
    }

    const stage = stages[currentStage];
    let progressInterval: NodeJS.Timeout;
    let textInterval: NodeJS.Timeout;

    setProgress(0);
    setCurrentTextIndex(0);

    // Faster progress for smoother looping feel
    progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 1;
      });
    }, 40);

    textInterval = setInterval(() => {
      setCurrentTextIndex((prev) => {
        if (prev >= stage.texts.length - 1) return 0;
        return prev + 1;
      });
    }, 800);

    const stageTimeout = setTimeout(() => {
      setCurrentStage((prev) => prev + 1);
    }, 4000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
      clearTimeout(stageTimeout);
    };
  }, [currentStage]);

  return (
    <div className="bg-brand-black border border-white/10 rounded-2xl h-[450px] shadow-2xl relative z-10 overflow-hidden group flex flex-col font-mono text-xs">
      
      {/* Minimalist Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-brand-black z-20">
        <div className="flex gap-2 opacity-50">
          <div className="w-2 h-2 rounded-full bg-brand-silver/50"></div>
          <div className="w-2 h-2 rounded-full bg-brand-silver/50"></div>
          <div className="w-2 h-2 rounded-full bg-brand-silver/50"></div>
        </div>
        <div className="text-gray-500 font-medium tracking-widest uppercase flex items-center gap-2 text-[10px]">
          <Terminal className="w-3 h-3" />
          JOURNEY_LOG
        </div>
        <div className="w-4"></div> {/* Spacer for balance */}
      </div>

      {/* Terminal Content */}
      <div className="flex-1 p-6 relative z-10 overflow-y-auto text-brand-silver font-mono scrollbar-hide">
        
        <div className="space-y-8">
          {/* Historical Stages */}
          {stages.slice(0, currentStage).map((stage) => (
            <div key={stage.id} className="opacity-40 transition-opacity duration-500">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-gray-600">[{stage.title}]</span>
                <span className={stage.color}>{stage.command}</span>
              </div>
              <div className="pl-3 border-l border-white/10 ml-1">
                <div className="flex items-center gap-2 text-brand-purple-light mb-1">
                  <span>✓</span>
                  <span>{stage.success}</span>
                </div>
                <div className="w-32 h-0.5 bg-white/10 rounded-full">
                  <div className={`h-full ${stage.barColor} w-full`}></div>
                </div>
              </div>
            </div>
          ))}

          {/* Current Active Stage */}
          {currentStage < stages.length && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-white font-bold">[{stages[currentStage].title}]</span>
                <span className={`${stages[currentStage].color}`}>{stages[currentStage].command}</span>
              </div>
              
              <div className="pl-3 border-l border-brand-purple-matte ml-1 py-1">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-brand-purple-light font-bold">{spinnerChars[spinnerIndex]}</span>
                  <span className="text-white">{stages[currentStage].texts[currentTextIndex]}</span>
                </div>
                
                {/* Minimalist Progress Bar */}
                <div className="w-full max-w-sm">
                  <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>PROCESSING</span>
                    <span>{Math.round(progress)}%</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${stages[currentStage].barColor} transition-all duration-75`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Cursor */}
          <div className="mt-8 flex items-center gap-2 opacity-50">
            <span className="text-brand-purple-light">➜</span> 
            <span className="w-1.5 h-3 bg-brand-purple-light animate-pulse"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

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
                I am a software developer deeply focused on backend engineering and systems design. Since 2021, I have gone beyond the basics to build a rigorous foundation in API architecture, data modeling, and validation logic, ensuring that every system I build is grounded in correctness and scalability.
            </p>
            <p className="text-brand-silver text-lg leading-relaxed mb-8">
                My approach is practical and engineering-driven. I treat every project as a production system—focusing on clean abstractions, automated testing, and handling edge cases effectively. I build to solve actual problems, reasoning about trade-offs and performance rather than just following tutorials.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <Workflow className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Architectural Depth</h3>
                  <p className="text-gray-400 text-sm">Designing scalable APIs, optimizing database schemas, and handling concurrency.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Production Engineering</h3>
                  <p className="text-gray-400 text-sm">Implementing CI/CD, automated testing suites, and security best practices.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-brand-purple-matte/10 text-brand-purple-light">
                  <Server className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-1">Complex Problem Solving</h3>
                  <p className="text-gray-400 text-sm">Tackling distributed systems and performance bottlenecks.</p>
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
            <TerminalJourney />
            
            {/* Background accent */}
            <div className="absolute -top-4 -right-4 w-full h-full bg-brand-purple-matte/20 rounded-2xl -z-10 blur-sm"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
