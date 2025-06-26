
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Button } from "@/components/ui/button";
import { Download } from 'lucide-react';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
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

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
              className={`text-xl sm:text-2xl font-bold transition-colors ${
                isScrolled 
                  ? 'text-gray-900 dark:text-white hover:text-portfolio-primary' 
                  : 'text-white hover:text-white/80'
              }`}
            >
              Islam Saeed
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeSection === item.id
                    ? (isScrolled ? 'text-portfolio-primary' : 'text-white font-semibold')
                    : (isScrolled 
                        ? 'text-gray-700 dark:text-gray-300 hover:text-portfolio-primary' 
                        : 'text-white/90 hover:text-white'
                      )
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span className={`absolute bottom-0 left-0 w-full h-0.5 transform origin-left animate-scale-in ${
                    isScrolled ? 'bg-portfolio-primary' : 'bg-white'
                  }`}></span>
                )}
              </a>
            ))}
          </div>

          {/* Right side buttons - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button 
              asChild
              variant="outline" 
              size="sm"
              className={isScrolled 
                ? "border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800" 
                : "bg-white/10 border-white/20 text-white hover:bg-white/20"
              }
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
              className={`p-2 transition-colors ${
                isScrolled 
                  ? 'text-gray-700 dark:text-gray-300 hover:text-portfolio-primary' 
                  : 'text-white hover:text-white/80'
              }`}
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
          <div className="py-4 space-y-2 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-lg mt-2 mx-2 shadow-lg">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.href); }}
                className={`block px-4 py-3 text-base font-medium transition-colors duration-300 rounded-md mx-2 ${
                  activeSection === item.id
                    ? 'text-portfolio-primary bg-portfolio-primary/10'
                    : 'text-gray-800 dark:text-gray-300 hover:text-portfolio-primary hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 px-2 border-t border-gray-200 dark:border-gray-700">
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
