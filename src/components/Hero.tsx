import { useState, useEffect } from 'react';
import { Download, Loader2, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { fallbackHero } from '@/lib/fallbackData';

interface HeroContent {
  name: string;
  title: string;
  description: string;
  profile_image: string | null;
  cv_url: string | null;
  view_more_projects_url: string | null;
}

const Hero = () => {
  const [text, setText] = useState('');
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHeroContent = async () => {
      const { data, error } = await supabase
        .from('hero_content')
        .select('*')
        .single();

      if (error) {
        console.error('Error fetching hero content, using fallback:', error);
        setHeroContent(fallbackHero);
      } else {
        setHeroContent(data ?? fallbackHero);
      }
      setLoading(false);
    };

    fetchHeroContent();
  }, []);
  
  useEffect(() => {
    if (!heroContent?.title) return;
    
    let index = 0;
    setText('');
    const timer = setInterval(() => {
      if (index < heroContent.title.length) {
        setText(heroContent.title.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [heroContent?.title]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <section id="home" className="py-16 md:py-20 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary via-accent to-portfolio-accent">
        <Loader2 className="h-12 w-12 animate-spin text-primary-foreground" />
      </section>
    );
  }

  if (!heroContent) {
    return null;
  }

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
          {heroContent.profile_image && (
            <div className="mb-6 flex justify-center">
              <img 
                src={heroContent.profile_image} 
                alt={heroContent.name} 
                className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-primary-foreground/80 shadow-2xl"
              />
            </div>
          )}
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-3 sm:mb-4">
            {heroContent.name}
          </h1>
          
          <div className="text-lg sm:text-xl md:text-2xl text-primary-foreground/90 mb-4 sm:mb-6 h-8 sm:h-10">
            <span className="border-r-2 border-primary-foreground">{text}</span>
          </div>
          
          <p className="text-sm sm:text-base md:text-lg text-primary-foreground/80 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
            {heroContent.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center px-4">
            <Button 
              onClick={() => scrollToSection('projects')}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-full px-6 shadow-lg"
            >
              View Projects
            </Button>
            {heroContent.cv_url && (
              <Button 
                asChild
                variant="outline" 
                className="bg-primary-foreground/10 border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full px-6 shadow-lg"
              >
                <a href={heroContent.cv_url} download={`${heroContent.name.replace(/\s+/g, '_')}_CV.pdf`}>
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </a>
              </Button>
            )}
            {heroContent.view_more_projects_url && (
              <Button 
                asChild
                variant="outline"
                className="border-primary-foreground/50 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-full px-6"
              >
                <a href={heroContent.view_more_projects_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View More Projects
                </a>
              </Button>
            )}
            <Button 
              onClick={() => scrollToSection('contact')}
              variant="outline"
              className="bg-primary-foreground/10 border-primary-foreground/50 text-white hover:bg-primary-foreground hover:text-primary rounded-full px-6"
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
