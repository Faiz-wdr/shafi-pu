import React from 'react';
import { motion } from 'framer-motion';
import { Database, BarChart3, TrendingUp, HelpCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { statement, description, cards } = portfolioData.about;

  // Icon selector based on title
  const getIcon = (title) => {
    switch (title.toLowerCase()) {
      case 'data analysis':
        return <Database className="w-5 h-5 text-accentGreen" />;
      case 'data visualization':
        return <BarChart3 className="w-5 h-5 text-portfolioTextPrimary" />;
      case 'business intelligence':
        return <TrendingUp className="w-5 h-5 text-portfolioTextPrimary" />;
      default:
        return <HelpCircle className="w-5 h-5 text-portfolioTextPrimary" />;
    }
  };

  // Color mapper for card background
  const getBgColor = (accentColor) => {
    switch (accentColor) {
      case 'green':
        return 'bg-accentGreenBg border-accentGreen/10';
      case 'purple':
        return 'bg-accentPurpleBg border-accentPurpleBg/10';
      case 'blue':
        return 'bg-accentBlueBg border-accentBlueBg/10';
      default:
        return 'bg-portfolioBg border-portfolioBorder';
    }
  };

  return (
    <section id="about" className="py-20 md:py-32 bg-portfolioSurface border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">About Me</span>
        </div>

        {/* Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-16">
          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary leading-tight">
              {statement}
            </h2>
          </motion.div>

          <motion.div 
            className="lg:col-span-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-base md:text-lg text-portfolioTextSecondary leading-relaxed font-medium">
              {description}
            </p>
          </motion.div>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              className={`p-8 rounded-3xl border flex flex-col items-start text-left transition-all duration-300 ${getBgColor(card.accentColor)}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ 
                y: -6,
                boxShadow: "0 12px 24px -10px rgba(17,17,17,0.05)"
              }}
            >
              {/* Icon Container */}
              <div className="bg-portfolioSurface p-3 rounded-2xl border border-portfolioBorder/40 mb-6 shadow-sm">
                {getIcon(card.title)}
              </div>
              
              {/* Card Title */}
              <h3 className="text-xl font-bold text-portfolioTextPrimary mb-3">
                {card.title}
              </h3>
              
              {/* Card Description */}
              <p className="text-sm font-semibold text-portfolioTextSecondary leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
