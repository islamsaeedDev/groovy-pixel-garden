import { Card, CardContent } from '@/components/ui/card';
import { Code, FileCode, Braces, FileType, Layers, Grid3X3, Palette, GitBranch } from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'HTML/CSS', icon: FileCode },
    { name: 'JavaScript/ES6', icon: Braces },
    { name: 'React', icon: Code },
    { name: 'TypeScript', icon: FileType },
    { name: 'Redux', icon: Layers },
    { name: 'Bootstrap', icon: Grid3X3 },
    { name: 'MUI', icon: Palette },
    { name: 'Git', icon: GitBranch },
  ];

  const tools = [
    'Responsive Design', 'Git', 'REST APIs', 'UI/UX Design',
    'Performance Optimization', 'Testing & Debugging', 'Team Collaboration'
  ];

  return (
    <section id="skills" className="py-20 section-gradient-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Core Proficiencies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Technical Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {skills.map((skill) => {
                const IconComponent = skill.icon;
                return (
                  <Card
                    key={skill.name}
                    className="bg-card hover:shadow-md transition-all duration-200 hover:-translate-y-1 border-border/50"
                  >
                    <CardContent className="p-4 flex flex-col items-center gap-3 text-center">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <span className="text-foreground font-medium text-sm">{skill.name}</span>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Tools & Expertise</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {tools.map((tool) => (
                <Card
                  key={tool}
                  className="bg-card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border-l-4 border-l-primary"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-gradient-to-r from-primary to-accent rounded-full" />
                    <span className="text-foreground font-medium">{tool}</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
