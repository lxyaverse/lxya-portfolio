import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`;

  return (
    <footer className="bg-gray-950 border-t border-purple-500/20 py-8 md:py-12">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 overflow-x-clip">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-10 mb-10">
          <div className="flex flex-col items-center md:items-start text-center md:text-left md:justify-self-start">
            <h4 className="text-white font-bold tracking-wide mb-4">About</h4>
            <p className="text-gray-400/85 text-sm md:text-base font-light leading-relaxed max-w-sm">
              CS @ LNMIIT Jaipur • Full-Stack Developer & Open Source Contributor building AI & Web Products.
            </p>
          </div>

          <div className="flex flex-col items-center text-center md:justify-self-center">
            <h4 className="text-white font-bold tracking-wide mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Skills', 'Projects', 'Resume', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-purple-300 transition-all duration-200 text-sm hover:tracking-wide"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end md:justify-self-end">
            <div className="inline-flex flex-col items-center md:items-start">
              <h4 className="text-white font-bold tracking-wide mb-4">Connect</h4>
              <div className="flex justify-center md:justify-end gap-3">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-gray-800/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-400 rounded-lg transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5 text-gray-300" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-gray-800/50 hover:bg-blue-600/30 border border-blue-500/30 hover:border-blue-400 rounded-lg transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 text-gray-300" />
                </a>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-gray-800/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-400 rounded-lg transition-all duration-300 hover:scale-110 hover:-translate-y-0.5"
                  aria-label="Email"
                >
                  <Mail className="h-5 w-5 text-gray-300" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row md:justify-between items-center gap-3 text-center md:text-left">
            <p className="text-gray-400 text-sm">
              Copyright {currentYear} {personalInfo.name}. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center justify-center md:justify-end">
              Made with <Heart className="h-4 w-4 mx-1 text-red-500 fill-current" /> using React and Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
