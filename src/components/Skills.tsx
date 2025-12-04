import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

const Skills = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90 },
    { name: 'JavaScript/ES6', level: 85 },
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 80 },
    { name: 'Redux', level: 75 },
    { name: 'Bootstrap', level: 85 },
    { name: 'MUI', level: 80 },
    { name: 'Git', level: 85 },
  ];

  const tools = [
    'Responsive Design', 'Git', 'REST APIs', 'UI/UX Design',
    'Performance Optimization', 'Testing & Debugging', 'Team Collaboration'
  ];

  return (
    <section id="skills" className="py-20 section-gradient-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Core Proficiencies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-bold text-foreground mb-6">Technical Skills</h3>
            <div className="space-y-5">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-foreground font-medium">{skill.name}</span>
                    <span className="text-muted-foreground text-sm">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Technologies */}
          <div className="animate-fade-in">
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
