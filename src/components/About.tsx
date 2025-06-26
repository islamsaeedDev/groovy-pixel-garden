
const About = () => {
  return (
    <section className="animate-section py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-portfolio-primary to-portfolio-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-card">
              <div className="bg-gradient-to-br from-portfolio-primary to-portfolio-secondary p-8 rounded-2xl text-white">
                <h3 className="text-2xl font-bold mb-4">Frontend Developer</h3>
                <p className="text-lg leading-relaxed mb-6">
                  I am an ambitious person looking for challenges in a creative environment to learn new things and to 
                  upgrade my skills. I can work in large teams and do my best in addition to I can work under pressure.
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <p className="font-semibold">Goal-Oriented</p>
                    <p className="text-sm text-white/80">Work creatively with demonstrated history</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <div className="space-y-6">
                <div className="animate-card bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Experience</h4>
                  <p className="text-gray-600 dark:text-gray-300">4-5 years in information technology and services industry</p>
                </div>
                
                <div className="animate-card bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Location</h4>
                  <p className="text-gray-600 dark:text-gray-300">Cairo, Egypt</p>
                </div>
                
                <div className="animate-card bg-gray-50 dark:bg-gray-800 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Contact</h4>
                  <p className="text-gray-600 dark:text-gray-300">islamsaeed891@gmail.com</p>
                  <p className="text-gray-600 dark:text-gray-300">(+2) 01022660017</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
