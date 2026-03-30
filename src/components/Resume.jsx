import React from 'react';
import { Download, Briefcase, GraduationCap, Award } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { experience, education, personalInfo } from '../data/mock';

const Resume = () => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = personalInfo.resumeUrl;
    link.download = 'Lakshya_Mittal_Resume.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="py-20 md:py-32 bg-gray-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">Resume</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            My professional journey and educational background
          </p>
          <Button
            onClick={handleDownload}
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-purple-500/50 hover:shadow-purple-500/70 transition-all duration-300 hover:scale-105"
          >
            <Download className="h-5 w-5 mr-2" />
            Download Resume
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30">
                <Briefcase className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Work Experience</h3>
            </div>

            <div className="space-y-6">
              {experience.map((item, index) => (
                <Card
                  key={item.id}
                  className="relative bg-gray-800/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/20"
                  style={{
                    animationDelay: `${index * 100}ms`
                  }}
                >
                  <div className="absolute -left-3 top-8 w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full border-4 border-gray-950"></div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">{item.title}</h4>
                        <p className="text-purple-400 font-semibold">{item.company}</p>
                      </div>
                      <Award className="h-5 w-5 text-purple-400 flex-shrink-0" />
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <span>{item.location}</span>
                      <span className="mx-2">•</span>
                      <span>{item.period}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30">
                <GraduationCap className="h-6 w-6 text-purple-400" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((item, index) => (
                <Card
                  key={item.id}
                  className="relative bg-gray-800/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:shadow-xl hover:shadow-purple-500/20"
                  style={{
                    animationDelay: `${index * 100 + 50}ms`
                  }}
                >
                  <div className="absolute -left-3 top-8 w-6 h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full border-4 border-gray-950"></div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xl font-bold text-white mb-1">{item.degree}</h4>
                        <p className="text-blue-400 font-semibold">{item.institution}</p>
                      </div>
                      <GraduationCap className="h-5 w-5 text-blue-400 flex-shrink-0" />
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <span>{item.location}</span>
                      <span className="mx-2">•</span>
                      <span>{item.period}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
