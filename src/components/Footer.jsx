import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { name, email, github, linkedin } = portfolioData.personalInfo;
  const currentYear = new Date().getFullYear();

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-portfolioBg border-t border-portfolioBorder py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-portfolioBorder">

          {/* Left Column: branding */}
          <div className="text-left">
            <a
              href="#"
              onClick={handleLogoClick}
              className="text-lg font-extrabold tracking-tight text-portfolioTextPrimary hover:opacity-85 transition-opacity"
            >
              {name}
            </a>
            <p className="text-xs font-bold text-portfolioTextSecondary uppercase tracking-widest mt-1">
              Data Analyst • Data Scientist
            </p>
          </div>

          {/* Right Column: Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold text-portfolioTextSecondary">
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-portfolioTextPrimary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-portfolioTextPrimary transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${email}`}
              className="hover:text-portfolioTextPrimary transition-colors"
            >
              Email
            </a>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 text-[11px] font-bold text-portfolioTextSecondary uppercase tracking-wider text-left">
          <span>
            &copy; {currentYear} {name}. All rights reserved.
          </span>
          <span className="text-[10px]">

          </span>
        </div>

      </div>
    </footer>
  );
}
