import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, TrendingUp, Cpu, Database, Award } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const { eyebrow, title, subtitle, resumeUrl } = portfolioData.personalInfo;

  const scrollToSection = (href) => {
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navbarHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center overflow-hidden bg-portfolioBg">
      {/* Decorative abstract elements - grid pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #111111 1px, transparent 0)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Content */}
          <motion.div 
            className="lg:col-span-7 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Eyebrow */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-3 py-1 bg-accentGreenBg text-portfolioTextPrimary font-bold text-xs uppercase tracking-widest rounded-full mb-6 border border-portfolioBorder"
            >
              <Database className="w-3 h-3 text-accentGreen" />
              {eyebrow}
            </motion.div>

            {/* Title */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-portfolioTextPrimary leading-[1.1] tracking-tight mb-6"
            >
              {title}
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              variants={itemVariants}
              className="text-base md:text-lg text-portfolioTextSecondary font-medium leading-relaxed max-w-xl mb-8"
            >
              {subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={() => scrollToSection('#projects')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-portfolioTextPrimary text-white hover:bg-accentGreen px-6 py-3.5 rounded-full font-bold text-sm transition-colors duration-300 group"
              >
                View Projects
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <a
                href={resumeUrl}
                download="Muhammad_Shafi_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-portfolioSurface text-portfolioTextPrimary hover:bg-portfolioBorder border border-portfolioBorder px-6 py-3.5 rounded-full font-bold text-sm transition-colors duration-300"
                onClick={(e) => {
                  if(resumeUrl === '#') {
                    e.preventDefault();
                    alert("Resume download triggers here. In production, link this to Muhammad's resume PDF file.");
                  }
                }}
              >
                <FileText className="w-4 h-4 text-portfolioTextSecondary" />
                Download Resume
              </a>

              <button
                onClick={() => scrollToSection('#contact')}
                className="text-portfolioTextPrimary hover:text-accentGreen font-bold text-sm underline underline-offset-4 w-full sm:w-auto py-2 transition-colors duration-300"
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Premium Abstract Analytics Card */}
          <motion.div 
            className="lg:col-span-5 w-full flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full max-w-[420px] bg-portfolioSurface border border-portfolioBorder rounded-3xl p-6 shadow-xl shadow-portfolioTextPrimary/[0.02] relative">
              {/* Card Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-portfolioBorder">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-accentGreen" />
                  <span className="w-2.5 h-2.5 rounded-full bg-portfolioTextSecondary" />
                  <span className="w-2.5 h-2.5 rounded-full bg-portfolioBorder" />
                </div>
                <div className="text-[11px] font-bold text-portfolioTextSecondary uppercase tracking-wider bg-portfolioBg px-2 py-1 rounded-md">
                  Active Model Evaluation
                </div>
              </div>

              {/* KPI Mini Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-portfolioBg p-3.5 rounded-2xl border border-portfolioBorder/60">
                  <div className="text-[10px] font-bold text-portfolioTextSecondary uppercase tracking-wider mb-1">
                    Model Accuracy
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-xl font-extrabold text-portfolioTextPrimary">94.2%</span>
                    <span className="text-[10px] font-bold text-accentGreen flex items-center gap-0.5">
                      <TrendingUp className="w-2.5 h-2.5" /> +1.4%
                    </span>
                  </div>
                </div>

                <div className="bg-portfolioBg p-3.5 rounded-2xl border border-portfolioBorder/60">
                  <div className="text-[10px] font-bold text-portfolioTextSecondary uppercase tracking-wider mb-1">
                    Data Records
                  </div>
                  <div className="text-xl font-extrabold text-portfolioTextPrimary">1.28M</div>
                </div>
              </div>

              {/* Line Chart Widget */}
              <div className="bg-portfolioBg border border-portfolioBorder/60 rounded-2xl p-4 mb-6 relative overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold text-portfolioTextPrimary uppercase tracking-wider">
                    Loss Optimization Curves
                  </span>
                  <div className="flex gap-2">
                    <span className="text-[9px] font-semibold text-accentGreen flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accentGreen" /> Model A
                    </span>
                    <span className="text-[9px] font-semibold text-portfolioTextSecondary flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-portfolioTextSecondary" /> Baseline
                    </span>
                  </div>
                </div>
                
                {/* SVG Line Chart */}
                <div className="h-[120px] w-full relative">
                  <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                    {/* Grid lines */}
                    <line x1="0" y1="10" x2="100" y2="10" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="2,2" />
                    <line x1="0" y1="20" x2="100" y2="20" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="2,2" />
                    <line x1="0" y1="30" x2="100" y2="30" stroke="#E5E7E3" strokeWidth="0.25" strokeDasharray="2,2" />
                    
                    {/* Baseline path */}
                    <path
                      d="M0 32 L20 28 L40 29 L60 22 L80 20 L100 18"
                      fill="none"
                      stroke="#6B6B6B"
                      strokeWidth="0.5"
                      strokeDasharray="1,1"
                      opacity="0.6"
                    />

                    {/* Model A Path */}
                    <motion.path
                      d="M0 35 L20 22 L40 18 L60 10 L80 6 L100 4"
                      fill="none"
                      stroke="#6FA77A"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.5, delay: 0.8, ease: "easeInOut" }}
                    />
                    
                    {/* SVG data points */}
                    <circle cx="20" cy="22" r="1.5" fill="#6FA77A" />
                    <circle cx="60" cy="10" r="1.5" fill="#6FA77A" />
                    <circle cx="100" cy="4" r="1.5" fill="#6FA77A" />
                  </svg>
                </div>
              </div>

              {/* Bar Chart mini widget */}
              <div className="bg-portfolioBg border border-portfolioBorder/60 rounded-2xl p-4">
                <div className="text-[10px] font-bold text-portfolioTextSecondary uppercase tracking-wider mb-3 text-left">
                  Regional Performance Weights
                </div>
                <div className="flex items-end justify-between h-[50px] px-2">
                  {[
                    { val: '40%', name: 'R1', color: 'bg-accentGreen' },
                    { val: '75%', name: 'R2', color: 'bg-accentPurpleBg' },
                    { val: '55%', name: 'R3', color: 'bg-accentYellowBg' },
                    { val: '90%', name: 'R4', color: 'bg-accentBlueBg' },
                    { val: '65%', name: 'R5', color: 'bg-accentGreen' }
                  ].map((bar, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1.5 w-7">
                      <div className="w-full bg-portfolioBorder/40 rounded-t-md h-[40px] flex items-end">
                        <motion.div
                          className={`w-full rounded-t-md ${bar.color}`}
                          initial={{ height: '0%' }}
                          animate={{ height: bar.val }}
                          transition={{ duration: 0.8, delay: 1 + idx * 0.1, ease: 'easeOut' }}
                        />
                      </div>
                      <span className="text-[8px] font-bold text-portfolioTextSecondary">{bar.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating micro metrics */}
              <motion.div 
                className="absolute -bottom-4 -left-4 bg-portfolioSurface border border-portfolioBorder rounded-2xl p-3 shadow-lg flex items-center gap-2.5 max-w-[160px]"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.6, duration: 0.5 }}
              >
                <div className="p-1.5 rounded-lg bg-accentPurpleBg">
                  <Cpu className="w-4 h-4 text-portfolioTextPrimary" />
                </div>
                <div className="text-left">
                  <div className="text-[9px] font-extrabold text-portfolioTextSecondary uppercase tracking-wider">Features</div>
                  <div className="text-[13px] font-extrabold text-portfolioTextPrimary leading-none">34 variables</div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute -top-4 -right-4 bg-portfolioSurface border border-portfolioBorder rounded-2xl p-3 shadow-lg flex items-center gap-2.5 max-w-[160px]"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8, duration: 0.5 }}
              >
                <div className="p-1.5 rounded-lg bg-accentYellowBg">
                  <Award className="w-4 h-4 text-portfolioTextPrimary" />
                </div>
                <div className="text-left">
                  <div className="text-[9px] font-extrabold text-portfolioTextSecondary uppercase tracking-wider">Status</div>
                  <div className="text-[13px] font-extrabold text-portfolioTextPrimary leading-none">Production Ready</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
