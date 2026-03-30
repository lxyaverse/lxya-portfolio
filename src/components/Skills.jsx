import React from 'react';
import { Code, Blocks, Brain } from 'lucide-react';
import { Card } from './ui/card';
import { skills } from '../data/mock';

const iconMap = {
  code: Code,
  blocks: Blocks,
  brain: Brain
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 md:py-32 bg-gray-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my technical expertise and proficiency across various domains
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const IconComponent = iconMap[skill.icon];
            return (
              <Card
                key={skill.id}
                className="relative group bg-gray-800/50 backdrop-blur-sm border-purple-500/20 hover:border-purple-400/50 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 overflow-hidden"
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative p-6 md:p-8 space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg border border-purple-500/30 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="h-6 w-6 md:h-8 md:w-8 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-white">
                        {skill.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-gray-400 text-sm md:text-base">
                    {skill.description}
                  </p>

                  <div className="space-y-4 pt-2">
                    {skill.technologies.map((tech) => (
                      <div key={tech.name} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium text-gray-300">
                            {tech.name}
                          </span>
                          <span className="text-sm font-semibold text-purple-400">
                            {tech.level}%
                          </span>
                        </div>
                        <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
                            style={{
                              width: `${tech.level}%`,
                              boxShadow: '0 0 10px rgba(139, 92, 246, 0.5)'
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
