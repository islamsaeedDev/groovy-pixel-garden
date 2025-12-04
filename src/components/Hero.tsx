import { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Front End Developer";
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="py-16 md:py-20 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary via-accent to-portfolio-accent">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-foreground/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-foreground/5 rounded-full blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Profile Picture */}
          <div className="mb-6 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" 
              alt="Islam Saeed Said" 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary-foreground/80 shadow-2xl"
            />
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-3 sm:mb-4">
            Islam Saeed Said
          </h1>
          
          <div className="text-lg sm:text-xl md:text-2xl text-primary-foreground/90 mb-4 sm:mb-6 h-8 sm:h-10">
            <span className="border-r-2 border-primary-foreground">{text}</span>
          </div>
          
          <p className="text-sm sm:text-base md:text-lg text-primary-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center px-4">
            <Button 
              onClick={() => scrollToSection('projects')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-6 shadow-lg"
            >
              View Projects
            </Button>
            <Button 
              asChild
              variant="outline" 
              className="bg-primary-foreground/10 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full px-6 shadow-lg"
            >
              <a href="/cv.pdf" download="Islam_Saeed_Said_CV.pdf">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </a>
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full px-6"
            >
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
