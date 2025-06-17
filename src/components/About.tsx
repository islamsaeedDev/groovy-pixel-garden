
const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-portfolio-primary to-portfolio-accent mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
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
            
            <div className="animate-fade-in-right">
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Experience</h4>
                  <p className="text-gray-600">4-5 years in information technology and services industry</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Location</h4>
                  <p className="text-gray-600">Cairo, Egypt</p>
                </div>
                
                <div className="bg-gray-50 p-6 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">Contact</h4>
                  <p className="text-gray-600">islamsaeed891@gmail.com</p>
                  <p className="text-gray-600">(+2) 01022660017</p>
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
