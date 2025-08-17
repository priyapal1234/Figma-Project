document.addEventListener('DOMContentLoaded', function() {
    // Navigation scroll effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle) {
      menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
      });
    }
  
    // Smooth scrolling for navigation links
    const links = document.querySelectorAll('a[href^="#"]');
    
    for (const link of links) {
      link.addEventListener('click', clickHandler);
    }
    
    function clickHandler(e) {
      e.preventDefault();
      const href = this.getAttribute('href');
      const offsetTop = document.querySelector(href).offsetTop - 70;
      
      scroll({
        top: offsetTop,
        behavior: 'smooth'
      });
      
      // Close mobile menu if open
      if (navLinks.classList.contains('active')) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    }
  
    // Video play button
    const playButton = document.querySelector('.play-button');
    const videoContainer = document.querySelector('.video-container');
    
    if (playButton) {
      playButton.addEventListener('click', function() {
        const videoImg = videoContainer.querySelector('img');
        const iframe = document.createElement('iframe');
        iframe.width = '100%';
        iframe.height = videoImg.offsetHeight;
        iframe.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
        iframe.title = 'Figma Tutorial';
        iframe.frameBorder = '0';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        
        videoContainer.replaceChild(iframe, videoImg);
        playButton.remove();
      });
    }
  
    // Testimonial slider
    const testimonials = [
      {
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/IBM_logo.svg/2560px-IBM_logo.svg.png',
        text: '"Our company used Figma and it was a game-changer for design workflow. We couldnot imagine working any other way now."',
        author: 'John Smith',
        position: 'Design Lead, IBM',
        image: 'https://randomuser.me/api/portraits/men/32.jpg'
      },
      {
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/2048px-Microsoft_logo.svg.png',
        text: '"Figma has revolutionized our design process. The collaborative features have made our team more efficient than ever before."',
        author: 'Sarah Johnson',
        position: 'UX Director, Microsoft',
        image: 'https://randomuser.me/api/portraits/women/44.jpg'
      },
      {
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/2560px-Google_2015_logo.svg.png',
        text: '"We transitioned our entire design team to Figma and saw immediate improvements in productivity and design consistency."',
        author: 'Michael Chen',
        position: 'Product Designer, Google',
        image: 'https://randomuser.me/api/portraits/men/67.jpg'
      }
    ];
    
    const testimonialContainer = document.querySelector('.testimonial');
    const dots = document.querySelectorAll('.nav-dot');
    
    if (dots.length > 0) {
      dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
          setActiveDot(index);
          setActiveTestimonial(index);
        });
      });
    }
    
    function setActiveDot(index) {
      const dots = document.querySelectorAll('.nav-dot');
      dots.forEach(dot => dot.classList.remove('active'));
      dots[index].classList.add('active');
    }
    
    function setActiveTestimonial(index) {
      const testimonial = testimonials[index];
      const content = `
        <div class="testimonial-logo">
          <img src="${testimonial.logo}" alt="Company logo" class="company-logo">
        </div>
        <p class="testimonial-text">${testimonial.text}</p>
        <div class="testimonial-author">
          <div class="author-image">
            <img src="${testimonial.image}" alt="${testimonial.author}">
          </div>
          <div class="author-info">
            <h4>${testimonial.author}</h4>
            <p>${testimonial.position}</p>
          </div>
        </div>
      `;
      
      testimonialContainer.innerHTML = content;
    }
  
    // Contact form validation
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        let isValid = true;
        
        if (name.value.trim() === '') {
          isValid = false;
          showError(name, 'Name is required');
        } else {
          removeError(name);
        }
        
        if (email.value.trim() === '') {
          isValid = false;
          showError(email, 'Email is required');
        } else if (!isValidEmail(email.value)) {
          isValid = false;
          showError(email, 'Please enter a valid email');
        } else {
          removeError(email);
        }
        
        if (message.value.trim() === '') {
          isValid = false;
          showError(message, 'Message is required');
        } else {
          removeError(message);
        }
        
        if (isValid) {
          // Simulate form submission
          const submitButton = contactForm.querySelector('button[type="submit"]');
          const originalText = submitButton.textContent;
          
          submitButton.disabled = true;
          submitButton.textContent = 'Sending...';
          
          setTimeout(() => {
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            submitButton.disabled = false;
            submitButton.textContent = originalText;
          }, 1500);
        }
      });
    }
    
    function showError(input, message) {
      const formGroup = input.parentElement;
      const errorElement = formGroup.querySelector('.error-message') || document.createElement('div');
      
      errorElement.className = 'error-message';
      errorElement.style.color = '#e11d48';
      errorElement.style.fontSize = '0.85rem';
      errorElement.style.marginTop = '5px';
      errorElement.textContent = message;
      
      if (!formGroup.querySelector('.error-message')) {
        formGroup.appendChild(errorElement);
      }
      
      input.style.borderColor = '#e11d48';
    }
    
    function removeError(input) {
      const formGroup = input.parentElement;
      const errorElement = formGroup.querySelector('.error-message');
      
      if (errorElement) {
        formGroup.removeChild(errorElement);
      }
      
      input.style.borderColor = '#d1d5db';
    }
    
    function isValidEmail(email) {
      const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
      return re.test(String(email).toLowerCase());
    }
  
    // Intersection Observer for fade-in animations
    const fadeElements = document.querySelectorAll('.feature-card, .product-content, .pricing-card, .testimonial');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1
    });
    
    fadeElements.forEach(element => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(20px)';
      element.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
      fadeInObserver.observe(element);
    });
  });
  
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
  
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      let isValid = true;
  
      if (name.value.trim() === '') {
        isValid = false;
        showError(name, 'Name is required');
      } else {
        removeError(name);
      }
  
      if (email.value.trim() === '') {
        isValid = false;
        showError(email, 'Email is required');
      } else if (!isValidEmail(email.value)) {
        isValid = false;
        showError(email, 'Please enter a valid email');
      } else {
        removeError(email);
      }
  
      if (message.value.trim() === '') {
        isValid = false;
        showError(message, 'Message is required');
      } else {
        removeError(message);
      }
  
      if (isValid) {
        setTimeout(() => {
          // Show custom confirmation
          alert('Thanks for reaching out to us!');
          
          // Redirect to homepage (change "/" to your actual home path if needed)
          window.location.href = '/';
        }, 500);
      }
    });
  }
  