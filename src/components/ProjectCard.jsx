import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const { title, category, technologies, description, keyInsight, visualType } = project;

  // Render a premium abstract data-viz based on project.visualType
  const renderVisualMock = () => {
    switch (visualType) {
      case 'kpi-grid':
        return (
          <div className="grid grid-cols-2 gap-3 w-full h-full p-4 bg-portfolioBg rounded-2xl border border-portfolioBorder/60">
            <div className="bg-portfolioSurface p-3 rounded-xl border border-portfolioBorder flex flex-col justify-between">
              <span className="text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">Churn Risk</span>
              <span className="text-base font-extrabold text-portfolioTextPrimary">High (78%)</span>
            </div>
            <div className="bg-portfolioSurface p-3 rounded-xl border border-portfolioBorder flex flex-col justify-between">
              <span className="text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">Avg Tenure</span>
              <span className="text-base font-extrabold text-portfolioTextPrimary">&lt; 3 Months</span>
            </div>
            <div className="bg-portfolioSurface p-3 rounded-xl border border-portfolioBorder flex flex-col justify-between">
              <span className="text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">Retention Target</span>
              <span className="text-base font-extrabold text-accentGreen">Cohort A</span>
            </div>
            <div className="bg-portfolioSurface p-3 rounded-xl border border-portfolioBorder flex flex-col justify-between">
              <span className="text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">Loss Margin</span>
              <span className="text-base font-extrabold text-portfolioTextPrimary">18.2% Yr</span>
            </div>
          </div>
        );
      case 'bar-chart':
        return (
          <div className="w-full h-full p-4 bg-portfolioBg rounded-2xl border border-portfolioBorder/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">
              <span>Sales by Quarter</span>
              <span className="text-accentGreen">Total: $2.4M</span>
            </div>
            <div className="flex items-end justify-between h-[100px] px-2 pt-4">
              {[
                { h: '45%', l: 'Q1', c: 'bg-accentGreen' },
                { h: '65%', l: 'Q2', c: 'bg-accentPurpleBg' },
                { h: '85%', l: 'Q3', c: 'bg-accentYellowBg' },
                { h: '95%', l: 'Q4', c: 'bg-accentBlueBg' }
              ].map((bar, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5 w-8">
                  <div className="w-full bg-portfolioSurface rounded-t-md h-[80px] flex items-end border border-portfolioBorder/40">
                    <motion.div
                      className={`w-full rounded-t-md ${bar.c}`}
                      initial={{ height: '0%' }}
                      whileInView={{ height: bar.h }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.1 }}
                    />
                  </div>
                  <span className="text-[8px] font-bold text-portfolioTextSecondary">{bar.l}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 'line-chart':
        return (
          <div className="w-full h-full p-4 bg-portfolioBg rounded-2xl border border-portfolioBorder/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">
              <span>Monthly Cohort Retention</span>
              <span className="text-[9px] font-semibold text-portfolioTextPrimary">Active peak</span>
            </div>
            <div className="h-[90px] w-full mt-3">
              <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                <line x1="0" y1="10" x2="100" y2="10" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="1,1" />
                <line x1="0" y1="20" x2="100" y2="20" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="1,1" />
                <line x1="0" y1="30" x2="100" y2="30" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="1,1" />
                
                {/* Cohort 1 Path */}
                <motion.path
                  d="M0 35 L20 20 L40 18 L60 8 L80 12 L100 2"
                  fill="none"
                  stroke="#6FA77A"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                />
                
                {/* Cohort 2 Path */}
                <motion.path
                  d="M0 38 L20 30 L40 28 L60 20 L80 18 L100 12"
                  fill="none"
                  stroke="#6B6B6B"
                  strokeWidth="0.75"
                  strokeDasharray="2,2"
                  opacity="0.6"
                />
              </svg>
            </div>
          </div>
        );
      case 'scatter-plot':
        return (
          <div className="w-full h-full p-4 bg-portfolioBg rounded-2xl border border-portfolioBorder/60 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider">
              <span>Residual error variance</span>
              <span className="text-[9px] font-semibold text-portfolioTextPrimary">R² = 0.89</span>
            </div>
            <div className="h-[90px] w-full mt-2 relative">
              <svg className="w-full h-full" viewBox="0 0 100 40">
                {/* Regression Line */}
                <line x1="5" y1="35" x2="95" y2="5" stroke="#6FA77A" strokeWidth="0.75" />
                
                {/* Scatter dots */}
                <circle cx="10" cy="32" r="1.5" fill="#111111" opacity="0.6" />
                <circle cx="20" cy="28" r="1.5" fill="#E6DDF8" stroke="#111111" strokeWidth="0.25" />
                <circle cx="25" cy="30" r="1.5" fill="#F3F0A8" stroke="#111111" strokeWidth="0.25" />
                <circle cx="35" cy="20" r="1.5" fill="#DDEBDD" stroke="#111111" strokeWidth="0.25" />
                <circle cx="45" cy="18" r="1.5" fill="#E6DDF8" stroke="#111111" strokeWidth="0.25" />
                <circle cx="55" cy="25" r="1.5" fill="#111111" opacity="0.5" />
                <circle cx="65" cy="12" r="1.5" fill="#DDEBF7" stroke="#111111" strokeWidth="0.25" />
                <circle cx="75" cy="15" r="1.5" fill="#E6DDF8" stroke="#111111" strokeWidth="0.25" />
                <circle cx="80" cy="8" r="1.5" fill="#DDEBDD" stroke="#111111" strokeWidth="0.25" />
                <circle cx="90" cy="4" r="1.5" fill="#F3F0A8" stroke="#111111" strokeWidth="0.25" />
              </svg>
            </div>
          </div>
        );
      case 'donut-chart':
        return (
          <div className="w-full h-full p-4 bg-portfolioBg rounded-2xl border border-portfolioBorder/60 flex items-center justify-between">
            <div className="w-1/2 flex flex-col justify-center text-left">
              <span className="text-[9px] font-bold text-portfolioTextSecondary uppercase tracking-wider mb-2">Category Ratio</span>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold text-portfolioTextPrimary flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-accentGreen" /> Movies (68%)
                </span>
                <span className="text-[10px] font-bold text-portfolioTextPrimary flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-accentPurpleBg" /> TV Shows (32%)
                </span>
              </div>
            </div>
            <div className="w-1/2 flex justify-center items-center">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 32 32">
                <circle r="16" cx="16" cy="16" fill="transparent" stroke="#E6DDF8" strokeWidth="6" />
                <circle r="16" cx="16" cy="16" fill="transparent" stroke="#6FA77A" strokeWidth="6" 
                        strokeDasharray="68 100" />
                {/* Hole */}
                <circle r="10" cx="16" cy="16" fill="#F5F8F3" />
              </svg>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Check if we use large landscape or split columns depending on layout configuration
  const isLarge = index === 0 || index === 2;

  return (
    <motion.div
      className={`bg-portfolioSurface border border-portfolioBorder rounded-3xl overflow-hidden p-6 md:p-8 text-left transition-all duration-300 ${
        isLarge ? 'col-span-1 lg:col-span-2' : 'col-span-1'
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
    >
      <div className={`grid grid-cols-1 ${isLarge ? 'lg:grid-cols-12 gap-8' : 'gap-6'} items-center`}>
        
        {/* Project Content details */}
        <div className={isLarge ? 'lg:col-span-6 flex flex-col justify-between h-full' : ''}>
          <div>
            {/* Category & Technologies */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-bold text-accentGreen bg-accentGreenBg px-3 py-1 rounded-full border border-accentGreen/10 uppercase">
                {category}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-xl md:text-2xl font-extrabold text-portfolioTextPrimary mb-3">
              {title}
            </h3>

            {/* Description */}
            <p className="text-sm font-semibold text-portfolioTextSecondary mb-6 leading-relaxed">
              {description}
            </p>
          </div>

          <div>
            {/* Key Insight Highlight */}
            <div className="bg-portfolioBg border border-portfolioBorder/60 p-4 rounded-2xl">
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-portfolioTextSecondary uppercase tracking-wider mb-1">
                <Info className="w-3.5 h-3.5 text-accentGreen" />
                Key Insight
              </div>
              <p className="text-xs font-bold text-portfolioTextPrimary leading-relaxed">
                {keyInsight}
              </p>
            </div>
          </div>
        </div>

        {/* Visual Analytics Representation on Right */}
        <div className={`${isLarge ? 'lg:col-span-6' : 'w-full'} flex flex-col justify-center`}>
          <div className="relative group overflow-hidden rounded-2xl bg-portfolioBg border border-portfolioBorder flex items-center justify-center p-3 h-[180px]">
            {renderVisualMock()}
            <div className="absolute inset-0 bg-portfolioTextPrimary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none flex items-center justify-center">
              <span className="bg-portfolioSurface text-portfolioTextPrimary text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full border border-portfolioBorder shadow-sm">
                Project Visualization Preview
              </span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
