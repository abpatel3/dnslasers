/**
 * DNS LASERS - Main Application Logic
 * Dynamic Transparent Header on Load -> Solid White Fixed Header on Scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // Initialize AOS (Animate On Scroll) Library
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      once: true,
      offset: 40,
      easing: 'ease-out-cubic',
      startEvent: 'DOMContentLoaded'
    });
    window.addEventListener('load', () => {
      AOS.refresh();
    });
  }

  // Smooth Scroll & Offset for Hash Links (e.g. index.html#industries)
  const adjustHashScroll = () => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        const header = document.getElementById('main-header-nav');
        const headerHeight = header ? header.offsetHeight + 24 : 100;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  if (window.location.hash) {
    setTimeout(adjustHashScroll, 120);
  }
  window.addEventListener('hashchange', adjustHashScroll);

  // Header Scroll Effect: Transparent on Load -> Solid White Fixed on Scroll
  const headerNav = document.getElementById('main-header-nav');
  const topBar = document.getElementById('top-utility-bar');

  const handleScroll = () => {
    if (!headerNav) return;
    const topBarHeight = topBar ? topBar.offsetHeight : 0;

    if (window.scrollY > topBarHeight + 10) {
      headerNav.classList.add('header-scrolled');
      headerNav.classList.remove('header-transparent');
    } else {
      headerNav.classList.add('header-transparent');
      headerNav.classList.remove('header-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  window.addEventListener('resize', handleScroll);
  handleScroll(); // Initial check on load

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuDrawer = document.getElementById('mobile-menu-drawer');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu');

  if (mobileMenuBtn && mobileMenuDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenuDrawer.classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    });
    if (closeMobileMenuBtn) {
      closeMobileMenuBtn.addEventListener('click', () => {
        mobileMenuDrawer.classList.add('translate-x-full');
        document.body.classList.remove('overflow-hidden');
      });
    }
  }

  // Mobile Drawer Accordion Submenus
  const setupMobileAccordion = (toggleId, menuId, iconId) => {
    const toggleBtn = document.getElementById(toggleId);
    const menuEl = document.getElementById(menuId);
    const iconEl = document.getElementById(iconId);

    if (toggleBtn && menuEl) {
      toggleBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const isHidden = menuEl.classList.contains('hidden');
        if (isHidden) {
          menuEl.classList.remove('hidden');
          if (iconEl) iconEl.style.transform = 'rotate(180deg)';
        } else {
          menuEl.classList.add('hidden');
          if (iconEl) iconEl.style.transform = 'rotate(0deg)';
        }
      });
    }
  };

  setupMobileAccordion('mobile-products-toggle', 'mobile-products-menu', 'mobile-products-icon');
  setupMobileAccordion('mobile-single-pallet-toggle', 'mobile-single-pallet-menu', 'mobile-single-pallet-icon');
  setupMobileAccordion('mobile-double-pallet-toggle', 'mobile-double-pallet-menu', 'mobile-double-pallet-icon');

  // Mega Menu Hover / Click handling
  const megaMenuTrigger = document.getElementById('mega-menu-trigger');
  const megaMenu = document.getElementById('mega-menu');
  if (megaMenuTrigger && megaMenu) {
    let timeoutId;
    const showMenu = () => {
      clearTimeout(timeoutId);
      megaMenu.classList.remove('opacity-0', 'pointer-events-none', '-translate-y-2');
      megaMenu.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    };
    const hideMenu = () => {
      timeoutId = setTimeout(() => {
        megaMenu.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
        megaMenu.classList.add('opacity-0', 'pointer-events-none', '-translate-y-2');
      }, 200);
    };

    megaMenuTrigger.addEventListener('mouseenter', showMenu);
    megaMenuTrigger.addEventListener('mouseleave', hideMenu);
    megaMenu.addEventListener('mouseenter', showMenu);
    megaMenu.addEventListener('mouseleave', hideMenu);
  }

  // Interactive Trust Cards (Hover / Active Switcher)
  const trustCards = document.querySelectorAll('.trust-card');
  if (trustCards.length > 0) {
    trustCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        trustCards.forEach(c => c.classList.remove('is-active'));
        card.classList.add('is-active');
      });
    });
  }

  // Swiper Carousel Initialization - Hero Banner Slider
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-hero')) {
    const heroSwiper = new Swiper('.swiper-hero', {
      slidesPerView: 1,
      spaceBetween: 0,
      loop: true,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      speed: 1000,
      autoplay: {
        delay: 5500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-hero',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-btn-next-hero',
        prevEl: '.swiper-btn-prev-hero',
      },
      on: {
        slideChangeTransitionStart: function () {
          if (window.lucide) {
            lucide.createIcons();
          }
        }
      }
    });
  }

  // Swiper Carousel Initialization - Featured Machines
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-machines')) {
    new Swiper('.swiper-machines', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 4500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-machines',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-btn-next-machines',
        prevEl: '.swiper-btn-prev-machines',
      },
      breakpoints: {
        640: { slidesPerView: 1.5 },
        768: { slidesPerView: 2 },
        1280: { slidesPerView: 3 },
      },
    });
  }

  // Swiper Carousel Initialization - Testimonials
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-testimonials')) {
    const testiSwiper = new Swiper('.swiper-testimonials', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoHeight: true,
      observer: true,
      observeParents: true,
      speed: 600,
      autoplay: {
        delay: 5500,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-testi',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-btn-next-testimonials',
        prevEl: '.swiper-btn-prev-testimonials',
      },
    });

    const prevBtns = document.querySelectorAll('.swiper-btn-prev-testimonials, .testi-prev-btn');
    const nextBtns = document.querySelectorAll('.swiper-btn-next-testimonials, .testi-next-btn');

    prevBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        testiSwiper.slidePrev();
      });
    });

    nextBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        testiSwiper.slideNext();
      });
    });
  }

  // Swiper Carousel Initialization - Technical Insights / Blogs
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-blogs')) {
    new Swiper('.swiper-blogs', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      speed: 600,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.swiper-pagination-blogs',
        clickable: true,
      },
      navigation: {
        nextEl: '.swiper-btn-next-blogs, .blogs-next-btn',
        prevEl: '.swiper-btn-prev-blogs, .blogs-prev-btn',
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 28,
        },
      },
    });
  }

  // Product Category Filter Tabs
  const categoryTabs = document.querySelectorAll('.category-tab-btn');
  const productCards = document.querySelectorAll('.product-category-card');

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const selectedCategory = tab.getAttribute('data-category');

      categoryTabs.forEach(t => {
        t.classList.remove('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-600/20');
        t.classList.add('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
      });

      tab.classList.remove('bg-slate-100', 'text-slate-700', 'hover:bg-slate-200');
      tab.classList.add('bg-blue-600', 'text-white', 'shadow-lg', 'shadow-blue-600/20');

      productCards.forEach(card => {
        if (selectedCategory === 'all' || card.getAttribute('data-category') === selectedCategory) {
          card.style.display = 'block';
          card.classList.add('animate-fade-in');
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Machine Technical Specifications Drawer Modal Data & Logic
  const machineData = {
    'alpha-pro': {
      title: 'DNS ALPHA PRO 60kW',
      subtitle: 'Ultra-High Power Enclosed Sheet Fiber Laser Machine',
      image: 'assets/images/banner.png',
      power: '12kW - 60kW Raycus/IPG Fiber Source',
      acceleration: '2.5G Maximum Acceleration',
      speed: '200 m/min Dual-Drive Positioning Speed',
      tableSize: '3000 x 1500 mm to 6500 x 2500 mm',
      precision: '±0.02 mm / 1000 mm Repositioning Accuracy',
      gantry: 'Single-Piece Aviation Grade Cast Aluminum Gantry',
      bed: '1000°C Heat-Treated Annealed Heavy Plate Weld Bed',
      cuttingMax: 'Carbon Steel: 50mm | Stainless Steel: 60mm | Aluminum: 50mm',
      controller: 'Bus CNC Controller with Industry 4.0 IoT Cloud Remote',
    },
    'apex-tube': {
      title: 'DNS APEX TUBE 3D',
      subtitle: 'Heavy Duty 3-Chuck Zero-Tailings CNC Tube Laser',
      image: 'assets/images/tube-machine.webp',
      power: '3kW - 12kW High Beam Quality Fiber Laser',
      acceleration: '1.5G Acceleration Speed',
      speed: '120 m/min Chuck Rotation & Feeding Speed',
      tableSize: 'Tube Diameter: 15mm - 350mm | Tube Length: 6m - 12m',
      precision: '±0.03 mm Chuck Clamping Precision',
      gantry: 'Pneumatic Full-Stroke 3-Chuck Self-Centering Clamping',
      bed: 'Heavy Duty Anti-Vibration Cast Iron Segment Bed',
      cuttingMax: 'Round Pipe, Square Tube, H-Beam, Channel Steel up to 25mm thickness',
      controller: 'Real-Time 3D Laser Tube Cutting Nesting Software',
    },
    'combo-titan': {
      title: 'DNS COMBO TITAN X',
      subtitle: 'Dual-Purpose Sheet Metal & Pipe Fiber Laser Cutting System',
      image: 'assets/images/combo-machine.webp',
      power: '6kW - 20kW Dual Laser Delivery System',
      acceleration: '1.8G Acceleration',
      speed: '160 m/min Processing Speed',
      tableSize: 'Sheet Bed: 4000x2000mm | Pipe Section: 6000mm Length',
      precision: '±0.025 mm High Precision Guide Rails',
      gantry: 'Unified Structural Heavy Framework',
      bed: 'Dual Interchangeable Automatic Shuttle Bed + Side Chuck',
      cuttingMax: 'Simultaneous High Speed Sheet & Structural Metal Profile Cutting',
      controller: 'Unified Touchscreen Control Terminal with Auto Material Switch',
    },
    'weldmaster-3in1': {
      title: 'DNS WELDMASTER 3-IN-1',
      subtitle: 'Handheld Fiber Laser Welding, Cleaning & Cutting Unit',
      image: 'assets/images/welding-machine.webp',
      power: '1.5kW - 3kW Air-Cooled / Water-Cooled Fiber Laser',
      acceleration: 'Manual Precision Handheld Torch with Wobble Head',
      speed: '4x to 10x Faster than Traditional TIG/MIG Welding',
      tableSize: 'Portable Heavy Duty Mobile Cart Unit with 10m Cable',
      precision: 'Zero Distortion Thermal Joint Weld Seam',
      gantry: 'Lightweight Ergonomic Anti-Scald Laser Safety Torch',
      bed: 'Integrated Wire Feeder & Dust Extraction Port',
      cuttingMax: 'Stainless Steel: 5mm | Carbon Steel: 5mm | Aluminum: 4mm',
      controller: 'Pre-Programmed Touchscreen Weld Mode Presets',
    }
  };

  const specDrawer = document.getElementById('spec-drawer');
  const closeSpecDrawer = document.getElementById('close-spec-drawer');
  const specTriggers = document.querySelectorAll('.open-spec-btn');

  specTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const machineKey = btn.getAttribute('data-machine') || 'alpha-pro';
      const data = machineData[machineKey] || machineData['alpha-pro'];

      document.getElementById('spec-title').textContent = data.title;
      document.getElementById('spec-subtitle').textContent = data.subtitle;
      document.getElementById('spec-image').src = data.image;
      document.getElementById('spec-power').textContent = data.power;
      document.getElementById('spec-accel').textContent = data.acceleration;
      document.getElementById('spec-speed').textContent = data.speed;
      document.getElementById('spec-table').textContent = data.tableSize;
      document.getElementById('spec-precision').textContent = data.precision;
      document.getElementById('spec-gantry').textContent = data.gantry;
      document.getElementById('spec-bed').textContent = data.bed;
      document.getElementById('spec-maxcut').textContent = data.cuttingMax;
      document.getElementById('spec-controller').textContent = data.controller;

      specDrawer.classList.remove('translate-x-full');
      document.body.classList.add('overflow-hidden');
    });
  });

  if (closeSpecDrawer) {
    closeSpecDrawer.addEventListener('click', () => {
      specDrawer.classList.add('translate-x-full');
      document.body.classList.remove('overflow-hidden');
    });
  }

  // Quote Request Modal Trigger & Animation Handler
  const quoteModal = document.getElementById('quote-modal');
  const quoteTriggers = document.querySelectorAll('.open-quote-modal');
  const closeQuoteBtn = document.getElementById('close-quote-modal');

  const openQuoteModal = () => {
    if (quoteModal) {
      quoteModal.classList.remove('opacity-0', 'pointer-events-none', 'hidden');
      quoteModal.classList.add('opacity-100', 'pointer-events-auto', 'flex');
      const container = quoteModal.querySelector('.modal-container');
      if (container) {
        container.classList.remove('scale-95', 'opacity-0');
        container.classList.add('scale-100', 'opacity-100');
      }
      document.body.classList.add('overflow-hidden');
    }
  };

  const closeQuoteModalFn = () => {
    if (quoteModal) {
      const container = quoteModal.querySelector('.modal-container');
      if (container) {
        container.classList.remove('scale-100', 'opacity-100');
        container.classList.add('scale-95', 'opacity-0');
      }
      setTimeout(() => {
        quoteModal.classList.remove('opacity-100', 'pointer-events-auto');
        quoteModal.classList.add('opacity-0', 'pointer-events-none');
        document.body.classList.remove('overflow-hidden');
      }, 150);
    }
  };

  quoteTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openQuoteModal();
    });
  });

  if (closeQuoteBtn) {
    closeQuoteBtn.addEventListener('click', closeQuoteModalFn);
  }

  // Backdrop overlay click handler
  if (quoteModal) {
    quoteModal.querySelectorAll('.modal-close').forEach(bg => {
      bg.addEventListener('click', closeQuoteModalFn);
    });
  }

  // Video Lightbox Modal Trigger
  const videoModal = document.getElementById('video-modal');
  const videoTriggers = document.querySelectorAll('.open-video-modal');
  const closeVideoBtn = document.getElementById('close-video-modal');
  const videoIframe = document.getElementById('video-iframe');

  videoTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (videoModal && videoIframe) {
        videoIframe.src = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1';
        videoModal.classList.remove('hidden');
        videoModal.classList.add('flex');
        document.body.classList.add('overflow-hidden');
      }
    });
  });

  if (closeVideoBtn) {
    closeVideoBtn.addEventListener('click', () => {
      if (videoIframe) videoIframe.src = '';
      videoModal.classList.add('hidden');
      videoModal.classList.remove('flex');
      document.body.classList.remove('overflow-hidden');
    });
  }

  // ==========================================================================
  // INTERACTIVE LASER ROI & CUTTING SPEED CALCULATOR WIDGET
  // ==========================================================================
  const materialSelect = document.getElementById('calc-material');
  const thicknessSlider = document.getElementById('calc-thickness');
  const thicknessVal = document.getElementById('thickness-val');

  const outPower = document.getElementById('out-power');
  const outGas = document.getElementById('out-gas');
  const outSpeed = document.getElementById('out-speed');
  const outEfficiency = document.getElementById('out-efficiency');

  const updateCalculator = () => {
    if (!materialSelect || !thicknessSlider) return;

    const material = materialSelect.value;
    const thickness = parseFloat(thicknessSlider.value);
    if (thicknessVal) thicknessVal.textContent = thickness.toFixed(1) + ' mm';

    let recPower = '3 kW';
    let gasType = 'N₂ (Nitrogen)';
    let speed = '25.0 m/min';
    let efficiency = '+65% Higher Productivity';

    if (material === 'carbon-steel') {
      if (thickness <= 3) {
        recPower = '3kW - 6kW';
        gasType = 'Air / N₂';
        speed = (35.0 - thickness * 4.5).toFixed(1) + ' m/min';
        efficiency = '+75% Production Speed vs Plasma';
      } else if (thickness <= 10) {
        recPower = '6kW - 12kW';
        gasType = 'O₂ (Oxygen)';
        speed = (18.0 - thickness * 1.2).toFixed(1) + ' m/min';
        efficiency = '+55% Lower Gas Cost';
      } else if (thickness <= 25) {
        recPower = '12kW - 30kW';
        gasType = 'O₂ (Oxygen) High Pressure';
        speed = (8.5 - thickness * 0.25).toFixed(1) + ' m/min';
        efficiency = 'Mirror Smooth Edge Finish';
      } else {
        recPower = '30kW - 60kW';
        gasType = 'O₂ (Oxygen) Thick Plate Mode';
        speed = (3.2 - thickness * 0.04).toFixed(1) + ' m/min';
        efficiency = 'Heavy Industry Continuous Workload';
      }
    } else if (material === 'stainless-steel') {
      if (thickness <= 3) {
        recPower = '3kW - 6kW';
        gasType = 'N₂ (Nitrogen)';
        speed = (42.0 - thickness * 5.0).toFixed(1) + ' m/min';
        efficiency = 'Oxidation-Free Bright Cut';
      } else if (thickness <= 10) {
        recPower = '12kW - 20kW';
        gasType = 'N₂ (Nitrogen) High Pressure';
        speed = (15.0 - thickness * 1.0).toFixed(1) + ' m/min';
        efficiency = '+80% Clean Edge Finish';
      } else {
        recPower = '30kW - 60kW Ultra-Power';
        gasType = 'N₂ / Air Mixing Gas';
        speed = (7.0 - thickness * 0.12).toFixed(1) + ' m/min';
        efficiency = 'Extreme Speed High Power Cutting';
      }
    } else if (material === 'aluminum') {
      if (thickness <= 5) {
        recPower = '6kW - 12kW';
        gasType = 'N₂ (Nitrogen)';
        speed = (30.0 - thickness * 3.5).toFixed(1) + ' m/min';
        efficiency = 'Burr-Free Reflective Alloy Cut';
      } else {
        recPower = '12kW - 30kW Anti-Reflective';
        gasType = 'N₂ High Flow';
        speed = (12.0 - thickness * 0.3).toFixed(1) + ' m/min';
        efficiency = 'High Safety Anti-Reflection Beam Protection';
      }
    } else if (material === 'brass') {
      recPower = '6kW - 15kW Fiber Source';
      gasType = 'N₂ (Nitrogen)';
      speed = (20.0 - thickness * 2.0).toFixed(1) + ' m/min';
      efficiency = 'Specialized Non-Ferrous Metal Cut';
    }

    if (outPower) outPower.textContent = recPower;
    if (outGas) outGas.textContent = gasType;
    if (outSpeed) outSpeed.textContent = speed;
    if (outEfficiency) outEfficiency.textContent = efficiency;
  };

  if (thicknessSlider && materialSelect) {
    thicknessSlider.addEventListener('input', updateCalculator);
    materialSelect.addEventListener('change', updateCalculator);
    updateCalculator();
  }

  // ==========================================================================
  // AOS (ANIMATE ON SCROLL) INITIALIZATION
  // Duration: 700ms | Easing: ease-out-cubic | Offset: 100px | Once: true
  // ==========================================================================
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      offset: 100,
      once: true,
      disableMutationObserver: false,
    });
  }

  // Smooth Anchor Navigation Click Handler
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          const headerOffset = 70;
          const elementPosition = targetEl.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Exclusive Mouse Movement Parallax Effect for Header Banner
  const parallaxHeaderImg = document.getElementById('parallax-header-img');
  const parallaxBannerSection = parallaxHeaderImg ? parallaxHeaderImg.closest('section') : null;

  if (parallaxHeaderImg && parallaxBannerSection) {
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;
    let ticking = false;

    const updateParallaxTransform = () => {
      // Smooth lerp interpolation for pure mouse movement
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      const moveX = mouseX * -40; // 40px mouse shift horizontal
      const moveY = mouseY * -30; // 30px mouse shift vertical

      parallaxHeaderImg.style.transform = `translate3d(${moveX.toFixed(2)}px, ${moveY.toFixed(2)}px, 0) scale(1.12)`;

      if (Math.abs(targetMouseX - mouseX) > 0.001 || Math.abs(targetMouseY - mouseY) > 0.001) {
        requestAnimationFrame(updateParallaxTransform);
      } else {
        ticking = false;
      }
    };

    const requestParallaxUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallaxTransform);
        ticking = true;
      }
    };

    // Mouse Move Event on Banner Container
    parallaxBannerSection.addEventListener('mousemove', (e) => {
      const rect = parallaxBannerSection.getBoundingClientRect();
      targetMouseX = (e.clientX - rect.left) / rect.width - 0.5;
      targetMouseY = (e.clientY - rect.top) / rect.height - 0.5;
      requestParallaxUpdate();
    }, { passive: true });

    // Smooth reset on Mouse Leave
    parallaxBannerSection.addEventListener('mouseleave', () => {
      targetMouseX = 0;
      targetMouseY = 0;
      requestParallaxUpdate();
    }, { passive: true });

    requestParallaxUpdate();
  }

  // Swiper Carousel Initialization - Happy Clients Slider
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-clients')) {
    new Swiper('.swiper-clients', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      pagination: {
        el: '.clients-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.clients-next',
        prevEl: '.clients-prev',
      },
      breakpoints: {
        540: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 24,
        },
      },
    });
  }

  // Product Detail Image Magnifier & Gallery Thumbnail Switcher
  const mainImageContainer = document.getElementById('magnifier-container');
  const mainDetailImage = document.getElementById('main-detail-image');
  const magnifierLens = document.getElementById('magnifier-lens');
  const thumbnails = document.querySelectorAll('.product-thumb-btn');

  if (mainImageContainer && mainDetailImage && magnifierLens) {
    const zoomLevel = 2.5;

    const moveMagnifier = (e) => {
      const rect = mainImageContainer.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;

      const lensWidth = magnifierLens.offsetWidth || 140;
      const lensHeight = magnifierLens.offsetHeight || 140;

      if (x < lensWidth / 2) x = lensWidth / 2;
      if (x > rect.width - lensWidth / 2) x = rect.width - lensWidth / 2;
      if (y < lensHeight / 2) y = lensHeight / 2;
      if (y > rect.height - lensHeight / 2) y = rect.height - lensHeight / 2;

      magnifierLens.style.left = `${x - lensWidth / 2}px`;
      magnifierLens.style.top = `${y - lensHeight / 2}px`;

      const bgX = (x / rect.width) * 100;
      const bgY = (y / rect.height) * 100;

      magnifierLens.style.backgroundImage = `url('${mainDetailImage.src}')`;
      magnifierLens.style.backgroundSize = `${rect.width * zoomLevel}px ${rect.height * zoomLevel}px`;
      magnifierLens.style.backgroundPosition = `${bgX}% ${bgY}%`;
    };

    mainImageContainer.addEventListener('mousemove', moveMagnifier);
    mainImageContainer.addEventListener('mouseenter', () => {
      magnifierLens.classList.remove('hidden');
    });
    mainImageContainer.addEventListener('mouseleave', () => {
      magnifierLens.classList.add('hidden');
    });
  }

  // Thumbnail switching logic
  if (thumbnails.length > 0 && mainDetailImage) {
    thumbnails.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbnails.forEach(t => t.classList.remove('border-blue-600', 'ring-2', 'ring-blue-600/30'));
        thumb.classList.add('border-blue-600', 'ring-2', 'ring-blue-600/30');
        const newSrc = thumb.getAttribute('data-img-src');
        if (newSrc) {
          mainDetailImage.src = newSrc;
        }
      });
    });
  }

  // Swiper Carousel Initialization - Product Detail Gallery Thumbnails
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper-product-thumbs')) {
    new Swiper('.swiper-product-thumbs', {
      slidesPerView: 4,
      spaceBetween: 12,
      navigation: {
        nextEl: '.thumb-next',
        prevEl: '.thumb-prev',
      },
      breakpoints: {
        320: {
          slidesPerView: 3,
          spaceBetween: 8,
        },
        640: {
          slidesPerView: 4,
          spaceBetween: 12,
        },
      },
    });
  }
});


