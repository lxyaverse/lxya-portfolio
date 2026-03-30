import React, { useCallback } from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';

const Hero = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  const particlesConfig = {
    fullScreen: false,
    background: {
      color: {
        value: 'transparent'
      }
    },
    fpsLimit: 120,
    particles: {
      color: {
        value: ['#8b5cf6', '#3b82f6', '#6366f1']
      },
      links: {
        color: '#8b5cf6',
        distance: 150,
        enable: true,
        opacity: 0.3,
        width: 1
      },
      move: {
        enable: true,
        speed: 1,
        direction: 'none',
        random: false,
        straight: false,
        outModes: {
          default: 'bounce'
        }
      },
      number: {
        density: {
          enable: true,
          area: 800
        },
        value: 80
      },
      opacity: {
        value: 0.5
      },
      shape: {
        type: 'circle'
      },
      size: {
        value: { min: 1, max: 3 }
      }
    },
    detectRetina: true
  };

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}`;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900">
      {/* Particles Background */}
      <div className="absolute inset-0">
        <Particles
          id="tsparticles"
          init={particlesInit}
          options={particlesConfig}
          className="w-full h-full"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 text-center md:text-left space-y-6">
            <div className="space-y-2">
              <p className="text-purple-400 text-lg md:text-xl font-medium">Hello, I'm</p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                {personalInfo.name}
              </h1>
            </div>

            {/* Animated Typing Text */}
            <div className="h-12 md:h-16 flex items-center justify-center md:justify-start">
              <TypeAnimation
                sequence={[
                  personalInfo.roles[0],
                  2000,
                  personalInfo.roles[1],
                  2000,
                  personalInfo.roles[2],
                  2000
                ]}
                wrapper="span"
                speed={50}
                className="text-2xl sm:text-3xl md:text-4xl font-semibold bg-gradient-to-r from-purple-400 via-blue-500 to-purple-400 bg-clip-text text-transparent"
                repeat={Infinity}
              />
            </div>

            {/* Bio */}
            <p className="text-gray-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto md:mx-0">
              {personalInfo.bio}
            </p>

            {/* Social Links */}
            <div className="flex items-center justify-center md:justify-start space-x-4 pt-4">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-400 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
              >
                <Github className="h-5 w-5 text-gray-300" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 hover:bg-blue-600/30 border border-blue-500/30 hover:border-blue-400 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50"
              >
                <Linkedin className="h-5 w-5 text-gray-300" />
              </a>
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-800/50 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-400 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/50"
              >
                <Mail className="h-5 w-5 text-gray-300" />
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-6">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-[11rem] sm:min-w-[12rem] items-center justify-center bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-semibold rounded-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-105"
              >
                Contact Me
              </a>
              <Button
                onClick={() => scrollToSection('#projects')}
                variant="outline"
                className="h-auto min-w-[11rem] sm:min-w-[12rem] border-2 border-purple-500 text-purple-400 hover:bg-purple-500/20 px-6 sm:px-8 py-4 sm:py-5 text-base sm:text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                View My Work
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative">
              {/* Glowing rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 blur-3xl animate-pulse"></div>
              <div className="absolute inset-0 rounded-full border-2 border-purple-500/30 animate-spin" style={{ animationDuration: '10s' }}></div>
              <div className="absolute inset-4 rounded-full border-2 border-blue-500/30 animate-spin" style={{ animationDuration: '8s', animationDirection: 'reverse' }}></div>
              
              {/* Image */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/50">
                <img
                  src={personalInfo.profileImage}
                  alt={personalInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-purple-400" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

