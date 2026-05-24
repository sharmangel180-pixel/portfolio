/* ==========================================================================
   ANGEL SHARMA - PORTFOLIO INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. INITIALIZE LUCIDE ICONS
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. CONSTELLATION NETWORK STARFIELD CANVAS
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 40 : 90;
  const connectionDistance = 120;
  let mouse = { x: null, y: null, radius: 150 };

  // Set canvas size
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Particle Class
  class Particle {
    constructor() {
      this.reset();
      // Start in random positions initially
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      // Use HSL colors to fit neon theme
      this.alpha = Math.random() * 0.5 + 0.2;
      this.color = Math.random() > 0.5 ? `rgba(6, 182, 212, ${this.alpha})` : `rgba(168, 85, 247, ${this.alpha})`;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around screen borders
      if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
      if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;

      // Mouse interactive push/pull vector
      if (mouse.x !== null && mouse.y !== null) {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < mouse.radius) {
          // Subtle attraction toward cursor to feel "intelligent" and magnetic
          const force = (mouse.radius - dist) / mouse.radius;
          this.x += (dx / dist) * force * 0.8;
          this.y += (dy / dist) * force * 0.8;
        }
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.fill();
    }
  }

  // Populate particles array
  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }
  initParticles();

  // Constellation network links
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          // Adjust line thickness & opacity based on proximity
          let opacity = (1 - (dist / connectionDistance)) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  // Animation Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Clear shadow configurations for drawing connection lines
    ctx.shadowBlur = 0;
    drawLines();

    // Draw and update each point
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();


  // 3. TYPING EFFECT
  const typedTextSpan = document.getElementById("typed-text");
  const textArray = ["AI / ML Student", "Developer", "Tech Enthusiast", "Problem Solver"];
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000; // Delay between full words
  let textArrayIndex = 0;
  let charIndex = 0;

  function type() {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  }

  function erase() {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, typingSpeed + 50);
    }
  }

  // Kickstart typing sequence
  if (typedTextSpan) {
    setTimeout(type, 800);
  }


  // 4. STICKY NAV HEADER & BACK TO TOP BUTTON
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    // Nav header collapse scroll trigger
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Floating arrow visibility
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });


  // 5. MOBILE DRAWER NAVIGATION MENU
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close mobile drawer when link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }


  // 6. FLOATING ACTIVE NAVBAR TRACKER & INTERSECTION OBSERVER
  const sections = document.querySelectorAll('section[id]');
  
  const options = {
    root: null,
    rootMargin: '-30% 0px -60% 0px', // Trigger highlights when element spans the primary screen center
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, options);

  sections.forEach(section => observer.observe(section));


  // 7. INTERACTIVE AI CHATBOT SIMULATOR LOGIC
  const chatArea = document.getElementById('terminal-chat-area');
  const chatBtns = document.querySelectorAll('.chat-btn');
  
  // Custom response database
  const chatbotReplies = {
    degree: "Currently pursuing B.Tech ECE with a specialization in <strong>AI & ML</strong> at <strong>Galgotias University</strong> (Class of 2026). Active student learning hardware-software cognitive architectures!",
    skills: "Here is my technological core stack: <strong>Python, C++, Machine Learning, TensorFlow, React, Node.js, and Tailwind CSS</strong>. I love writing semantic, optimized architectures.",
    career: "I focus heavily on **Intelligent prediction, NLP chatbots, and spatial AR/VR puzzle learning frameworks**. Passionate about blending automation with creative interactive code!",
    interest: "I am an active <strong>IEEE Student Branch Member</strong>. I hosted group coding bootcamps, organized freshman logic discussions, and enjoy canvases and tech communities!"
  };

  function appendMessage(sender, text) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-msg' : 'system-msg');

    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('msg-avatar');
    avatarDiv.innerHTML = sender === 'user' ? '<i data-lucide="user-check"></i>' : '<i data-lucide="cpu"></i>';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.classList.add('msg-bubble');
    bubbleDiv.innerHTML = text;

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(bubbleDiv);
    chatArea.appendChild(messageDiv);
    
    // Refresh icons inside new bubble
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Scroll to bottom
    chatArea.scrollTop = chatArea.scrollHeight;
  }

  function simulateChatResponse(queryKey) {
    // 1. Show Typing dots indicator
    const typingDiv = document.createElement('div');
    typingDiv.classList.add('message', 'system-msg', 'typing-indicator');
    
    const avatarDiv = document.createElement('div');
    avatarDiv.classList.add('msg-avatar');
    avatarDiv.innerHTML = '<i data-lucide="cpu"></i>';
    
    const bubbleDiv = document.createElement('div');
    bubbleDiv.classList.add('msg-bubble');
    bubbleDiv.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(avatarDiv);
    typingDiv.appendChild(bubbleDiv);
    chatArea.appendChild(typingDiv);
    chatArea.scrollTop = chatArea.scrollHeight;
    
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // 2. Erase typing dots and append text after 800ms delay
    setTimeout(() => {
      const indicator = chatArea.querySelector('.typing-indicator');
      if (indicator) indicator.remove();
      
      const replyText = chatbotReplies[queryKey] || "I'm not sure how to answer that yet! Try click-triggering one of the helpful suggested options.";
      appendMessage('system', replyText);
    }, 850);
  }

  chatBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const queryKey = e.target.getAttribute('data-query');
      const queryText = e.target.textContent;

      // Disable buttons temporarily to prevent quick spamming
      chatBtns.forEach(b => b.disabled = true);

      // Append User Msg
      appendMessage('user', queryText);

      // Get Chat Response
      simulateChatResponse(queryKey);

      // Re-enable buttons after simulation completes
      setTimeout(() => {
        chatBtns.forEach(b => b.disabled = false);
      }, 1000);
    });
  });


  // 8. SCROLL DRIVEN ANIMATIONS: TIMELINE & SKILL METERS & FADES
  const timelineProgress = document.getElementById('timeline-progress');
  const timelineSection = document.querySelector('.section.experience');
  const animElements = document.querySelectorAll('.animate-on-scroll');
  const progressBars = document.querySelectorAll('.skill-progress');

  // Trigger animations on scroll
  function handleScrollAnimations() {
    const triggerBottom = (window.innerHeight / 5) * 4;

    // Fading sections and containers
    animElements.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        el.classList.add('appear');
        
        // If it's a skills category, animate individual meter lines
        if (el.classList.contains('skills-category-card')) {
          const barsInCard = el.querySelectorAll('.skill-progress');
          barsInCard.forEach(bar => {
            const width = bar.parentElement.previousElementSibling.querySelector('.skill-percent').textContent;
            let targetWidth = '50%';
            if (width === 'Expert') targetWidth = '95%';
            else if (width === 'Advanced') targetWidth = '87%';
            else if (width === 'Intermediate') targetWidth = '77%';
            else if (width === 'Familiar') targetWidth = '62%';
            
            bar.style.width = targetWidth;
          });
        }
      }
    });

    // Dynamic Vertical Timeline Track Fill
    if (timelineSection && timelineProgress) {
      const rect = timelineSection.getBoundingClientRect();
      const sectionHeight = rect.height;
      const sectionTop = rect.top;

      // How far down the section has scrolled through the viewport
      let scrolledAmount = (window.innerHeight / 2) - sectionTop;
      
      // Keep boundary parameters [0, 100%]
      let percentage = (scrolledAmount / sectionHeight) * 100;
      if (percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;

      timelineProgress.style.height = `${percentage}%`;

      // Illuminate respective timeline items as progress track passes them
      const timelineItems = document.querySelectorAll('.timeline-item');
      timelineItems.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;
        if (itemTop < (window.innerHeight / 2)) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }
  }

  window.addEventListener('scroll', handleScrollAnimations);
  // Execute once initially on load to handle pre-scrolled tabs
  setTimeout(handleScrollAnimations, 100);


  // 9. COPY EMAIL TO CLIPBOARD CHANNEL
  const emailCard = document.getElementById('email-card');
  const copyBadge = document.getElementById('copy-badge');

  if (emailCard && copyBadge) {
    emailCard.addEventListener('click', () => {
      const email = document.getElementById('email-value').textContent;
      
      navigator.clipboard.writeText(email).then(() => {
        // Change text state
        copyBadge.innerHTML = '<i data-lucide="check"></i> Copied!';
        if (typeof lucide !== 'undefined') lucide.createIcons();
        
        // Reset copy badge after 2.5s
        setTimeout(() => {
          copyBadge.innerHTML = '<i data-lucide="copy"></i> Copy';
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 2500);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  }


  // 10. CONTACT FORM REAL-TIME VALIDATION & SIMULATED SEND
  const contactForm = document.getElementById('contact-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusMsg = document.getElementById('form-status-msg');

  // Input elements
  const fields = [
    { id: 'form-name', validate: (val) => val.trim().length > 0 },
    { id: 'form-email', validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
    { id: 'form-subject', validate: (val) => val.trim().length > 0 },
    { id: 'form-message', validate: (val) => val.trim().length > 0 }
  ];

  // Helper validation loop
  function checkFieldValidity(fieldObj) {
    const input = document.getElementById(fieldObj.id);
    if (!input) return true;

    const isValid = fieldObj.validate(input.value);
    const formGroup = input.parentElement;
    
    if (!isValid) {
      formGroup.classList.add('invalid');
      return false;
    } else {
      formGroup.classList.remove('invalid');
      return true;
    }
  }

  // Bind real-time input checks to clear errors once corrected
  fields.forEach(field => {
    const input = document.getElementById(field.id);
    if (input) {
      // Clear invalid class on keyup/change
      input.addEventListener('input', () => {
        if (field.validate(input.value)) {
          input.parentElement.classList.remove('invalid');
        }
      });
      // Validate on blur
      input.addEventListener('blur', () => {
        checkFieldValidity(field);
      });
    }
  });

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isFormValid = true;
      
      // Run complete validation scan
      fields.forEach(field => {
        const valid = checkFieldValidity(field);
        if (!valid) isFormValid = false;
      });

      if (isFormValid) {
        // Change submit button status
        submitBtn.disabled = true;
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Sending Message...</span><i data-lucide="loader" class="btn-icon animate-spin"></i>';
        if (typeof lucide !== 'undefined') lucide.createIcons();

        // Simulate secure SMTP post lag (1.5 seconds)
        setTimeout(() => {
          // Success Response
          statusMsg.className = 'form-status-msg success';
          statusMsg.innerHTML = 'Thank you, Angel Sharma! Your message has been sent successfully. 💜';
          
          // Reset form fields
          contactForm.reset();
          
          // Reset button
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          if (typeof lucide !== 'undefined') lucide.createIcons();
          
          // Fade status out after 6s
          setTimeout(() => {
            statusMsg.style.opacity = '0';
            setTimeout(() => {
              statusMsg.style.display = 'none';
              statusMsg.style.opacity = '1';
            }, 500);
          }, 6000);

        }, 1500);
      } else {
        // Form is invalid, trigger shake alert or error message
        statusMsg.className = 'form-status-msg error';
        statusMsg.innerHTML = 'Please fill out all fields correctly before submitting.';
        statusMsg.style.display = 'block';
      }
    });
  }
});
