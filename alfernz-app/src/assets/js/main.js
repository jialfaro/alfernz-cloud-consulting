/**
* Template Name: Gp
* Template URL: https://bootstrapmade.com/gp-free-multipurpose-html-bootstrap-template/
* Updated: Aug 15 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  function schedulePreloaderRemoval() {
    const preloader = document.querySelector('#preloader');
    if (!preloader || preloader.dataset.removing === 'true') {
      return;
    }

    preloader.dataset.removing = 'true';
    const timeoutAttr = preloader.getAttribute('data-timeout');
    const timeout = Number(timeoutAttr);
    const delay = Number.isFinite(timeout) ? timeout : 5000;

    window.setTimeout(() => {
      preloader.remove();
    }, delay);
  }

  if (document.readyState === 'complete') {
    schedulePreloaderRemoval();
  } else {
    window.addEventListener('load', schedulePreloaderRemoval, { once: true });
  }

  const preloaderObserver = new MutationObserver(schedulePreloaderRemoval);
  preloaderObserver.observe(document.body, { childList: true, subtree: true });

  /**
   * Scroll top button
   */
  function initScrollTop() {
    const scrollTop = document.querySelector('.scroll-top');
    if (!scrollTop) {
      return;
    }

    function toggleScrollTop() {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }

    scrollTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    toggleScrollTop();
    window.addEventListener('load', toggleScrollTop);
    document.addEventListener('scroll', toggleScrollTop);
  }

  if (document.readyState === 'complete') {
    initScrollTop();
  } else {
    window.addEventListener('load', initScrollTop, { once: true });
  }

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      if (swiperElement.dataset.swiperInit === 'true') {
        return;
      }

      const configText = swiperElement.getAttribute('data-swiper-config');
      if (!configText) {
        console.warn('Swiper config not found for element:', swiperElement);
        return;
      }

      let config;
      try {
        config = JSON.parse(configText);
      } catch (error) {
        console.error('Invalid swiper config JSON for element:', swiperElement, error);
        return;
      }

      swiperElement.dataset.swiperInit = 'true';

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  function initIsotopeLayout(isotopeItem) {
    if (!isotopeItem || isotopeItem.dataset.isotopeInit === 'true') {
      return;
    }
    isotopeItem.dataset.isotopeInit = 'true';

    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        const activeClass = isotopeItem.querySelector('.isotope-filters .filter-active');
        if (activeClass) {
          activeClass.classList.remove('filter-active');
        }
        this.classList.add('filter-active');
        if (initIsotope) {
          initIsotope.arrange({
            filter: this.getAttribute('data-filter')
          });
        }
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });
  }

  document.querySelectorAll('.isotope-layout').forEach(initIsotopeLayout);

  const layoutObserver = new MutationObserver(() => {
    initSwiper();
    document.querySelectorAll('.isotope-layout').forEach(initIsotopeLayout);
  });
  layoutObserver.observe(document.body, { childList: true, subtree: true });

  window.addEventListener('app:language-change', () => {
    initSwiper();
    document.querySelectorAll('.isotope-layout').forEach(initIsotopeLayout);
    schedulePreloaderRemoval();
    if (typeof aosInit === 'function') {
      aosInit();
    }
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();
