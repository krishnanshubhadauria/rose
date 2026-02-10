import React from 'react';
import { Code2, Database, BarChart3, Settings } from 'lucide-react';
import { skills } from '../data/mock';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages & Query",
      icon: Code2,
      items: skills.languages,
      type: "progress"
    },
    {
      title: "Data Libraries",
      icon: Database,
      items: skills.libraries,
      type: "progress"
    },
    {
      title: "BI & Visualization",
      icon: BarChart3,
      items: skills.biTools,
      type: "progress"
    }
  ];

  return (
    <section id="skills" className="py-24 lg:py-32 bg-[#F2F2F2] grid-bg">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <span className="label-text text-[rgba(35,35,35,0.5)] mb-4 block">What I Do</span>
          <h2 className="section-title">Skills & Expertise</h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="card-sharp p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-[#38FF62]">
                  <category.icon className="w-5 h-5 text-[#232323]" />
                </div>
                <h3 className="font-mono text-sm uppercase tracking-wider">{category.title}</h3>
              </div>
              <div className="space-y-4">
                {category.items.map((skill, skillIdx) => (
                  <div key={skillIdx}>
                    <div className="flex justify-between mb-2">
                      <span className="font-body text-sm">{skill.name}</span>
                      <span className="font-mono text-xs text-[rgba(35,35,35,0.5)]">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-[rgba(35,35,35,0.1)] relative">
                      <div
                        className="h-full bg-[#232323] transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Analytics & Tools Tags */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Analytics */}
          <div className="card-sharp p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-[#232323]">
                <BarChart3 className="w-5 h-5 text-[#38FF62]" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-wider">Analytics</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.analytics.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-[rgba(35,35,35,0.05)] font-mono text-xs uppercase tracking-wider border border-[rgba(35,35,35,0.1)] hover:border-[#38FF62] transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div className="card-sharp p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-[#38FF62]">
                <Settings className="w-5 h-5 text-[#232323]" />
              </div>
              <h3 className="font-mono text-sm uppercase tracking-wider">Tools & Cloud</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-[rgba(35,35,35,0.05)] font-mono text-xs uppercase tracking-wider border border-[rgba(35,35,35,0.1)] hover:border-[#38FF62] transition-colors cursor-default"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;