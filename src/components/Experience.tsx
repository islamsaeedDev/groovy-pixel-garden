import { Calendar, MapPin, Briefcase } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const experiences = [
  {
    title: "Frontend Developer",
    company: "Freelancer",
    type: "Freelance",
    duration: "Current",
    location: "Remote",
    responsibilities: [
      "Develop responsive web applications using React, TypeScript, and modern frontend technologies",
      "Create custom UI components and implement pixel-perfect designs from Figma mockups",
      "Collaborate with clients to understand requirements and deliver high-quality solutions",
      "Optimize applications for performance and ensure cross-browser compatibility"
    ],
  },
  {
    title: "Front End Developer",
    company: "Penta-b",
    type: "Full-time",
    duration: "2y 9 months",
    location: "Remote",
    responsibilities: [
      "Translate design mockups and wireframes into high-quality, responsive, front-end code",
      "Develop and maintain reusable code components for future use",
      "Collaborate with back-end developers to integrate front-end with server-side logic",
      "Conduct thorough testing and debugging to ensure quality and performance"
    ],
  },
  {
    title: "UI Developer",
    company: "Mostaql",
    type: "Freelance",
    duration: "Previous Projects",
    location: "Remote",
    responsibilities: [
      "Develop new user-facing features optimized for smartphones",
      "Ensure the technical feasibility of UI/UX designs",
      "Collaborate with team members and stakeholders"
    ],
  }
];

const Experience = () => {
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
            {experiences.map((exp, index) => (
              <div key={index} className="relative animate-fade-in">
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
                            {exp.duration}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      
                      <ul className="space-y-2">
                        {exp.responsibilities.map((item, idx) => (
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
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
