/**
 * DNS LASERS - GSAP ScrollTrigger & Micro-Interactions
 * Global-standard smooth animations, counter increments, parallax, and laser reveal effects.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Check if GSAP and ScrollTrigger are loaded
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    console.warn('GSAP or ScrollTrigger not loaded yet.');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // 1. Hero Section Entrance Animation
  const heroBadge = document.querySelector('#hero-badge');
  if (heroBadge) {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.1 } });
    heroTl
      .fromTo('#hero-badge', { opacity: 0, y: -20 }, { opacity: 1, y: 0 })
      .fromTo('#hero-heading', { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, '-=0.8')
      .fromTo('#hero-subheading', { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, '-=0.8')
      .fromTo('.hero-cta-btn', { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, stagger: 0.15 }, '-=0.6');
  }

  // 2. Animated Numerical Counters
  const counterElements = document.querySelectorAll('.animate-counter');

  counterElements.forEach(counter => {
    const target = parseFloat(counter.getAttribute('data-target') || '0');
    const prefix = counter.getAttribute('data-prefix') || '';
    const suffix = counter.getAttribute('data-suffix') || '';

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          innerText: target,
          duration: 2.2,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate: function () {
            counter.innerText = prefix + Math.floor(counter.innerText).toLocaleString() + suffix;
          }
        });
      }
    });
  });

  // 3. Scroll Reveal Animation for Section Cards & Headers
  const revealElements = document.querySelectorAll('.gsap-reveal');

  revealElements.forEach(el => {
    gsap.fromTo(el, 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.0,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // 4. Stagger Grid Cards Animation (Product categories, why choose us, industries)
  const staggerContainers = document.querySelectorAll('.gsap-stagger-grid');

  staggerContainers.forEach(container => {
    const cards = container.children;
    gsap.fromTo(cards,
      { opacity: 0, y: 45 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none none'
        }
      }
    );
  });

  // 5. Laser Line Glow Draw Animation on Scroll
  const laserDrawLines = document.querySelectorAll('.gsap-laser-draw');
  laserDrawLines.forEach(line => {
    gsap.fromTo(line,
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: line,
          start: 'top 85%'
        }
      }
    );
  });

  // 6. Interactive Parallax Effect on Hero Image / Machine Cards
  const parallaxImages = document.querySelectorAll('.gsap-parallax');
  parallaxImages.forEach(img => {
    gsap.to(img, {
      y: -35,
      ease: 'none',
      scrollTrigger: {
        trigger: img,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });
  });
});
