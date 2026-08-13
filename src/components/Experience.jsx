import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const experienceData = portfolioData.experience;

  return (
    <section id="experience" className="py-20 md:py-32 bg-portfolioBg border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">Experience</span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-16 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary mb-4">
            Professional Experience
          </h2>
          <p className="text-base text-portfolioTextSecondary font-medium leading-relaxed">
            A chronological look at my analytical work, internships, and data research roles.
          </p>
        </div>

        {/* Timeline Stacked Cards Layout */}
        <div className="max-w-4xl space-y-8 text-left">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              className="bg-portfolioSurface border border-portfolioBorder p-8 rounded-3xl relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-portfolioTextPrimary/[0.01]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Meta details (Col 4) */}
                <div className="md:col-span-4 space-y-3">
                  {/* Duration badge */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-portfolioBg border border-portfolioBorder rounded-full text-xs font-bold text-portfolioTextPrimary">
                    <Calendar className="w-3.5 h-3.5 text-accentGreen" />
                    {exp.duration}
                  </span>
                  
                  {/* Company & Location */}
                  <div className="space-y-1">
                    <h4 className="text-lg font-extrabold text-portfolioTextPrimary">
                      {exp.company}
                    </h4>
                    <span className="text-xs font-semibold text-portfolioTextSecondary flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-portfolioTextSecondary" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Role Details (Col 8) */}
                <div className="md:col-span-8 space-y-4">
                  <h3 className="text-xl font-extrabold text-portfolioTextPrimary">
                    {exp.role}
                  </h3>
                  
                  <p className="text-sm font-semibold text-portfolioTextSecondary leading-relaxed">
                    {exp.description}
                  </p>
                  
                  {/* Bullet Responsibilities */}
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="text-sm font-semibold text-portfolioTextPrimary flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-accentGreen mt-2 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
