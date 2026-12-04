/* ============================================================
   PORTFOLIO — Youssef Ait Elfatmi — script.js
   Vanilla JS only. Organized by feature, each self-contained.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. THEME TOGGLE (dark / light, persisted) ---------- */
  (function themeToggle() {
    const root = document.documentElement;
    const btn = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');
    const saved = localStorage.getItem('portfolio-theme');

    if (saved) root.setAttribute('data-theme', saved);
    updateIcon();

    btn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      updateIcon();
    });

    function updateIcon() {
      const theme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      icon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
  })();

  /* ---------- 2. MOBILE NAV ---------- */
  (function mobileNav() {
    const burger = document.getElementById('navBurger');
    const links = document.getElementById('navLinks');
    if (!burger || !links) return;

    burger.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
    });

    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  })();

  /* ---------- 3. NAV SCROLL STATE + ACTIVE LINK ---------- */
  (function navScrollSpy() {
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('[data-nav]');
    const sections = Array.from(navLinks)
      .map(link => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    function onScroll() {
      nav.classList.toggle('scrolled', window.scrollY > 20);

      let currentId = sections[0] ? sections[0].id : '';
      const scrollPos = window.scrollY + 140;

      sections.forEach(section => {
        if (section.offsetTop <= scrollPos) currentId = section.id;
      });

      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  })();

  /* ---------- 4. BACK TO TOP ---------- */
  (function backToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 480);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  })();

  /* ---------- 5. TYPING ANIMATION (hero role) ---------- */
  (function typingAnimation() {
    const el = document.getElementById('typedText');
    if (!el) return;

    const phrases = [
      'Machine Learning Engineer',
      'AI Engineer',
      'Data Scientist',
      'Data Engineer'
    ];

    let phraseIndex = 0, charIndex = 0, deleting = false;

    function tick() {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 28 : 42);
    }
    tick();
  })();

  /* ---------- 6. SCROLL REVEAL (fade-in sections) ---------- */
  (function scrollReveal() {
    const targets = document.querySelectorAll(
      '.section__head, .stat-card, .domain-card, .skill-card, .project-card, ' +
      '.timeline__item, .cert-card, .lang-row, .contact__form, .contact-card, .comp-card'
    );
    targets.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    targets.forEach(el => observer.observe(el));
  })();

  /* ---------- 7. ANIMATED COUNTERS (About stats) ---------- */
  (function animatedCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10) || 0;
        const duration = 1100;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * target);
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(el => observer.observe(el));
  })();

  /* ---------- 8. LANGUAGE PROGRESS BARS ---------- */
  (function languageBars() {
    const bars = document.querySelectorAll('.lang-row__fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const level = el.getAttribute('data-level') || '0';
        requestAnimationFrame(() => { el.style.width = level + '%'; });
        observer.unobserve(el);
      });
    }, { threshold: 0.1 });

    bars.forEach(el => observer.observe(el));

    // Fallback: force animation after 2 seconds if observer doesn't trigger
    setTimeout(() => {
      bars.forEach(el => {
        const level = el.getAttribute('data-level') || '0';
        if (el.style.width === '0%' || el.style.width === '') {
          el.style.width = level + '%';
        }
      });
    }, 2000);
  })();

  /* ---------- 9. CONTACT FORM (FormSubmit) ---------- */
  (function contactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      // FormSubmit handles the submission, so we don't prevent default
      // Just show a loading message
      status.textContent = 'Sending your message...';
      status.style.color = 'var(--accent)';
    });
  })();

  /* ---------- 10. PROJECT FILTERS ---------- */
  (function projectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        // Filter projects
        projectCards.forEach(card => {
          const categories = card.getAttribute('data-category');

          if (filter === 'all' || categories.includes(filter)) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  })();

  /* ---------- 11. PROJECT MODALS ---------- */
  (function projectModals() {
    const modal = document.getElementById('projectModal');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const viewDetailsBtns = document.querySelectorAll('.view-details-btn');

    // Project data
    const projectsData = {
      'bluesky-analytics': {
        title: 'Bluesky Analytics',
        category: 'Big Data · Data Engineering · Data Analytics',
        description: 'Big Data pipeline collecting Bluesky posts in real time and processing them with Spark Structured Streaming: hashtags, word count, sentiment analysis.',
        flow: 'Bluesky → Python Producer → Apache Kafka → Apache Spark → Analytics',
        tags: ['Python', 'Kafka', 'Spark', 'Docker', 'Cassandra', 'Elasticsearch'],
        skills: 'Big Data · Streaming · NLP',
        github: null,
        demo: null
      },
      'phishing-detection': {
        title: 'Phishing Website Detection',
        category: 'Machine Learning',
        description: 'Supervised classification with Scikit-learn to distinguish legitimate websites from phishing sites based on their features.',
        flow: 'Dataset → Feature Engineering → Models → Evaluation',
        tags: ['Python', 'Scikit-learn', 'Random Forest', 'Decision Tree'],
        skills: 'Supervised ML · Classification',
        github: null,
        demo: null
      },
      'academic-prediction': {
        title: 'Academic Performance Prediction',
        category: 'Machine Learning',
        description: 'Prediction of academic results from multiple variables, comparing Linear Regression, Random Forest Regressor and Gradient Boosting Regressor.',
        flow: 'Student variables → Regression models → MSE / RMSE / R²',
        tags: ['Python', 'Regression', 'Scikit-learn'],
        skills: 'Regression · Model Evaluation',
        github: null,
        demo: null
      },
      'cifar-10': {
        title: 'CIFAR-10 Image Classification — CNN',
        category: 'Deep Learning · Computer Vision',
        description: 'Image classification project using a Convolutional Neural Network (CNN) trained on the CIFAR-10 dataset with TensorFlow and Keras.',
        flow: 'CIFAR-10 Dataset → Preprocessing → CNN → Training → Evaluation',
        tags: ['Python', 'TensorFlow', 'Keras', 'CNN'],
        skills: 'Deep Learning · Computer Vision',
        github: null,
        demo: null
      },
      'mlp': {
        title: 'MLP / Artificial Neural Networks',
        category: 'Machine Learning · Deep Learning',
        description: 'Study and implementation of fundamental neural network concepts: forward propagation, backpropagation, activation functions (Sigmoid, ReLU) and normalization.',
        flow: 'Input → Hidden Layers → Activation → Output → Backpropagation',
        tags: ['Python', 'MLP', 'Backpropagation', 'Sigmoid', 'ReLU'],
        skills: 'Machine Learning · Deep Learning',
        github: null,
        demo: null
      },
      'svm': {
        title: 'Support Vector Machine — SVM',
        category: 'Machine Learning',
        description: 'Academic project on the mathematical and algorithmic understanding of SVMs: quadratic optimization, Lagrangian, KKT conditions and kernel functions.',
        flow: 'Data → Kernel → Hyperplane → Margin → Classification',
        tags: ['Python', 'SVM', 'Classification', 'Kernel'],
        skills: 'Machine Learning · Classification',
        github: null,
        demo: null
      },
      'linear-regression': {
        title: 'Linear Regression & Least Squares',
        category: 'Machine Learning',
        description: 'Academic project on linear regression and parameter estimation using the least squares method with performance evaluation (MSE, RMSE, SSE, SST, R²).',
        flow: 'Data → Least Squares → Model → MSE/RMSE/R² → Evaluation',
        tags: ['Python', 'Linear Regression', 'Least Squares', 'MSE', 'R²'],
        skills: 'Machine Learning · Regression',
        github: null,
        demo: null
      },
      'twitter-streaming': {
        title: 'Twitter / X Streaming Analytics',
        category: 'Big Data · Data Engineering · Data Analytics',
        description: 'Real-time data processing and analytics project based on a Big Data architecture with Apache Kafka, Spark Structured Streaming and visualization.',
        flow: 'Source → Producer → Kafka → Spark Streaming → Cassandra/Elasticsearch → Kibana',
        tags: ['Python', 'Kafka', 'Spark', 'Docker', 'Cassandra', 'Elasticsearch', 'Kibana'],
        skills: 'Big Data · Streaming · Real-Time',
        github: null,
        demo: null
      },
      'power-bi': {
        title: 'Power BI Data Analytics',
        category: 'Data Analytics',
        description: 'Data Analytics project using Power BI to transform and visualize data through interactive dashboards and key performance indicators (KPIs).',
        flow: 'Data Sources → Power Query → Data Model → DAX → Dashboards',
        tags: ['Power BI', 'DAX', 'Data Visualization', 'Dashboards', 'KPI'],
        skills: 'Data Analytics · Business Intelligence',
        github: null,
        demo: null
      },
      'hand-gesture-recognition': {
        title: 'Hand Gesture Recognition & Tracking',
        category: 'Computer Vision · Artificial Intelligence',
        description: 'Real-time hand detection and tracking system via webcam, with landmark identification and live interaction.',
        flow: 'Webcam → MediaPipe Hands → Landmark detection → Motion tracking → Flask interface',
        features: [
          'Real-time hand detection',
          'Hand landmark identification',
          'Hand motion tracking',
          'Real-time interaction via a Flask web interface'
        ],
        tags: ['Python', 'OpenCV', 'MediaPipe Hands', 'Flask'],
        skills: 'Computer Vision · Real-Time Processing · HCI',
        github: null,
        demo: null
      },
      'handgesture3d-swiper': {
        title: 'HandGesture3DSwiper',
        category: 'Computer Vision · HCI · Web Development',
        description: 'Application allowing a 3D carousel to be controlled with hand gestures, contact-free, thanks to communication between the Python engine and the web interface.',
        flow: 'Webcam → MediaPipe Hands → Gesture recognition → Python/Flask API → 3D Carousel (JavaScript)',
        features: [
          'Hand gesture recognition',
          'Hand motion detection',
          'Communication between the Python engine and the web interface',
          'Contact-free navigation in a 3D carousel'
        ],
        tags: ['Python', 'OpenCV', 'MediaPipe Hands', 'Flask', 'JavaScript'],
        skills: 'Computer Vision · Human-Computer Interaction · Web Development',
        github: null,
        demo: null
      },
      'job-search-engine': {
        title: 'Intelligent Job Search Engine',
        category: 'AI · Data Engineering · NLP',
        description: 'Intelligent job search engine combining automated scraping, data cleaning, embedding generation and semantic search via vector similarity — search is by meaning, not just keywords.',
        flow: 'Selenium Scraper → Cleaning/Structuring → PostgreSQL + pgvector → Sentence Transformers → FastAPI → Semantic search',
        features: [
          'Automated job posting collection (Selenium)',
          'Data cleaning and structuring',
          'Embedding generation with Sentence Transformers',
          'Semantic search based on vector similarity (pgvector)',
          'Search API exposed with FastAPI'
        ],
        tags: ['Python', 'Selenium', 'Sentence Transformers', 'PostgreSQL', 'pgvector', 'FastAPI'],
        skills: 'NLP · Semantic Search · Data Engineering · Vector Databases',
        github: null,
        demo: null
      },
      'otto-recommender': {
        title: 'OTTO Recommender System',
        category: 'Deep Learning · Recommendation Systems',
        description: 'Product recommendation system based on user behavioral data, with purchase sequence analysis and sequential LSTM modeling.',
        flow: 'OTTO Dataset → Session preparation → LSTM model → Next-item prediction → Evaluation',
        features: [
          'Analysis of user behavior sequences',
          'User and product data preparation',
          'Sequential modeling with LSTM',
          'Study of a hybrid architecture to improve recommendations',
          'Model performance evaluation'
        ],
        tags: ['Python', 'LSTM', 'Deep Learning', 'Recommendation Systems'],
        skills: 'Deep Learning · Recommender Systems · Sequence Modeling',
        github: null,
        demo: null
      },
      'mm-ctr-competition': {
        title: 'WWW 2025 MM-CTR Competition',
        category: 'Multimodal AI · Deep Learning',
        description: 'Participation in a CTR (Click-Through Rate) prediction competition in a multimodal recommendation context: analysis of available modalities, hybrid architecture design and performance optimization.',
        flow: 'Multimodal dataset → Analysis/Feature prep → Hybrid architecture → CTR prediction → Evaluation',
        features: [
          'Multimodal dataset analysis',
          'Data preparation',
          'Exploration of available modalities',
          'Hybrid architecture design',
          'Experimentation and performance optimization',
          'Prediction evaluation'
        ],
        tags: ['Python', 'Kaggle', 'Deep Learning', 'Multimodal AI'],
        skills: 'Multimodal AI · CTR Prediction · Deep Learning',
        github: null,
        demo: null
      }
    };

    if (!modal || !viewDetailsBtns.length) return;

    // Open modal
    viewDetailsBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const projectId = btn.getAttribute('data-project');
        const project = projectsData[projectId];

        if (!project) return;

        // Populate modal
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalCategory').textContent = project.category;
        document.getElementById('modalDescription').textContent = project.description;
        document.getElementById('modalFlow').textContent = project.flow;
        document.getElementById('modalSkills').textContent = project.skills;

        // Populate features (optional)
        const featuresSection = document.getElementById('modalFeaturesSection');
        const featuresList = document.getElementById('modalFeatures');
        if (project.features && project.features.length) {
          featuresList.innerHTML = '';
          project.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            featuresList.appendChild(li);
          });
          featuresSection.hidden = false;
        } else {
          featuresSection.hidden = true;
        }

        // Populate tags
        const tagsContainer = document.getElementById('modalTags');
        tagsContainer.innerHTML = '';
        project.tags.forEach(tag => {
          const span = document.createElement('span');
          span.textContent = tag;
          tagsContainer.appendChild(span);
        });

        // Handle links
        const githubBtn = document.getElementById('modalGithub');
        const demoBtn = document.getElementById('modalDemo');

        if (project.github) {
          githubBtn.href = project.github;
          githubBtn.style.display = 'flex';
          githubBtn.removeAttribute('data-placeholder');
        } else {
          githubBtn.style.display = 'none';
        }

        if (project.demo) {
          demoBtn.href = project.demo;
          demoBtn.style.display = 'flex';
          demoBtn.removeAttribute('data-placeholder');
        } else {
          demoBtn.style.display = 'none';
        }

        document.getElementById('modalLinks').style.display =
          (project.github || project.demo) ? 'flex' : 'none';

        // Show modal
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    // Close modal
    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
      }
    });
  })();

});
