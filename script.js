// --- DOM Helpers & Toast Notifications ---
function showToast(message, type = 'success') {
  let toastContainer = document.querySelector('.toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const iconClass = type === 'success' ? 'fa-circle-check' : 'fa-circle-info';
  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <span>${message}</span>
  `;
  
  toastContainer.appendChild(toast);
  
  // Auto remove after 4 seconds
  setTimeout(() => {
    toast.classList.add('fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4000);
}

// --- Theme Management ---
function initTheme() {
  const savedTheme = localStorage.getItem('themePreference') || 'dark';
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }

  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isDark = document.body.classList.toggle('dark-mode');
      localStorage.setItem('themePreference', isDark ? 'dark' : 'light');
      showToast(isDark ? 'Dark Mode Enabled' : 'Light Mode Enabled', 'info');
    });
  });
}

// --- Sticky Navigation & Mobile Hamburger ---
function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const backToTop = document.querySelector('.back-to-top');

  // Sticky Scroll Event
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('sticky');
    } else {
      navbar?.classList.remove('sticky');
    }

    if (window.scrollY > 500) {
      backToTop?.classList.add('show');
    } else {
      backToTop?.classList.remove('show');
    }
  });

  // Hamburger Click Event
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile navigation when clicking on a link
  const links = document.querySelectorAll('.nav-link:not(.dropdown-trigger)');
  links.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navLinks?.classList.remove('active');
    });
  });

  // Back to Top functionality
  backToTop?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Highlight current active nav item
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    const link = item.querySelector('.nav-link');
    if (link) {
      const href = link.getAttribute('href');
      // match filename
      if (href && (currentPath.includes(href) || (currentPath.endsWith('/') && href.includes('index.html')))) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    }
  });
}

// --- Preloader Management ---
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
      }, 500); // Small delay to guarantee visual feedback
    });
  }
}

// --- Scroll Reveal Animations ---
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, optionally unobserve
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('active'));
  }
}

// --- Hero Banner Image Slider ---
function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.querySelector('.slider-indicators');
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  let slideInterval;
  const intervalTime = 6000;

  // Create dot indicators dynamically if slider container is present
  if (dotsContainer) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        goToSlide(idx);
        resetTimer();
      });
      dotsContainer.appendChild(dot);
    });
  }

  const dots = document.querySelectorAll('.slider-dot');

  function updateSliderClasses() {
    slides.forEach((slide, idx) => {
      if (idx === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    dots.forEach((dot, idx) => {
      if (idx === currentSlide) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function goToSlide(n) {
    currentSlide = (n + slides.length) % slides.length;
    updateSliderClasses();
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startTimer() {
    slideInterval = setInterval(nextSlide, intervalTime);
  }

  function resetTimer() {
    clearInterval(slideInterval);
    startTimer();
  }

  prevBtn?.addEventListener('click', () => {
    prevSlide();
    resetTimer();
  });

  nextBtn?.addEventListener('click', () => {
    nextSlide();
    resetTimer();
  });

  startTimer();
}

// --- Statistics Counter Animation ---
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  const countUp = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const easeVal = progress * (2 - progress);
      const currentVal = Math.round(easeVal * target);

      el.textContent = currentVal + suffix;

      if (frame === totalFrames) {
        el.textContent = target + suffix;
        clearInterval(counter);
      }
    }, frameDuration);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => observer.observe(num));
  } else {
    statNumbers.forEach(num => countUp(num));
  }
}

// --- Event Countdown Timer ---
function initEventCountdown() {
  const countdownContainer = document.getElementById('countdown-timer');
  if (!countdownContainer) return;

  const targetDateStr = countdownContainer.getAttribute('data-target-date') || '2026-08-15T09:00:00';
  const targetDate = new Date(targetDateStr).getTime();

  const daysVal = document.getElementById('days');
  const hoursVal = document.getElementById('hours');
  const minutesVal = document.getElementById('minutes');
  const secondsVal = document.getElementById('seconds');

  const updateTimer = () => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      countdownContainer.innerHTML = '<p class="countdown-finished">Event has started!</p>';
      clearInterval(timerInterval);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysVal) daysVal.textContent = days.toString().padStart(2, '0');
    if (hoursVal) hoursVal.textContent = hours.toString().padStart(2, '0');
    if (minutesVal) minutesVal.textContent = minutes.toString().padStart(2, '0');
    if (secondsVal) secondsVal.textContent = seconds.toString().padStart(2, '0');
  };

  updateTimer();
  const timerInterval = setInterval(updateTimer, 1000);
}

// --- Faculty Search & Filtering ---
function initFacultyFilter() {
  const searchInput = document.getElementById('faculty-search');
  const deptSelect = document.getElementById('dept-filter');
  const facultyCards = document.querySelectorAll('.faculty-card');

  if (facultyCards.length === 0) return;

  const filterFaculty = () => {
    const query = searchInput?.value.toLowerCase().trim() || '';
    const selectedDept = deptSelect?.value.toLowerCase() || '';

    facultyCards.forEach(card => {
      const name = card.querySelector('.faculty-name')?.textContent.toLowerCase() || '';
      const dept = card.getAttribute('data-department')?.toLowerCase() || '';
      
      const matchesSearch = name.includes(query);
      const matchesDept = selectedDept === '' || dept === selectedDept;

      if (matchesSearch && matchesDept) {
        card.style.display = 'block';
        card.classList.add('reveal', 'active');
      } else {
        card.style.display = 'none';
      }
    });
  };

  searchInput?.addEventListener('input', filterFaculty);
  deptSelect?.addEventListener('change', filterFaculty);
}

// --- Gallery Lightbox ---
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item-img');
  if (galleryItems.length === 0) return;

  // Create Lightbox Container in DOM
  let lightbox = document.getElementById('lightbox-modal');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox-modal';
    lightbox.className = 'lightbox-modal';
    lightbox.innerHTML = `
      <span class="lightbox-close"><i class="fa-solid fa-xmark"></i></span>
      <span class="lightbox-nav lightbox-prev"><i class="fa-solid fa-chevron-left"></i></span>
      <span class="lightbox-nav lightbox-next"><i class="fa-solid fa-chevron-right"></i></span>
      <div class="lightbox-content">
        <img id="lightbox-img" src="" alt="Gallery Image">
        <div id="lightbox-caption" class="lightbox-caption"></div>
      </div>
    `;
    document.body.appendChild(lightbox);
  }

  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[currentIndex];
    const src = item.getAttribute('src');
    const alt = item.getAttribute('alt') || 'Campus Photo';
    
    lightboxImg.setAttribute('src', src);
    lightboxCaption.textContent = alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden'; // Stop scrolling background
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showNextImage() {
    openLightbox((currentIndex + 1) % galleryItems.length);
  }

  function showPrevImage() {
    openLightbox((currentIndex - 1 + galleryItems.length) % galleryItems.length);
  }

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  nextBtn?.addEventListener('click', showNextImage);
  prevBtn?.addEventListener('click', showPrevImage);

  // Close when clicking outside the content
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });
}

// --- Forms Validation & Local Storage Draft Persistence ---
function initForms() {
  // Contact Form
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const nameField = document.getElementById('contact-name');
    const emailField = document.getElementById('contact-email');
    const phoneField = document.getElementById('contact-phone');
    const subjectField = document.getElementById('contact-subject');
    const messageField = document.getElementById('contact-message');

    // Load Draft from Local Storage
    const savedDraft = JSON.parse(localStorage.getItem('contactFormDraft'));
    if (savedDraft) {
      if (nameField) nameField.value = savedDraft.name || '';
      if (emailField) emailField.value = savedDraft.email || '';
      if (phoneField) phoneField.value = savedDraft.phone || '';
      if (subjectField) subjectField.value = savedDraft.subject || '';
      if (messageField) messageField.value = savedDraft.message || '';
    }

    // Save Draft on Typing
    const saveDraft = () => {
      const draft = {
        name: nameField?.value || '',
        email: emailField?.value || '',
        phone: phoneField?.value || '',
        subject: subjectField?.value || '',
        message: messageField?.value || ''
      };
      localStorage.setItem('contactFormDraft', JSON.stringify(draft));
    };

    [nameField, emailField, phoneField, subjectField, messageField].forEach(field => {
      field?.addEventListener('input', saveDraft);
    });

    // Form Submission Validation
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameField?.value.trim() || '';
      const email = emailField?.value.trim() || '';
      const phone = phoneField?.value.trim() || '';
      const subject = subjectField?.value.trim() || '';
      const message = messageField?.value.trim() || '';

      if (!name || !email || !phone || !subject || !message) {
        showToast('Please fill out all fields in the contact form.', 'info');
        return;
      }

      // Regex validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast('Please enter a valid email address.', 'info');
        return;
      }

      const phonePattern = /^[0-9]{10}$/;
      if (!phonePattern.test(phone.replace(/[\s-+()]/g, ''))) {
        showToast('Please enter a valid 10-digit phone number.', 'info');
        return;
      }

      // Successful submit
      showToast('Thank You for Contacting Us!', 'success');
      
      // Clear draft & form
      localStorage.removeItem('contactFormDraft');
      contactForm.reset();
    });
  }

  // Admissions Application Form
  const admissionForm = document.getElementById('admission-form');
  if (admissionForm) {
    const nameField = document.getElementById('student-name');
    const emailField = document.getElementById('student-email');
    const phoneField = document.getElementById('student-phone');
    const courseField = document.getElementById('student-course');

    // Load Draft from Local Storage
    const savedDraft = JSON.parse(localStorage.getItem('admissionFormDraft'));
    if (savedDraft) {
      if (nameField) nameField.value = savedDraft.name || '';
      if (emailField) emailField.value = savedDraft.email || '';
      if (phoneField) phoneField.value = savedDraft.phone || '';
      if (courseField) courseField.value = savedDraft.course || '';
    }

    // Save Draft on Typing
    const saveDraft = () => {
      const draft = {
        name: nameField?.value || '',
        email: emailField?.value || '',
        phone: phoneField?.value || '',
        course: courseField?.value || ''
      };
      localStorage.setItem('admissionFormDraft', JSON.stringify(draft));
    };

    [nameField, emailField, phoneField, courseField].forEach(field => {
      field?.addEventListener('input', saveDraft);
    });

    // Form Submission Validation
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameField?.value.trim() || '';
      const email = emailField?.value.trim() || '';
      const phone = phoneField?.value.trim() || '';
      const course = courseField?.value || '';

      if (!name || !email || !phone || !course) {
        showToast('Please fill out all fields in the application form.', 'info');
        return;
      }

      // Regex validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast('Please enter a valid email address.', 'info');
        return;
      }

      const phonePattern = /^[0-9]{10}$/;
      if (!phonePattern.test(phone.replace(/[\s-+()]/g, ''))) {
        showToast('Please enter a valid 10-digit phone number.', 'info');
        return;
      }

      // Successful submit
      showToast('✔ Admission Form Submitted Successfully', 'success');
      
      // Clear draft & form
      localStorage.removeItem('admissionFormDraft');
      admissionForm.reset();
    });
  }

  // Brochure Download Trigger
  const downloadBrochureBtns = document.querySelectorAll('.download-brochure-btn');
  downloadBrochureBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('✔ Brochure Download Started', 'success');
      // Simulate file download by opening simple link or timing
      setTimeout(() => {
        const dummyLink = document.createElement('a');
        dummyLink.href = '#';
        dummyLink.setAttribute('download', 'college_brochure.pdf');
        document.body.appendChild(dummyLink);
        // It's a dummy download, so we just log or let it trigger.
        document.body.removeChild(dummyLink);
      }, 500);
    });
  });
}

// --- Department Tracker logic ---
function initDepartmentTracker() {
  const deptCards = document.querySelectorAll('.dept-card-btn');
  const trackerDisplay = document.getElementById('last-viewed-dept-display');
  
  // Show last viewed on page load
  if (trackerDisplay) {
    const lastDept = localStorage.getItem('lastViewedDepartment');
    if (lastDept) {
      trackerDisplay.innerHTML = `Last Viewed Department: <strong>${lastDept}</strong>`;
      trackerDisplay.style.display = 'block';
    } else {
      trackerDisplay.style.display = 'none';
    }
  }

  deptCards.forEach(btn => {
    btn.addEventListener('click', () => {
      const deptName = btn.getAttribute('data-dept-name');
      if (deptName) {
        localStorage.setItem('lastViewedDepartment', deptName);
        if (trackerDisplay) {
          trackerDisplay.innerHTML = `Last Viewed Department: <strong>${deptName}</strong>`;
          trackerDisplay.style.display = 'block';
        }
        showToast(`Viewing details for ${deptName}`, 'info');
      }
    });
  });
}

// --- Testimonial Slider ---
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  
  if (!track || slides.length === 0) return;
  
  let currentIdx = 0;
  const slideCount = slides.length;
  
  // Auto slide testimonials
  setInterval(() => {
    currentIdx = (currentIdx + 1) % slideCount;
    track.style.transform = `translateX(-${currentIdx * 100}%)`;
  }, 5000);
}

// --- Initialize Everything ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initPreloader();
  initScrollReveal();
  initHeroSlider();
  initStatsCounter();
  initEventCountdown();
  initFacultyFilter();
  initGalleryLightbox();
  initForms();
  initDepartmentTracker();
  initTestimonialSlider();
});
