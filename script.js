/* =========================================
   DEVELOPER PORTFOLIO - COMPLETE SCRIPTS
   ========================================= */

// =========================================
// 1. TOAST NOTIFICATION
// =========================================
function showToast(message, type = 'success') {
  // Remove existing toast if present
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast element
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  // Add icon based on type
  const icon = type === 'success' ? '✓' : '✕';
  toast.innerHTML = `<span>${icon}</span> ${message}`;
  
  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.add('visible');
  }, 10);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => {
      if (toast.parentNode) {
        toast.remove();
      }
    }, 400); // Wait for transition to complete
  }, 3000);
}

// =========================================
// 2. SCROLL REVEAL
// =========================================
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optional: stop observing after reveal
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}

// =========================================
// 3. HAMBURGER MENU
// =========================================
function initHamburger() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (!hamburger || !navLinks) return;

  // Toggle menu on hamburger click
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when a nav link is clicked
  const navItems = navLinks.querySelectorAll('a');
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });

  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}

// =========================================
// 4. ACTIVE NAV
// =========================================
function setActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-links a');
  
  navLinks.forEach(link => {
    // Remove existing active classes
    link.classList.remove('active');
    
    const linkPath = link.getAttribute('href');
    
    // Handle home/index page
    if (currentPath.endsWith('/') || currentPath.includes('index.html')) {
      if (linkPath === 'index.html' || linkPath === '/' || linkPath === './') {
        link.classList.add('active');
      }
    }
    // Handle other pages
    else if (linkPath && currentPath.includes(linkPath.replace('./', ''))) {
      link.classList.add('active');
    }
    // Special case: if no match and it's the home link, don't activate
    else if (currentPath.includes('index.html') && linkPath === 'index.html') {
      link.classList.add('active');
    }
  });

  // Fallback: if no active link, activate the first one (home)
  const hasActive = document.querySelector('.nav-links a.active');
  if (!hasActive && navLinks.length > 0) {
    const homeLink = document.querySelector('.nav-links a[href="index.html"]') || 
                     document.querySelector('.nav-links a[href="./"]') ||
                     navLinks[0];
    if (homeLink) {
      homeLink.classList.add('active');
    }
  }
}

// =========================================
// 5. NAVBAR SCROLL EFFECT
// =========================================
function initNavScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;
    
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  });

  // Initial check
  updateNavbar();
}

