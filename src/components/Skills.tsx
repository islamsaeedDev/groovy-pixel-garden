import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Code, FileCode, Braces, FileType, Layers, Grid3X3, Palette, GitBranch, Wrench } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import { fallbackSkills } from '@/lib/fallbackData';

type Skill = {
  id: string;
  name: string;
  category: string;
  level: number | null;
  order_index: number | null;
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'HTML/CSS': FileCode,
  'JavaScript/ES6': Braces,
  'React': Code,
  'TypeScript': FileType,
  'Redux': Layers,
  'Bootstrap': Grid3X3,
  'MUI': Palette,
  'Git': GitBranch,
};

const Skills = () => {
  const [technicalSkills, setTechnicalSkills] = useState<Skill[]>([]);
  const [tools, setTools] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await apiRequest<Skill[]>('/api/skills');
        if (!data || data.length === 0) {
          setTechnicalSkills(fallbackSkills.filter(s => s.category === 'Technical'));
          setTools(fallbackSkills.filter(s => s.category === 'Tools'));
        } else {
          setTechnicalSkills(data.filter(s => s.category === 'Technical'));
          setTools(data.filter(s => s.category === 'Tools'));
        }
      } catch {
        setTechnicalSkills(fallbackSkills.filter(s => s.category === 'Technical'));
        setTools(fallbackSkills.filter(s => s.category === 'Tools'));
      }
      setLoading(false);
    };

    fetchSkills();
  }, []);

  if (loading) {
    return (
      <section id="skills" className="py-20 section-gradient-light">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-pulse">Loading skills...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="skills" className="py-12 md:py-20 section-gradient-light">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Core Proficiencies
          </h2>
          <div className="w-20 md:w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Technical Skills</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {technicalSkills.map((skill) => {
                const IconComponent = iconMap[skill.name] || Wrench;
                return (
                  <Card
                    key={skill.id}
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
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Tools & Expertise</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              {tools.map((tool) => (
                <Card
                  key={tool.id}
                  className="bg-card hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 border-l-4 border-l-primary"
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className="w-2.5 h-2.5 bg-gradient-to-r from-primary to-accent rounded-full" />
                    <span className="text-foreground font-medium">{tool.name}</span>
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