import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const GoToTopButton = () => {
  const [isVisible, setIsVisible] = useState(true); // Temporarily always visible

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Button
      onClick={scrollToTop}
      size="icon"
      className={cn(
        'fixed bottom-8 right-8 z-50 h-12 w-12 rounded-full shadow-lg transition-all duration-300 hover:shadow-xl',
        'bg-primary hover:bg-primary/90 text-primary-foreground',
        'hover:scale-110 active:scale-95',
        isVisible 
          ? 'translate-y-0 opacity-100 visible' 
          : 'translate-y-16 opacity-0 invisible pointer-events-none'
      )}
      aria-label="Go to top"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  );
};

export default GoToTopButton;