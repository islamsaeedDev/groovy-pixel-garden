
import { useState, useEffect } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from "@/components/ui/button";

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
    }, 100);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-portfolio-primary via-portfolio-secondary to-portfolio-accent dark:from-gray-900 dark:via-gray-800 dark:to-gray-700">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-20">
        <ThemeToggle />
      </div>

      {/* CV Download Link */}
      <div className="absolute top-6 left-6 z-20">
        <Button 
          asChild
          variant="outline" 
          size="sm"
          className="bg-white/10 border-white/20 hover:bg-white/20 text-white hover:text-white"
        >
          <a 
            href="/cv.pdf" 
            download="Islam_Saeed_Said_CV.pdf"
            className="flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </Button>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white opacity-10 rounded-full animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white opacity-5 rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white opacity-5 rounded-full animate-float"></div>
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Islam Saeed Said
          </h1>
          <div className="text-2xl md:text-3xl text-white/90 mb-8 h-12">
            <span className="border-r-2 border-white animate-pulse">{text}</span>
          </div>
          <p className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Experienced Frontend Developer creating innovative digital experiences with React, TypeScript, and modern web technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#about" 
              className="bg-white text-portfolio-primary px-8 py-3 rounded-full font-medium hover:bg-white/90 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Learn More
            </a>
            <a 
              href="#contact" 
              className="border-2 border-white text-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-portfolio-primary transition-all duration-300 transform hover:scale-105"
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