// =========================================
// 6. TYPED TEXT EFFECT
// =========================================
function initTyped() {
  const typedElement = document.getElementById('typedText');
  if (!typedElement) return;

  const words = [
    'Frontend Developer',
    'React Developer',
    'UI/UX Enthusiast',
    'Problem Solver'
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isPaused) {
      setTimeout(() => {
        isPaused = false;
        typeEffect();
      }, 2000);
      return;
    }

    if (!isDeleting) {
      // Typing forward
      typedElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentWord.length) {
        // Word complete - pause then start deleting
        isPaused = true;
        setTimeout(() => {
          isPaused = false;
          isDeleting = true;
          typeEffect();
        }, 2000);
        return;
      }
    } else {
      // Deleting
      typedElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        // Move to next word
        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    // Speed control
    const typeSpeed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, typeSpeed);
  }

  // Add cursor element
  const cursor = document.createElement('span');
  cursor.className = 'typed-cursor';
  cursor.textContent = '|';
  cursor.style.animation = 'blink 0.7s infinite';
  typedElement.parentNode.insertBefore(cursor, typedElement.nextSibling);

  // Add blink animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
    .typed-cursor {
      color: var(--cyan);
      font-weight: 300;
      margin-left: 2px;
    }
  `;
  document.head.appendChild(style);

  // Start the typing effect
  setTimeout(typeEffect, 500);
}

// =========================================
// 7. SKILL PROGRESS BARS
// =========================================
function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  if (!skillFills.length) return;

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const skillFill = entry.target;
        const targetWidth = skillFill.getAttribute('data-width');
        
        if (targetWidth) {
          // Set the CSS variable for the animation
          skillFill.style.setProperty('--fill-width', targetWidth + '%');
          // Trigger animation
          skillFill.style.animation = 'none';
          skillFill.offsetHeight; // Force reflow
          skillFill.style.animation = 'fillBar 1.5s ease-out forwards';
          skillFill.style.width = targetWidth + '%';
        }
        
        // Stop observing after animation starts
        skillObserver.unobserve(skillFill);
      }
    });
  }, {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
  });

  skillFills.forEach(fill => {
    // Initialize to 0 width
    fill.style.width = '0';
    fill.style.setProperty('--fill-width', '0%');
    skillObserver.observe(fill);
  });
}

// =========================================
// 8. CONTACT FORM
// =========================================
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  const successCard = document.getElementById('successCard');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  // Validation patterns
  const validators = {
    name: (value) => value.trim().length >= 2,
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
    message: (value) => value.trim().length >= 10
  };

  // Error messages
  const errorMessages = {
    name: 'Please enter your name (at least 2 characters)',
    email: 'Please enter a valid email address',
    message: 'Please enter your message (at least 10 characters)'
  };

  // Clear all field errors
  function clearErrors() {
    const errors = contactForm.querySelectorAll('.field-error');
    errors.forEach(error => {
      error.textContent = '';
    });
  }

  // Show field error
  function showFieldError(fieldName, message) {
    const errorElement = contactForm.querySelector(`.field-error[data-field="${fieldName}"]`);
    if (errorElement) {
      errorElement.textContent = message;
    }
  }

  // Validate single field
  function validateField(fieldName, value) {
    const validator = validators[fieldName];
    if (validator && !validator(value)) {
      showFieldError(fieldName, errorMessages[fieldName]);
      return false;
    }
    return true;
  }

  // Real-time validation on blur
  const inputs = contactForm.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    const fieldName = input.getAttribute('name');
    
    input.addEventListener('blur', () => {
      validateField(fieldName, input.value);
    });

    input.addEventListener('input', () => {
      const errorElement = contactForm.querySelector(`.field-error[data-field="${fieldName}"]`);
      if (errorElement && errorElement.textContent) {
        validateField(fieldName, input.value);
      }
    });
  });

  // Form submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const formData = new FormData(contactForm);
    const name = formData.get('name') || '';
    const email = formData.get('email') || '';
    const message = formData.get('message') || '';

    let isValid = true;

    // Validate all fields
    if (!validators.name(name)) {
      showFieldError('name', errorMessages.name);
      isValid = false;
    }

    if (!validators.email(email)) {
      showFieldError('email', errorMessages.email);
      isValid = false;
    }

    if (!validators.message(message)) {
      showFieldError('message', errorMessages.message);
      isValid = false;
    }

    if (!isValid) {
      showToast('Please fix the errors in the form', 'error');
      return;
    }

    // Simulate form submission
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    setTimeout(() => {
      // Success - hide form, show success card
      contactForm.style.display = 'none';
      if (successCard) {
        successCard.style.display = 'block';
        successCard.classList.add('visible');
      }
      
      showToast('Message sent successfully! I\'ll get back to you soon.', 'success');

      // Reset form for future use
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
      contactForm.reset();
    }, 1500);
  });

  // Reset form if user wants to send another message
  const sendAnother = document.getElementById('sendAnother');
  if (sendAnother) {
    sendAnother.addEventListener('click', (e) => {
      e.preventDefault();
      contactForm.style.display = 'flex';
      if (successCard) {
        successCard.style.display = 'none';
        successCard.classList.remove('visible');
      }
      contactForm.reset();
      clearErrors();
    });
  }
}

// =========================================
// 9. CHARACTER COUNTER
// =========================================
function initCharCounter() {
  const messageTextarea = document.getElementById('messageTextarea');
  const charCounter = document.getElementById('charCounter');
  
  if (!messageTextarea || !charCounter) return;

  const maxChars = 500;

  function updateCounter() {
    const currentLength = messageTextarea.value.length;
    charCounter.textContent = `${currentLength} / ${maxChars}`;
    
    // Change color if over limit
    if (currentLength > maxChars) {
      charCounter.style.color = '#ff4d6a';
      charCounter.style.fontWeight = '700';
    } else if (currentLength > maxChars * 0.9) {
      charCounter.style.color = '#ffa500';
      charCounter.style.fontWeight = '600';
    } else {
      charCounter.style.color = 'var(--gray)';
      charCounter.style.fontWeight = '400';
    }
  }

  messageTextarea.addEventListener('input', updateCounter);
  
  // Initial count
  updateCounter();

  // Optional: prevent typing beyond max
  messageTextarea.addEventListener('keydown', function(e) {
    if (this.value.length >= maxChars && 
        e.key !== 'Backspace' && 
        e.key !== 'Delete' && 
        e.key !== 'ArrowLeft' && 
        e.key !== 'ArrowRight' && 
        e.key !== 'ArrowUp' && 
        e.key !== 'ArrowDown' &&
        !e.ctrlKey && 
        !e.metaKey) {
      e.preventDefault();
    }
  });
}

// =========================================
// 10. PROJECT FILTER
// =========================================
function initProjectFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  if (!filterButtons.length || !projectCards.length) return;

  // Set first button as active by default
  if (filterButtons.length > 0) {
    filterButtons[0].classList.add('active');
  }

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');
      
      // Filter projects
      projectCards.forEach(card => {
        const cardTech = card.getAttribute('data-tech');
        
        if (filterValue === 'all' || cardTech === filterValue) {
          // Show card
          card.classList.remove('hidden');
          card.style.display = '';
          
          // Add reveal animation
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          
          setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          // Hide card
          card.classList.add('hidden');
          card.style.display = 'none';
        }
      });

      // Check if no projects match
      const visibleCards = document.querySelectorAll('.project-card:not(.hidden)');
      const noResults = document.getElementById('noResults');
      
      if (noResults) {
        if (visibleCards.length === 0) {
          noResults.style.display = 'block';
        } else {
          noResults.style.display = 'none';
        }
      }
    });
  });
}

// =========================================
// 11. DOM CONTENT LOADED
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize common features
  initHamburger();
  setActiveNav();
  initNavScroll();
  initScrollReveal();

  // Get current page
  const page = window.location.pathname.toLowerCase();

  // Page-specific initializations
  if (page.includes('index.html') || page.endsWith('/') || page === '') {
    initTyped();
  }
  
  if (page.includes('skills.html')) {
    initSkillBars();
  }
  
  if (page.includes('contact.html')) {
    initContactForm();
    initCharCounter();
  }
  
  if (page.includes('projects.html')) {
    initProjectFilter();
  }

  // Add smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href && href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  console.log('%c🚀 Developer Portfolio Ready %c| %cAll systems initialized',
    'color: #00D4FF; font-size: 14px; font-weight: bold;',
    '',
    'color: #A0A8C0;');
  console.log('%c💡 Tip: Check the console for any errors or warnings',
    'color: #A0A8C0; font-style: italic;');
});