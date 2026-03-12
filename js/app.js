document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dark Mode Toggle Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const body = document.body;

  // Check for saved theme preference in localStorage
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
    updateThemeButtonText('dark');
  }

  themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    const isDark = body.classList.contains('dark-theme');

    // Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Update button text/icon
    updateThemeButtonText(isDark ? 'dark' : 'light');
  });

  function updateThemeButtonText(theme) {
    themeToggleBtn.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
    themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }

  // --- 2. Mock Portfolio Data ---
  const portfolioProjects = [
    {
      id: 1,
      category: 'Web Development',
      title: 'E-commerce Platform',
      text: 'A modern full-stack e-commerce solution with real-time inventory tracking and secure payment gateways.',
      imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&auto=format&fit=crop&q=60'
    },
    {
      id: 2,
      category: 'UI/UX Design',
      title: 'Finance Dashboard app',
      text: 'Intuitive and accessible mobile application designed to help users track their personal finances effortlessly.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=60'
    },
    {
      id: 3,
      category: 'Branding',
      title: 'Artisan Coffee Roasters',
      text: 'Complete brand identity redesign including logo, packaging, and digital presence for a local coffee shop.',
      imageUrl: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&auto=format&fit=crop&q=60'
    },
    {
      id: 4,
      category: 'Data Visualization',
      title: 'Global Climate Tracker',
      text: 'Interactive dashboard visualizing complex climate data sets to make them accessible to the general public.',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=60' // reusing for demo
    },
    {
      id: 5,
      category: 'Mobile App',
      title: 'Fitness Companion',
      text: 'Cross-platform mobile app that syncs with wearables to provide personalized workout routines and analytics.',
      imageUrl: 'https://images.unsplash.com/photo-1526506114642-4b20a59b9ec8?w=600&auto=format&fit=crop&q=60'
    },
    {
      id: 6,
      category: 'Web Accessibility',
      title: 'Inclusive Government Portal',
      text: 'Overhaul of a municipal website ensuring strict adherence to WCAG 2.1 AA accessibility guidelines.',
      imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&auto=format&fit=crop&q=60'
    }
  ];

  // --- 3. Render Cards Function ---
  const dataContainer = document.getElementById('data-container');

  function renderProjects(projects) {
    if (!dataContainer) return;

    const cardsHtml = projects.map(project => `
      <article class="card">
        <img class="card-image" src="${project.imageUrl}" alt="${project.title} screenshot" loading="lazy">
        <div class="card-content">
          <p class="card-category" aria-label="Category: ${project.category}">${project.category}</p>
          <h3 class="card-title">${project.title}</h3>
          <p class="card-text">${project.text}</p>
        </div>
      </article>
    `).join('');

    dataContainer.innerHTML = cardsHtml;
  }

  // Initial render
  renderProjects(portfolioProjects);

  // --- 4. IntersectionObserver for Fade-in Scroll Animation ---
  const cards = document.querySelectorAll('.card');

  // Observer options
  const observerOptions = {
    root: null, // viewport
    rootMargin: '0px',
    threshold: 0.1 // Trigger when 10% of the card is visible
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add visible class to trigger CSS transition
        entry.target.classList.add('visible');
        // Unobserve once animated to prevent repeating
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Start observing all rendered cards
  cards.forEach(card => {
    fadeObserver.observe(card);
  });
});
