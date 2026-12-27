import { useState, useEffect } from 'react';
import { Menu, X, Download, Shield } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from "@/components/ui/button";
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';
import { apiRequest } from '@/lib/api';
import { useAdminAuth } from '@/hooks/useAdminAuth';

const hasClerkKey = Boolean(import.meta.env.VITE_CLERK_PUBLISHABLE_KEY);

const ClerkAdminButton = ({
  isScrolled,
  mobile = false,
  onNavigate,
}: {
  isScrolled: boolean;
  mobile?: boolean;
  onNavigate?: () => void;
}) => {
  const { isSignedIn } = useAdminAuth();

  if (!isSignedIn) return null;

  if (mobile) {
    return (
      <Button asChild variant="outline" size="sm" className="w-full" onClick={onNavigate}>
        <Link to="/admin">
          <Shield className="w-4 h-4 mr-2" />
          Admin Dashboard
        </Link>
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant="outline"
      size="sm"
      className={cn(
        isScrolled
          ? ''
          : 'bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20',
      )}
    >
      <Link to="/admin">
        <Shield className="w-4 h-4 mr-1" />
        Admin
      </Link>
    </Button>
  );
};

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

interface HeroContent {
  cv_url: string | null;
  name: string;
}

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const currentSection = navItems.find(item => {
        const element = document.getElementById(item.id);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) setActiveSection(currentSection.id);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchHeroContent = async () => {
      try {
        const data = await apiRequest<HeroContent | null>('/api/hero');
        if (data) setHeroContent(data);
      } catch {
        // Fallback handled by Hero section
      }
    };
    fetchHeroContent();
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
      'fixed top-0 left-0 right-0 w-full z-50 transition-all duration-200 border-b',
      isScrolled 
        ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-border shadow-sm' 
        : 'bg-transparent border-transparent'
    )}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('home')}
            className={cn(
              'text-xl sm:text-2xl font-bold transition-colors',
              isScrolled ? 'text-foreground hover:text-primary' : 'text-primary-foreground hover:text-primary-foreground/80'
            )}
          >
            Portfolio
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  'relative px-2 py-1 text-sm font-medium transition-colors duration-200',
                  activeSection === item.id
                    ? (isScrolled ? 'text-primary' : 'text-primary-foreground font-semibold')
                    : (isScrolled ? 'text-muted-foreground hover:text-primary' : 'text-primary-foreground/80 hover:text-primary-foreground')
                )}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className={cn(
                    'absolute bottom-0 left-0 w-full h-0.5',
                    isScrolled ? 'bg-primary' : 'bg-primary-foreground'
                  )} />
                )}
              </button>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {hasClerkKey && <ClerkAdminButton isScrolled={isScrolled} />}
            {heroContent?.cv_url && (
              <Button 
                asChild
                variant="outline" 
                size="sm"
                className={cn(
                  isScrolled 
                    ? "" 
                    : "bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
                )}
              >
                <a href={heroContent.cv_url} download={`${heroContent.name?.replace(/\s+/g, '_') || 'CV'}.pdf`}>
                  <Download className="w-4 h-4 mr-1" />
                  CV
                </a>
              </Button>
            )}
            <ThemeToggle />
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={cn(
                'p-2 transition-colors',
                isScrolled ? 'text-muted-foreground hover:text-primary' : 'text-primary-foreground hover:text-primary-foreground/80'
              )}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={cn(
          'lg:hidden transition-all duration-200 overflow-hidden',
          isMobileMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        )}>
          <div className="py-4 space-y-1 bg-background/95 backdrop-blur rounded-lg mt-2 mx-2 shadow-lg border">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={cn(
                  'block w-full text-left px-4 py-3 text-base font-medium transition-colors rounded-md mx-2',
                  activeSection === item.id
                    ? 'text-primary bg-primary/10'
                    : 'text-foreground hover:text-primary hover:bg-accent'
                )}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 px-4 border-t border-border space-y-2">
              {hasClerkKey && (
                <ClerkAdminButton
                  isScrolled={isScrolled}
                  mobile
                  onNavigate={() => setIsMobileMenuOpen(false)}
                />
              )}
              {heroContent?.cv_url && (
                <Button asChild variant="outline" size="sm" className="w-full">
                  <a href={heroContent.cv_url} download={`${heroContent.name?.replace(/\s+/g, '_') || 'CV'}.pdf`}>
                    <Download className="w-4 h-4 mr-2" />
                    Download CV
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
