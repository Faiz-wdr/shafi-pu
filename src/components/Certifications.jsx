import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const certificationsData = portfolioData.certifications;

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
    <section id="certifications" className="py-20 md:py-32 bg-portfolioBg border-b border-portfolioBorder">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        
        {/* Section Label */}
        <div className="flex items-center gap-2 mb-12">
          <span className="w-2 h-2 rounded-full bg-accentGreen" />
          <span className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest">Certifications</span>
        </div>

        {/* Section Title */}
        <div className="max-w-2xl mb-16 text-left">
          <h2 className="text-3xl md:text-4xl font-extrabold text-portfolioTextPrimary mb-4">
            Professional Credentials
          </h2>
          <p className="text-base text-portfolioTextSecondary font-medium leading-relaxed">
            Verified course specializations and professional examinations completed in analytical domains.
          </p>
        </div>

        {/* Certifications Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={idx}
              className="bg-portfolioSurface border border-portfolioBorder p-6 rounded-3xl text-left flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-accentGreen/30"
              variants={cardVariants}
              whileHover={{ y: -4 }}
            >
              <div>
                {/* Header: Icon & Year */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-portfolioBg rounded-xl border border-portfolioBorder">
                    <Award className="w-5 h-5 text-accentGreen" />
                  </div>
                  <span className="text-xs font-extrabold text-portfolioTextSecondary bg-portfolioBg px-2.5 py-1 rounded-full border border-portfolioBorder">
                    {cert.year}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-extrabold text-portfolioTextPrimary mb-1.5 leading-snug">
                  {cert.name}
                </h3>

                {/* Issuer */}
                <p className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-wider mb-6">
                  {cert.issuer}
                </p>
              </div>

              {/* View credential button */}
              <a
                href={cert.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  if (cert.link === '#') {
                    e.preventDefault();
                    alert("Credential verification link. In production, link this to the certificate verification page URL.");
                  }
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-portfolioTextPrimary hover:text-accentGreen transition-colors group w-max border-b border-portfolioTextPrimary hover:border-accentGreen pb-0.5"
              >
                Verify Credential
                <ExternalLink className="w-3 h-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
