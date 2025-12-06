import { useEffect, useState } from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';

type Experience = {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string;
  technologies: string[] | null;
  order_index: number | null;
};

const Experience = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperiences = async () => {
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .order('order_index', { ascending: true });

      if (!error && data) {
        setExperiences(data);
      }
      setLoading(false);
    };

    fetchExperiences();
  }, []);

  if (loading) {
    return (
      <section id="experience" className="py-20 bg-background">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-pulse">Loading experience...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent" />
          
          <div className="space-y-8">
            {experiences.map((exp, index) => {
              const responsibilities = exp.description.split('. ').filter(Boolean);
              return (
                <div key={exp.id} className="relative animate-fade-in">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-background border-4 border-primary rounded-full shadow-lg z-10" />
                  
                  <div className="ml-20">
                    <Card className="bg-gradient-to-r from-primary to-accent border-0 text-primary-foreground hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5">
                      <CardContent className="p-6">
                        <div className="mb-4">
                          <h3 className="text-xl font-bold mb-2">{exp.title}</h3>
                          <div className="flex flex-wrap items-center gap-4 text-primary-foreground/90 text-sm">
                            <span className="flex items-center gap-1">
                              <Briefcase className="w-4 h-4" />
                              {exp.company}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {exp.period}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              Remote
                            </span>
                          </div>
                        </div>
                        
                        <ul className="space-y-2">
                          {responsibilities.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-3">
                              <div className="w-1.5 h-1.5 bg-primary-foreground/70 rounded-full mt-2 shrink-0" />
                              <p className="text-primary-foreground/90 text-sm leading-relaxed">{item}</p>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;