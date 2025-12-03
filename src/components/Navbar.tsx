import { useState, useEffect } from 'react';
import { Menu, X, Download, Shield } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import type { Session } from '@supabase/supabase-js';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id);
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: elementPosition - offset, behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 border-b',
      isScrolled 
        ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-border shadow-sm' 
        : 'bg-transparent border-transparent'
    )}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
              className={cn(
                'text-xl sm:text-2xl font-bold transition-colors',
                isScrolled 
                  ? 'text-foreground hover:text-primary' 
                  : 'text-white hover:text-white/80'
              )}
            >
              Portfolio
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                className={cn(
                  'relative px-3 py-2 text-sm font-medium transition-colors duration-300',
                  activeSection === item.id
                    ? (isScrolled ? 'text-primary font-semibold' : 'text-white font-semibold')
                    : (isScrolled 
                        ? 'text-muted-foreground hover:text-primary' 
                        : 'text-white/90 hover:text-white'
                      )
                )}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className={cn(
                    'absolute bottom-0 left-0 w-full h-0.5 transform origin-left',
                    isScrolled ? 'bg-primary' : 'bg-white'
                  )}></span>
                )}
              </a>
            ))}
          </div>

          {/* Right side buttons - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            {session && (
              <Button 
                onClick={() => navigate('/admin')}
                variant="outline" 
                size="sm"
                className={cn(
                  isScrolled 
                    ? "border-input text-foreground hover:bg-accent hover:text-accent-foreground" 
                    : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                )}
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
            )}
            <Button 
              asChild
              variant="outline" 
              size="sm"
              className={cn(
                isScrolled 
                  ? "border-input text-foreground hover:bg-accent hover:text-accent-foreground" 
                  : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              )}
            >
              <a 
                href="/cv.pdf" 
                download="Islam_Saeed_Said_CV.pdf"
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                CV
              </a>
            </Button>
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'p-2 transition-colors',
                isScrolled 
                  ? 'text-muted-foreground hover:text-primary' 
                  : 'text-white hover:text-white/80'
              )}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen 
            ? 'max-h-screen opacity-100 visible' 
            : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}>
          <div className="py-4 space-y-2 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 rounded-lg mt-2 mx-2 shadow-lg border">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                className={cn(
                  'block px-4 py-3 text-base font-medium transition-colors duration-300 rounded-md mx-2',
                  activeSection === item.id
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground hover:text-primary hover:bg-accent'
                )}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 px-2 border-t border-border space-y-2">
              {session && (
                <Button 
                  onClick={() => navigate('/admin')}
                  variant="outline" 
                  size="sm"
                  className="w-full"
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Admin Dashboard
                </Button>
              )}
              <Button 
                asChild
                variant="outline" 
                size="sm"
                className="w-full"
              >
                <a 
                  href="/cv.pdf" 
                  download="Islam_Saeed_Said_CV.pdf"
                  className="flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
