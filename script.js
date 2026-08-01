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
      "Master's Student in Advanced Machine Learning & Multimedia Intelligence",
      'Future Machine Learning Engineer',
      'Future Data Scientist',
      'Future AI Engineer'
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
      '.timeline__item, .cert-card, .lang-row, .contact__form, .contact-card'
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
      status.textContent = 'Envoi du message en cours...';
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
        description: 'Pipeline Big Data collectant des publications Bluesky en temps réel et les traitant avec Spark Structured Streaming : hashtags, word count, analyse de sentiment.',
        flow: 'Bluesky → Python Producer → Apache Kafka → Apache Spark → Analytics',
        tags: ['Python', 'Kafka', 'Spark', 'Docker', 'Cassandra', 'Elasticsearch'],
        skills: 'Big Data · Streaming · NLP',
        github: '#',
        demo: '#'
      },
      'phishing-detection': {
        title: 'Détection de sites Phishing',
        category: 'Machine Learning',
        description: 'Classification supervisée avec Scikit-learn pour distinguer sites légitimes et sites de phishing à partir de leurs caractéristiques.',
        flow: 'Dataset → Feature Engineering → Modèles → Évaluation',
        tags: ['Python', 'Scikit-learn', 'Random Forest', 'Decision Tree'],
        skills: 'ML supervisé · Classification',
        github: '#',
        demo: null
      },
      'fire-detection': {
        title: 'Détection d\'incendie — TinyML',
        category: 'IoT & TinyML · Computer Vision',
        description: 'Système embarqué combinant Computer Vision (ESP32-CAM + Edge Impulse) et capteurs de température/gaz pour détecter automatiquement un risque d\'incendie.',
        flow: 'ESP32-CAM + DHT22/MQ2 → Modèle Edge Impulse → Alerte',
        tags: ['ESP32-CAM', 'Edge Impulse', 'TinyML', 'IoT'],
        skills: 'Edge AI · Computer Vision · IoT',
        github: '#',
        demo: null
      },
      'academic-prediction': {
        title: 'Prédiction des résultats académiques',
        category: 'Machine Learning',
        description: 'Prédiction des résultats académiques à partir de plusieurs variables, en comparant Linear Regression, Random Forest Regressor et Gradient Boosting Regressor.',
        flow: 'Variables étudiantes → Modèles de régression → MSE / RMSE / R²',
        tags: ['Python', 'Regression', 'Scikit-learn'],
        skills: 'Régression · Model Evaluation',
        github: '#',
        demo: null
      },
      'imkli': {
        title: 'IMKLI — Plateforme de commande de repas',
        category: 'Web Development',
        description: 'Plateforme web de commande de repas avec disponibilité selon les jours, interface d\'administration et confirmation de commande via WhatsApp.',
        flow: 'Interface client → Supabase → Interface admin → WhatsApp',
        tags: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
        skills: 'Web Development · UX/UI',
        github: null,
        demo: '#'
      },
      'cifar-10': {
        title: 'CIFAR-10 Image Classification — CNN',
        category: 'Deep Learning · Computer Vision',
        description: 'Projet de classification d\'images utilisant un réseau de neurones convolutif (CNN) entraîné sur le dataset CIFAR-10 avec TensorFlow et Keras.',
        flow: 'CIFAR-10 Dataset → Preprocessing → CNN → Training → Evaluation',
        tags: ['Python', 'TensorFlow', 'Keras', 'CNN'],
        skills: 'Deep Learning · Computer Vision',
        github: '#',
        demo: null
      },
      'mlp': {
        title: 'MLP / Artificial Neural Networks',
        category: 'Machine Learning · Deep Learning',
        description: 'Étude et implémentation des concepts fondamentaux des réseaux de neurones : propagation avant, rétropropagation, fonctions d\'activation (Sigmoid, ReLU) et normalisation.',
        flow: 'Input → Hidden Layers → Activation → Output → Backpropagation',
        tags: ['Python', 'MLP', 'Backpropagation', 'Sigmoid', 'ReLU'],
        skills: 'Machine Learning · Deep Learning',
        github: '#',
        demo: null
      },
      'svm': {
        title: 'Support Vector Machine — SVM',
        category: 'Machine Learning',
        description: 'Projet académique sur la compréhension mathématique et algorithmique des SVM : optimisation quadratique, Lagrangien, conditions KKT et fonctions noyau.',
        flow: 'Data → Kernel → Hyperplane → Margin → Classification',
        tags: ['Python', 'SVM', 'Classification', 'Kernel'],
        skills: 'Machine Learning · Classification',
        github: '#',
        demo: null
      },
      'linear-regression': {
        title: 'Linear Regression & Least Squares',
        category: 'Machine Learning · Data Science',
        description: 'Projet académique sur la régression linéaire et l\'estimation des paramètres par la méthode des moindres carrés avec évaluation des performances (MSE, RMSE, SSE, SST, R²).',
        flow: 'Data → Least Squares → Model → MSE/RMSE/R² → Evaluation',
        tags: ['Python', 'Linear Regression', 'Least Squares', 'MSE', 'R²'],
        skills: 'Machine Learning · Regression',
        github: '#',
        demo: null
      },
      'twitter-streaming': {
        title: 'Twitter / X Streaming Analytics',
        category: 'Big Data · Data Engineering · Data Analytics',
        description: 'Projet de traitement et d\'analyse de données en streaming temps réel basé sur une architecture Big Data avec Apache Kafka, Spark Structured Streaming et visualisation.',
        flow: 'Source → Producer → Kafka → Spark Streaming → Cassandra/Elasticsearch → Kibana',
        tags: ['Python', 'Kafka', 'Spark', 'Docker', 'Cassandra', 'Elasticsearch', 'Kibana'],
        skills: 'Big Data · Streaming · Real-Time',
        github: '#',
        demo: null
      },
      'power-bi': {
        title: 'Power BI Data Analytics',
        category: 'Data Analytics',
        description: 'Projet de Data Analytics utilisant Power BI pour transformer et visualiser des données à travers des dashboards interactifs et des indicateurs de performance (KPI).',
        flow: 'Data Sources → Power Query → Data Model → DAX → Dashboards',
        tags: ['Power BI', 'DAX', 'Data Visualization', 'Dashboards', 'KPI'],
        skills: 'Data Analytics · Business Intelligence',
        github: null,
        demo: '#'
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
