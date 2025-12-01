
import { useState, useEffect } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { useGsapAnimations } from '../hooks/useGsapAnimations';

const Hero = () => {
  const [text, setText] = useState('');
  const fullText = "Front End Developer";
  
  useGsapAnimations();
  
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="py-16 md:py-20 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-portfolio-primary via-portfolio-secondary to-portfolio-accent dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-element absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full"></div>
        <div className="floating-element absolute -bottom-40 -left-40 w-96 h-96 bg-white opacity-5 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Picture */}
          <div className="hero-title mb-6 flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=faces" 
              alt="Islam Saeed Said" 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white shadow-2xl"
            />
          </div>
          
          <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Islam Saeed Said
          </h1>
          <div className="hero-subtitle text-lg sm:text-xl md:text-2xl text-white/90 mb-4 sm:mb-6 h-8 sm:h-10">
            <span className="border-r-2 border-white animate-pulse">{text}</span>
          </div>
          <p className="hero-description text-sm sm:text-base md:text-lg text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.
          </p>
          <div className="hero-buttons flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center px-4">
            <a 
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="bg-white text-portfolio-primary px-6 py-2.5 rounded-full font-medium hover:bg-white/90 transition-all duration-300 transform hover:scale-105 shadow-lg text-center text-sm"
            >
              View Projects
            </a>
            <a 
              href="/cv.pdf" 
              download="Islam_Saeed_Said_CV.pdf"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-6 py-2.5 rounded-full font-medium hover:bg-white hover:text-portfolio-primary transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg text-sm"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="border-2 border-white text-white px-6 py-2.5 rounded-full font-medium hover:bg-white hover:text-portfolio-primary transition-all duration-300 transform hover:scale-105 text-center text-sm"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
