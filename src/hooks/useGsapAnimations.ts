
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useGsapAnimations = () => {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    // Hero animations
    const heroTl = gsap.timeline();
    heroTl
      .from('.hero-title', { 
        duration: 1, 
        y: 100, 
        opacity: 0, 
        ease: 'power3.out' 
      })
      .from('.hero-subtitle', { 
        duration: 0.8, 
        y: 50, 
        opacity: 0, 
        ease: 'power3.out' 
      }, '-=0.5')
      .from('.hero-description', { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        ease: 'power3.out' 
      }, '-=0.3')
      .from('.hero-buttons', { 
        duration: 0.8, 
        y: 30, 
        opacity: 0, 
        ease: 'power3.out' 
      }, '-=0.3');

    // Section animations
    gsap.utils.toArray('.animate-section').forEach((section: any) => {
      gsap.from(section, {
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Card animations
    gsap.utils.toArray('.animate-card').forEach((card: any, index) => {
      gsap.from(card, {
        duration: 0.8,
        y: 50,
        opacity: 0,
        delay: index * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Skill bars animation
    gsap.utils.toArray('.skill-bar').forEach((bar: any) => {
      gsap.from(bar, {
        duration: 1.5,
        width: 0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: bar,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      });
    });

    // Floating elements
    gsap.utils.toArray('.floating-element').forEach((element: any) => {
      gsap.to(element, {
        duration: 3,
        y: -20,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
};
