import React from 'react';
import { motion } from 'framer-motion';
import { Database, BarChart2, Cpu, Settings, Check } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const skillsData = portfolioData.skills;

  // Map category to Lucide icon
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'data analysis':
        return <Database className="w-5 h-5 text-accentGreen" />;
      case 'visualization':
        return <BarChart2 className="w-5 h-5 text-portfolioTextPrimary" />;
      case 'machine learning':
        return <Cpu className="w-5 h-5 text-portfolioTextPrimary" />;
      default:
        return <Settings className="w-5 h-5 text-portfolioTextPrimary" />;
    }
  };

  // Assign background hover accent colors based on category index
  const getCategoryAccent = (idx) => {
    const accents = [
      'hover:border-accentGreen/30 hover:bg-accentGreenBg/10',
      'hover:border-accentPurpleBg/40 hover:bg-accentPurpleBg/10',
      'hover:border-accentYellowBg/40 hover:bg-accentYellowBg/10',
      'hover:border-accentBlueBg/30 hover:bg-accentBlueBg/10'
    ];
    return accents[idx % accents.length];
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="py-20 md:py-32 bg-portfolioBg border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">Skills & Tools</span>
        </div>

        {/* Heading */}
        <div className="max-w-2xl mb-16 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary mb-4">
            A Toolbox Tailored for Data Analytics
          </h2>
          <p className="text-base text-portfolioTextSecondary font-medium leading-relaxed">
            I leverage standard data libraries, visualization platforms, and machine learning models to build end-to-end analytical solutions.
          </p>
        </div>

        {/* Grid of Categories */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {skillsData.map((cat, idx) => (
            <motion.div
              key={cat.category}
              className={`bg-portfolioSurface border border-portfolioBorder p-8 rounded-3xl text-left transition-all duration-300 ${getCategoryAccent(idx)}`}
              variants={cardVariants}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-portfolioBorder/60">
                <div className="p-2.5 bg-portfolioBg rounded-xl border border-portfolioBorder/40">
                  {getCategoryIcon(cat.category)}
                </div>
                <h3 className="text-lg font-bold text-portfolioTextPrimary">
                  {cat.category}
                </h3>
              </div>

              {/* Skills Tags Container */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-portfolioBg hover:bg-portfolioSurface text-portfolioTextPrimary hover:text-accentGreen border border-portfolioBorder hover:border-accentGreen/30 rounded-full text-sm font-semibold transition-all duration-200 cursor-default"
                  >
                    <Check className="w-3.5 h-3.5 text-accentGreen" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
