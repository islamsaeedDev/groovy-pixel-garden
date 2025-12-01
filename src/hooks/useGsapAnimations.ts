
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export const useGsapAnimations = () => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Enhanced Hero animations with stagger and more dynamic effects
    const heroTl = gsap.timeline();
    
    // Animate background elements first
    heroTl
      .from('.floating-element', {
        duration: 2,
        scale: 0,
        rotation: 180,
        opacity: 0,
        ease: 'back.out(1.7)',
        stagger: 0.2
      })
      // Main hero content
      .from('.hero-title', { 
        duration: 1.2, 
        y: 100, 
        opacity: 0, 
        ease: 'back.out(1.7)',
        scale: 0.8
      }, '-=1')
      .from('.hero-subtitle', { 
        duration: 1, 
        y: 50, 
        opacity: 0, 
        ease: 'power3.out',
        rotationX: 90
      }, '-=0.6')
      .from('.hero-description', { 
        duration: 1, 
        y: 30, 
        opacity: 0, 
        ease: 'power3.out',
        clipPath: 'inset(0 100% 0 0)'
      }, '-=0.4')
      .from('.hero-buttons a', { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        scale: 0.8,
        ease: 'back.out(1.7)',
        stagger: 0.2
      }, '-=0.3')
      .from('.animate-bounce', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'bounce.out'
      }, '-=0.2');

    // Enhanced section animations with parallax effect
    gsap.utils.toArray('.animate-section').forEach((section: any, index) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
          scrub: 1
        }
      });

      tl.from(section, {
        duration: 1.5,
        y: 100,
        opacity: 0,
        ease: 'power3.out',
        scale: 0.95
      });

      // Parallax effect for section backgrounds
      if (section.querySelector('.bg-gradient-to-br')) {
        gsap.to(section, {
          backgroundPosition: '50% 100%',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    });

    // Enhanced card animations with 3D effects
    gsap.utils.toArray('.animate-card').forEach((card: any, index) => {
      // Initial animation
      gsap.from(card, {
        duration: 1,
        y: 100,
        opacity: 0,
        rotationY: 45,
        transformOrigin: 'center center',
        delay: index * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });

      // Hover animations
      card.addEventListener('mouseenter', () => {
        gsap.to(card, {
          duration: 0.3,
          y: -10,
          scale: 1.05,
          rotationY: 5,
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
          ease: 'power2.out'
        });
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          duration: 0.3,
          y: 0,
          scale: 1,
          rotationY: 0,
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          ease: 'power2.out'
        });
      });
    });

    // Enhanced skill bars with counter animation
    gsap.utils.toArray('.skill-bar').forEach((bar: any) => {
      const percentage = bar.style.width;
      const numberMatch = percentage.match(/\d+/);
      const targetValue = numberMatch ? parseInt(numberMatch[0]) : 0;
      
      gsap.fromTo(bar, 
        { width: 0 },
        {
          duration: 2,
          width: percentage,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate percentage counter
      const counterElement = bar.parentElement?.querySelector('.skill-percentage');
      if (counterElement) {
        gsap.fromTo(counterElement, 
          { textContent: 0 },
          {
            duration: 2,
            textContent: targetValue,
            ease: 'power3.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: bar,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });

    // Enhanced floating elements with more variety
    gsap.utils.toArray('.floating-element').forEach((element: any, index) => {
      gsap.to(element, {
        duration: 3 + (index * 0.5),
        y: -20 - (index * 5),
        x: Math.sin(index) * 10,
        rotation: index * 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // Text reveal animations
    gsap.utils.toArray('.text-reveal').forEach((text: any) => {
      gsap.from(text, {
        duration: 1.5,
        y: 100,
        opacity: 0,
        clipPath: 'inset(100% 0 0 0)',
        ease: 'power3.out',
        scrollTrigger: {
          trigger: text,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Navbar scroll animations
    let lastScrollY = 0;
    const navbar = document.querySelector('nav');
    
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const currentScrollY = self.scroll();
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          // Scrolling down
          gsap.to(navbar, {
            duration: 0.3,
            y: -100,
            ease: 'power2.out'
          });
        } else {
          // Scrolling up
          gsap.to(navbar, {
            duration: 0.3,
            y: 0,
            ease: 'power2.out'
          });
        }
        lastScrollY = currentScrollY;
      }
    });

    // Smooth scrolling for anchor links
    gsap.utils.toArray('a[href^="#"]').forEach((anchor: any) => {
      anchor.addEventListener('click', (e: Event) => {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href === '#home') {
          gsap.to(window, {
            duration: 1.5,
            scrollTo: { y: 0, offsetY: 0 },
            ease: 'power3.inOut'
          });
        } else {
          const target = document.querySelector(href);
          if (target) {
            gsap.to(window, {
              duration: 1.5,
              scrollTo: { y: target, offsetY: 80 },
              ease: 'power3.inOut'
            });
          }
        }
      });
    });

    // Mouse follower effect
    const cursor = document.createElement('div');
    cursor.className = 'cursor-follower';
    cursor.style.cssText = `
      position: fixed;
      width: 20px;
      height: 20px;
      background: linear-gradient(45deg, #667eea, #764ba2);
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      opacity: 0;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      gsap.to(cursor, {
        duration: 0.8,
        x: e.clientX,
        y: e.clientY,
        ease: 'power3.out'
      });
    });

    document.addEventListener('mouseenter', () => {
      gsap.to(cursor, { duration: 0.3, opacity: 0.6 });
    });

    document.addEventListener('mouseleave', () => {
      gsap.to(cursor, { duration: 0.3, opacity: 0 });
    });

    // Interactive elements scale on hover
    gsap.utils.toArray('button, .hover-scale').forEach((element: any) => {
      element.addEventListener('mouseenter', () => {
        gsap.to(element, {
          duration: 0.3,
          scale: 1.05,
          ease: 'back.out(1.7)'
        });
      });

      element.addEventListener('mouseleave', () => {
        gsap.to(element, {
          duration: 0.3,
          scale: 1,
          ease: 'back.out(1.7)'
        });
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      const cursorElement = document.querySelector('.cursor-follower');
      if (cursorElement) {
        cursorElement.remove();
      }
    };
  }, []);
};
