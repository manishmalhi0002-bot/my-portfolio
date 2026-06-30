/* -------------------------------------------------------------
   MODERN FLUTTER DEVELOPER PORTFOLIO - JAVASCRIPT LOGIC
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. SCROLL PROGRESS BAR & NAV HEADER BACKGROUND ---
  const scrollProgress = document.getElementById('scrollProgress');
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    // Scroll progress bar
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      const scrollPercentage = (window.pageYOffset / totalScroll) * 100;
      scrollProgress.style.width = `${scrollPercentage}%`;
    }

    // Sticky header background
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });


  // --- 2. MOBILE MENU NAVIGATION TOGGLE ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('open')) {
      icon.className = 'fa-solid fa-xmark';
    } else {
      icon.className = 'fa-solid fa-bars';
    }
  });

  // Close mobile menu when a navigation link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      mobileToggle.querySelector('i').className = 'fa-solid fa-bars';
    });
  });


  // --- 3. TYPEWRITER ANIMATION (HERO SECTION) ---
  const typewriterText = document.getElementById('typewriter');
  const words = [
    "Android & iOS Apps.",
    "Flutter User Interfaces.",
    "Clean & Modern Code.",
    "Robust Mobile Solutions."
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typewriterText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Faster deleting speed
    } else {
      // Add character
      typewriterText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing speed
    }

    // Word completion states
    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Small pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Init typewriter if element exists
  if (typewriterText) {
    type();
  }


  // --- 4. INTERSECTION OBSERVER FOR SCROLL REVEAL ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        // Custom check to animate skill bars when the Skills category is revealed
        if (entry.target.classList.contains('skill-category')) {
          animateSkillBars(entry.target);
        }
        
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // Function to fill skill progress bar widths
  function animateSkillBars(categoryElement) {
    const progressFills = categoryElement.querySelectorAll('.skill-progress-fill');
    progressFills.forEach(fill => {
      const targetPercent = fill.getAttribute('data-progress');
      fill.style.width = targetPercent;
    });
  }


  // --- 5. ACTIVE NAV-LINK TRACKING ON SCROLL ---
  const sections = document.querySelectorAll('section');
  
  window.addEventListener('scroll', () => {
    let currentSectionId = 'home';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      
      // Check if page scroll is within the section range
      if (window.pageYOffset >= sectionTop - 120) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });


  // --- 6. 3D TILT EFFECT ON PROJECT CARDS ---
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const cardRect = card.getBoundingClientRect();
      
      // Calculate mouse coordinates relative to the card
      const x = e.clientX - cardRect.left;
      const y = e.clientY - cardRect.top;
      
      // Normalize values (coordinates relative to card center, from -0.5 to 0.5)
      const px = (x / cardRect.width) - 0.5;
      const py = (y / cardRect.height) - 0.5;
      
      // Calculate rotation angles (max tilt angle of 10 degrees)
      const rotateX = -py * 12;
      const rotateY = px * 12;
      
      // Apply translation and 3D rotations
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
      card.style.boxShadow = `0 15px 30px rgba(2, 176, 255, 0.2), 0 0 15px rgba(99, 102, 241, 0.1)`;
    });

    card.addEventListener('mouseleave', () => {
      // Reset transformations
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.boxShadow = '';
    });
  });


  // --- 7. CONTACT FORM SUBMISSION WITH STATUS ANIMATION ---
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const btnSubmit = document.getElementById('btnSubmitContact');

  // Inbox DOM elements
  const btnToggleInbox = document.getElementById('btnToggleInbox');
  const btnClearInbox = document.getElementById('btnClearInbox');
  const inboxMessagesList = document.getElementById('inboxMessagesList');
  const noMessagesPlaceholder = document.getElementById('noMessagesPlaceholder');
  const inboxBadge = document.getElementById('inboxBadge');

  // Load initial messages
  let messages = JSON.parse(localStorage.getItem('contactMessages')) || [];

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page reload
      
      // Extract form values
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const subject = document.getElementById('contactSubject').value.trim();
      const message = document.getElementById('contactMessage').value.trim();
      
      if (!name || !email || !subject || !message) {
        showStatus('Please fill in all fields.', 'error');
        return;
      }

      // Show submitting indicator
      btnSubmit.disabled = true;
      btnSubmit.innerHTML = `Sending... <i class="fa-solid fa-spinner fa-spin"></i>`;
      formStatus.style.display = 'none';

      // Simulate API network request delay
      setTimeout(() => {
        // Save message to localStorage
        saveMessage(name, email, subject, message);

        // Reset button
        btnSubmit.disabled = false;
        btnSubmit.innerHTML = `Send Message <i class="fa-solid fa-paper-plane"></i>`;
        
        // Show success status
        showStatus(`Thanks, ${name}! Your message has been sent successfully. Check the inbox below!`, 'success');
        
        // Reset form inputs
        contactForm.reset();
      }, 1500);
    });
  }

  function showStatus(text, type) {
    formStatus.textContent = text;
    formStatus.className = `form-status ${type}`;
    formStatus.style.display = 'block';

    // Fade out status after 5 seconds
    setTimeout(() => {
      formStatus.style.transition = 'opacity 0.5s ease';
      formStatus.style.opacity = '0';
      
      setTimeout(() => {
        formStatus.style.display = 'none';
        formStatus.style.opacity = '1';
        formStatus.style.transition = '';
      }, 500);
    }, 5000);
  }

  // --- 8. ADMIN MESSAGES INBOX LOGIC ---
  function saveMessage(name, email, subject, message) {
    const timestamp = new Date().toLocaleString();
    const id = Date.now().toString();
    const newMsg = { id, name, email, subject, message, date: timestamp };
    
    messages.unshift(newMsg); // Add new message to the top of list
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    renderMessages();
  }

  function renderMessages() {
    // Clear dynamic message cards (keep no-messages placeholder)
    const cards = inboxMessagesList.querySelectorAll('.inbox-card');
    cards.forEach(card => card.remove());

    inboxBadge.textContent = messages.length;

    if (messages.length === 0) {
      noMessagesPlaceholder.style.display = 'block';
      btnClearInbox.style.display = 'none';
    } else {
      noMessagesPlaceholder.style.display = 'none';
      btnClearInbox.style.display = 'block';

      messages.forEach(msg => {
        const cardEl = document.createElement('div');
        cardEl.className = 'inbox-card';
        cardEl.innerHTML = `
          <div class="inbox-card-header">
            <div class="inbox-sender-info">
              <h4>${escapeHTML(msg.name)}</h4>
              <p><a href="mailto:${escapeHTML(msg.email)}">${escapeHTML(msg.email)}</a></p>
            </div>
            <div class="inbox-meta">
              <span class="inbox-time">${msg.date}</span>
              <button class="btn-delete-msg" data-id="${msg.id}" title="Delete Message">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
          </div>
          <div class="inbox-subject">Subject: ${escapeHTML(msg.subject)}</div>
          <div class="inbox-body">${escapeHTML(msg.message)}</div>
        `;

        // Listen for single deletion
        cardEl.querySelector('.btn-delete-msg').addEventListener('click', () => {
          deleteMessage(msg.id);
        });

        inboxMessagesList.appendChild(cardEl);
      });
    }
  }

  function deleteMessage(id) {
    messages = messages.filter(msg => msg.id !== id);
    localStorage.setItem('contactMessages', JSON.stringify(messages));
    renderMessages();
  }

  // Toggle Inbox display
  if (btnToggleInbox && inboxMessagesList) {
    btnToggleInbox.addEventListener('click', () => {
      const isHidden = inboxMessagesList.style.display === 'none';
      if (isHidden) {
        inboxMessagesList.style.display = 'flex';
        btnToggleInbox.innerHTML = `Hide Inbox <i class="fa-solid fa-chevron-up"></i>`;
      } else {
        inboxMessagesList.style.display = 'none';
        btnToggleInbox.innerHTML = `Show Inbox <i class="fa-solid fa-chevron-down"></i>`;
      }
    });
  }

  // Clear all messages
  if (btnClearInbox) {
    btnClearInbox.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete ALL messages in the inbox?')) {
        messages = [];
        localStorage.setItem('contactMessages', JSON.stringify(messages));
        renderMessages();
      }
    });
  }

  // Helper function to escape HTML special characters to prevent XSS
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Render on initial load
  renderMessages();

});
