'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger)

// Animation configuration
export const ANIMATION_CONFIG = {
  duration: 0.8,
  ease: 'power2.out',
  staggerDelay: 0.2,
  distance: 50,
}

// Initialize all animations
export const initAllAnimations = () => {
  initHeroAnimations()
  initPageAnimations()
  initProductAnimations()
  initGalleryAnimations()
  initFormAnimations()
  setupHoverAnimations()
}

// Hero Section Animations
const initHeroAnimations = () => {
  // Hero headline animation - staggered fade up
  const heroTimeline = gsap.timeline()
  
  heroTimeline
    .fromTo('.animate-hero-headline', 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    .fromTo('.animate-hero-tagline',
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.animate-hero-subtitle',
      { y: 60, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo('.animate-hero-cta',
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' },
      '-=0.2'
    )
    .fromTo('.animate-hero-scroll',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' },
      '-=0.1'
    )
}

// Initialize page animations
const initPageAnimations = () => {
  // Section fade-in animations
  gsap.utils.toArray('.animate-section').forEach((section: any) => {
    gsap.fromTo(section,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })

  // Fade in from left
  gsap.utils.toArray('.animate-fade-in-left').forEach((element: any) => {
    gsap.fromTo(element,
      { x: -60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })

  // Fade in from right
  gsap.utils.toArray('.animate-fade-in-right').forEach((element: any) => {
    gsap.fromTo(element,
      { x: 60, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })

  // Fade in from bottom
  gsap.utils.toArray('.animate-fade-in-up').forEach((element: any) => {
    gsap.fromTo(element,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })
}

// Product Categories Animations
const initProductAnimations = () => {
  // Staggered fade in for product cards
  for (let i = 1; i <= 4; i++) {
    gsap.utils.toArray(`.animate-fade-in-stagger-${i}`).forEach((element: any) => {
      gsap.fromTo(element,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          delay: (i - 1) * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            end: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }
}

// Gallery Scroll Animations
const initGalleryAnimations = () => {
  gsap.utils.toArray('.animate-fade-in-scroll').forEach((element: any, index: number) => {
    gsap.fromTo(element,
      { y: 80, opacity: 0, scale: 0.9 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        delay: (index % 4) * 0.1, // Stagger based on column position
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 95%',
          end: 'top 60%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })
}

// Form Animations
const initFormAnimations = () => {
  // Form container fade in - skip elements inside .no-animations containers
  gsap.utils.toArray('.animate-form-fade-in').forEach((element: any) => {
    // Skip if element is inside a .no-animations container
    if (element.closest('.no-animations')) return;
    
    gsap.fromTo(element,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })

  // Staggered form field animations - skip elements inside .no-animations containers
  for (let i = 1; i <= 4; i++) {
    gsap.utils.toArray(`.animate-form-field-${i}`).forEach((element: any) => {
      // Skip if element is inside a .no-animations container
      if (element.closest('.no-animations')) return;
      
      gsap.fromTo(element,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: (i - 1) * 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 90%',
            end: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })
  }

  // Also handle animate-fade-in-up elements that might be in forms
  gsap.utils.toArray('.animate-fade-in-up').forEach((element: any) => {
    // Skip if element is inside a .no-animations container
    if (element.closest('.no-animations')) return;
    
    gsap.fromTo(element,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          end: 'top 50%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  })
}

// Hover animations for interactive elements
const setupHoverAnimations = () => {
  // Button hover animations
  const buttons = document.querySelectorAll('.hover-scale, button')
  buttons.forEach(button => {
    button.addEventListener('mouseenter', () => {
      gsap.to(button, { scale: 1.05, duration: 0.3, ease: 'power2.out' })
    })
    button.addEventListener('mouseleave', () => {
      gsap.to(button, { scale: 1, duration: 0.3, ease: 'power2.out' })
    })
  })

  // Card hover animations
  const cards = document.querySelectorAll('.hover-lift, .group')
  cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { 
        y: -8, 
        scale: 1.02, 
        duration: 0.4, 
        ease: 'power2.out'
      })
    })
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { 
        y: 0, 
        scale: 1, 
        duration: 0.4, 
        ease: 'power2.out'
      })
    })
  })
}

export default initAllAnimations