import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Freelancer",
      type: "Freelance",
      duration: "Current",
      location: "Remote",
      responsibilities: [
        "Develop responsive web applications for various clients using React, TypeScript, and modern frontend technologies",
        "Create custom UI components and implement pixel-perfect designs from Figma mockups",
        "Collaborate with clients to understand requirements and deliver high-quality solutions on time",
        "Optimize applications for performance and ensure cross-browser compatibility",
        "Provide ongoing maintenance and support for client projects"
      ],
      color: "from-purple-500 to-pink-600"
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
        "Conduct thorough testing and debugging to ensure the heightest level of quality and performance"
      ],
      color: "from-blue-500 to-purple-600"
    },
    {
      title: "UI Developer",
      company: "mostaql website",
      type: "Freelance",
      duration: "Previous Projects",
      location: "Remote",
      responsibilities: [
        "Develop new user-facing features and web design is optimized for smartphones",
        "User experience determines design choices",
        "Developing features to enhance the user experience",
        "Ensure the technical feasibility of UI/UX designs",
        "Collaborate with other team members and stakeholders"
      ],
      color: "from-green-500 to-teal-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-portfolio-primary to-portfolio-accent mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-portfolio-primary to-portfolio-accent"></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative animate-fade-in-left" style={{ animationDelay: `${index * 200}ms` }}>
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-white border-4 border-portfolio-primary rounded-full shadow-lg"></div>
                  
                  <div className="ml-20">
                    <div className={`bg-gradient-to-r ${exp.color} p-6 rounded-2xl text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold mb-2">{exp.title}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-white/90">
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-4 h-4" />
                            <span>{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {exp.responsibilities.map((responsibility, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-white/70 rounded-full mt-2 flex-shrink-0"></div>
                            <p className="text-white/90 leading-relaxed">{responsibility}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
