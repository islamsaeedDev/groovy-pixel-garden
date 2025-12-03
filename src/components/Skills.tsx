
const Skills = () => {
  const skills = [
    { name: 'HTML/CSS', level: 90, color: 'from-orange-400 to-red-500' },
    { name: 'JavaScript/ES6', level: 85, color: 'from-yellow-400 to-orange-500' },
    { name: 'React', level: 90, color: 'from-blue-400 to-blue-600' },
    { name: 'TypeScript', level: 80, color: 'from-blue-500 to-indigo-600' },
    { name: 'Redux', level: 75, color: 'from-purple-400 to-purple-600' },
    { name: 'Bootstrap', level: 85, color: 'from-purple-500 to-pink-500' },
    { name: 'MUI', level: 80, color: 'from-blue-600 to-cyan-500' },
    { name: 'Git', level: 85, color: 'from-gray-600 to-gray-800' },
  ];

  const tools = [
    'Responsive Design', 'Git', 'REST APIs', 'UI/UX Design',
    'Performance Optimization', 'Testing & Debugging', 'Team Collaboration'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
            Core Proficiencies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-portfolio-primary to-portfolio-accent mx-auto rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">Technical Skills</h3>
              <div className="space-y-6">
                {skills.map((skill) => (
                  <div key={skill.name} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{skill.name}</span>
                      <span className="text-gray-600 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-500`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools & Technologies */}
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8">Tools & Expertise</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tools.map((tool) => (
                  <div
                    key={tool}
                    className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1 border-l-4 border-portfolio-primary"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-gradient-to-r from-portfolio-primary to-portfolio-accent rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300 font-medium">{tool}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
