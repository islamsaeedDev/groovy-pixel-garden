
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
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-portfolio-primary via-portfolio-secondary to-portfolio-accent dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-element absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full"></div>
        <div className="floating-element absolute -bottom-40 -left-40 w-96 h-96 bg-white opacity-5 rounded-full"></div>
        <div className="floating-element absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white opacity-5 rounded-full"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6">
            Islam Saeed Said
          </h1>
          <div className="hero-subtitle text-xl sm:text-2xl md:text-3xl text-white/90 mb-6 sm:mb-8 h-10 sm:h-12">
            <span className="border-r-2 border-white animate-pulse">{text}</span>
          </div>
          <p className="hero-description text-base sm:text-lg md:text-xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.
          </p>
          <div className="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-4">
            <a 
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="bg-white text-portfolio-primary px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-white/90 transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
            >
              Learn More
            </a>
            <a 
              href="/cv.pdf" 
              download="Islam_Saeed_Said_CV.pdf"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-white hover:text-portfolio-primary transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
            >
              <Download className="w-5 h-5" />
              Download CV
            </a>
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="border-2 border-white text-white px-6 sm:px-8 py-3 rounded-full font-medium hover:bg-white hover:text-portfolio-primary transition-all duration-300 transform hover:scale-105 text-center"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/70" />
      </div>
    </section>
  );
};

export default Hero;
