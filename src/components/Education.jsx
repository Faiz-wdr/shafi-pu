import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Education() {
  const educationData = portfolioData.education;

  return (
    <section id="education" className="py-20 md:py-32 bg-portfolioSurface border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">Education</span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-16 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary mb-4">
            Academic Background
          </h2>
          <p className="text-base text-portfolioTextSecondary font-medium leading-relaxed">
            My foundational education in Computer Science and Data Science tracks.
          </p>
        </div>

        {/* Education Cards */}
        <div className="max-w-4xl text-left">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              className="bg-portfolioBg border border-portfolioBorder p-8 rounded-3xl relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-portfolioTextPrimary/[0.01]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-4">
                  {/* Icon and Institution */}
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-portfolioSurface rounded-xl border border-portfolioBorder/60">
                      <GraduationCap className="w-5 h-5 text-accentGreen" />
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-portfolioTextPrimary">
                        {edu.degree}
                      </h3>
                      <p className="text-sm font-bold text-portfolioTextSecondary">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  {/* Details paragraph */}
                  <p className="text-sm font-semibold text-portfolioTextSecondary leading-relaxed pl-1">
                    {edu.details}
                  </p>
                </div>

                {/* Duration and track */}
                <div className="flex-shrink-0 flex flex-row md:flex-col items-start gap-3 mt-1 pl-1 md:pl-0">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-portfolioSurface border border-portfolioBorder rounded-full text-xs font-bold text-portfolioTextPrimary">
                    <Calendar className="w-3.5 h-3.5 text-accentGreen" />
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-accentGreenBg border border-accentGreen/10 rounded-full text-xs font-bold text-portfolioTextPrimary">
                    <BookOpen className="w-3.5 h-3.5 text-portfolioTextPrimary" />
                    {edu.specialization}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
