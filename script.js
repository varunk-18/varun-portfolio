/* ==========================================================================
   VARUN KHANDELWAL — PORTFOLIO SCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- LOADER ---------------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 900);
  });
  // Fallback in case load event already fired
  setTimeout(() => loader && loader.classList.add('hidden'), 2500);

  /* ---------------- AOS INIT ---------------- */
  if (window.AOS) {
    AOS.init({ duration: 800, easing: 'ease-out-cubic', once: true, offset: 60 });
  }

  /* ---------------- FOOTER YEAR ---------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------- NAVBAR SCROLL STATE ---------------- */
  const nav = document.getElementById('mainNav');
  const onScroll = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    // scroll progress bar
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    document.getElementById('scrollProgress').style.width = progress + '%';

    // back to top visibility
    const backBtn = document.getElementById('backToTop');
    if (scrollTop > 500) backBtn.classList.add('visible');
    else backBtn.classList.remove('visible');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  /* ---------------- MOBILE MENU TOGGLE ---------------- */
  const menuToggle = document.getElementById('menuToggle');
  const navContent = document.getElementById('navContent');
  if (menuToggle && navContent) {
    menuToggle.addEventListener('click', () => {
      navContent.classList.toggle('show');
    });
    navContent.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navContent.classList.remove('show'));
    });
  }

  /* ---------------- ACTIVE NAV LINK ON SCROLL ---------------- */
  const sections = document.querySelectorAll('main section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  const setActiveLink = () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  };
  window.addEventListener('scroll', setActiveLink);
  setActiveLink();

  /* ---------------- BACK TO TOP ---------------- */
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---------------- CURSOR GLOW ---------------- */
  const cursorGlow = document.getElementById('cursorGlow');
  if (cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
  }

  /* ---------------- TYPED.JS ---------------- */
  if (window.Typed) {
    new Typed('#typedText', {
      strings: [
        'pixel-perfect interfaces.',
        'responsive POS systems.',
        'scalable admin dashboards.',
        'high-converting Shopify stores.',
        'delightful user experiences.'
      ],
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1600,
      loop: true,
      showCursor: false
    });
  }

  /* ---------------- HERO PARTICLE CANVAS ---------------- */
  const canvas = document.getElementById('particleCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const COUNT = window.innerWidth < 768 ? 35 : 70;
    for (let i = 0; i < COUNT; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        hue: Math.random() > 0.5 ? '139,92,246' : '56,189,248'
      });
    }

    function animateParticles() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.5)`;
        ctx.fill();
      });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* ---------------- COUNTER ANIMATION (Intersection Observer) ---------------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        let current = 0;
        const duration = 1500;
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = target / steps;
        const tick = () => {
          current += increment;
          if (current >= target) {
            el.textContent = target;
          } else {
            el.textContent = Math.floor(current);
            requestAnimationFrame(() => setTimeout(tick, stepTime));
          }
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  /* ==========================================================================
     DATA — sourced directly from resume
     ========================================================================== */

  const frontendSkills = [
    { name: 'HTML5', level: 95 },
    { name: 'CSS3', level: 93 },
    { name: 'Bootstrap 5', level: 92 },
    { name: 'JavaScript', level: 85 },
    { name: 'React.js (Fundamentals)', level: 70 },
    { name: 'jQuery', level: 88 },
    { name: 'Responsive / Mobile-First Design', level: 95 },
    { name: 'Tailwind', level: 75 },
    { name: 'SASS', level: 60 }
  ];

  const tools = [
    { name: 'VS Code', icon: 'fa-solid fa-code' },
    { name: 'Figma', icon: 'fa-brands fa-figma' },
    { name: 'Canva', icon: 'fa-solid fa-palette' },
    { name: 'Jira', icon: 'fa-brands fa-jira' },
    { name: 'GitHub', icon: 'fa-brands fa-github' },
    { name: 'Bitbucket', icon: 'fa-brands fa-bitbucket' },
    { name: 'WordPress', icon: 'fa-brands fa-wordpress' },
    { name: 'Shopify', icon: 'fa-brands fa-shopify' },
    { name: 'Wix', icon: 'fa-solid fa-globe' }
  ];

  const experience = [
    {
      role: 'Web Designer / UI Developer',
      company: 'Alcyone Technologies Pvt. Ltd.',
      duration: 'Oct 2024 — Apr 2026',
      points: [
        'Developed responsive POS and kiosk interfaces using HTML5, CSS3, Bootstrap and JavaScript.',
        'Implemented a mobile-first approach ensuring cross-browser compatibility and seamless performance.',
        'Built scalable admin dashboards with reusable UI components and customized Bootstrap themes (light/dark modes) using CSS variables.',
        'Built reusable React components that cut development time for new pages by 25%.',
        'Integrated GSAP animations and smooth page transitions to boost user engagement.',
        'Managed version control via GitHub & Bitbucket and collaborated in an Agile workflow using Jira.'
      ]
    },
    {
      role: 'Web Designer / Front-end Developer',
      company: 'Pixler IT Solution Pvt. Ltd.',
      duration: 'May 2023 — Oct 2024',
      points: [
        'Developed responsive web pages using HTML5, CSS3 and Bootstrap with adaptive Flexbox/Grid layouts.',
        'Managed and customized CMS-based websites using WordPress and Elementor.',
        'Converted Figma designs into pixel-perfect, responsive front-end interfaces.',
        'Implemented UI/UX improvements for a live Shopify store, and designed a WordPress site UI from scratch.'
      ]
    },
    {
      role: 'Internship Trainee',
      company: 'Pixler IT Solution Pvt. Ltd.',
      duration: 'Apr 2023 — May 2023',
      points: [
        'Gained hands-on experience in front-end development with HTML5, CSS3, Bootstrap and JavaScript.',
        'Created responsive layouts and reusable UI components alongside senior developers.'
      ]
    }
  ];

  const projects = [
    {
      title: 'Kings Road Home Decor',
      platform: 'Shopify',
      url: 'kingsroadhomedecor.com',
      link: 'https://www.kingsroadhomedecor.com/',
      desc: 'Responsive Shopify eCommerce storefront with interactive UI elements and animation-driven UX.',
      tags: ['Shopify', 'HTML5', 'CSS3', 'Bootstrap', 'jQuery'],
      icon: 'fa-solid fa-couch'
    },
    {
      title: 'Garms Market',
      platform: 'Shopify',
      url: 'garmsmarket.com',
      link: 'https://garmsmarket.com/',
      desc: 'Shopify-based eCommerce build with a modern, mobile-responsive UI and cross-browser polish.',
      tags: ['Shopify', 'Responsive UI', 'Animations'],
      icon: 'fa-solid fa-shirt'
    },
    {
      title: 'Adyquent',
      platform: 'WordPress',
      url: 'adyquent.com',
      link: 'https://adyquent.com/',
      desc: 'Fully responsive website built from scratch with custom animations and pixel-perfect UI conversion.',
      tags: ['WordPress', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      icon: 'fa-solid fa-wordpress'
    },
    {
      title: 'Alfa Fitness',
      platform: 'HTML / Bootstrap',
      url: 'alfafitness.myclubapp.be',
      link: 'http://alfafitness.myclubapp.be/',
      desc: 'A fitness & wellness site with adaptive layouts, AOS scroll animation and Owl Carousel sliders.',
      tags: ['HTML5', 'CSS3', 'Bootstrap', 'AOS', 'Owl Carousel'],
      icon: 'fa-solid fa-dumbbell'
    },
    {
      title: 'Narrow Path Cycles',
      platform: 'Shopify',
      url: 'narrowpathcycles.com',
      link: 'https://narrowpathcycles.com/',
      desc: 'A Shopify storefront delivered with engaging interface interactions and seamless visual transitions.',
      tags: ['Shopify', 'UI Interaction'],
      icon: 'fa-solid fa-bicycle'
    },
    {
      title: 'Math4Sale',
      platform: 'Shopify',
      url: 'math4sale.com',
      link: 'https://math4sale.com/',
      desc: 'Shopify eCommerce build with adaptive layouts and integrated interactive carousels.',
      tags: ['Shopify', 'Carousels', 'Responsive'],
      icon: 'fa-solid fa-cart-shopping'
    },
    {
      title: 'MW Energy',
      platform: 'Wix',
      url: 'mwenergy.us',
      link: 'https://www.mwenergy.us/',
      desc: 'A responsive, user-friendly website built on Wix for an energy sector client.',
      tags: ['Wix', 'Responsive UI'],
      icon: 'fa-solid fa-bolt'
    },
    {
      title: 'Wheel361 & Admin Portal',
      platform: 'React.js / SaaS Platform',
      url: 'wheel361.com',
      link: '#',
      desc: 'A SaaS platform for car wash & retail station management — POS, payments, back-office and an admin panel, all converted pixel-perfect from Figma.',
      tags: ['HTML5', 'CSS', 'Bootstrap', 'AOS', 'jQuery', 'Owl Carousel'],
      icon: 'fa-solid fa-gauge-high'
    },
    {
      title: 'Alcyone Company Website',
      platform: 'React.js + TypeScript',
      url: 'alcyone.co',
      link: '#',
      desc: "The company's official site — component-based React architecture with AOS and GSAP animation layers.",
      tags: ['React.js', 'TypeScript', 'AOS', 'GSAP'],
      icon: 'fa-brands fa-react'
    },
  ];

  /* ==========================================================================
     RENDER — Skills
     ========================================================================== */
  const frontendContainer = document.getElementById('frontendSkills');
  if (frontendContainer) {
    frontendSkills.forEach(skill => {
      const item = document.createElement('div');
      item.className = 'skill-bar-item';
      item.innerHTML = `
        <div class="skill-bar-top">
          <span>${skill.name}</span>
          <span class="skill-percent">${skill.level}%</span>
        </div>
        <div class="skill-bar-track">
          <div class="skill-bar-fill" data-level="${skill.level}"></div>
        </div>`;
      frontendContainer.appendChild(item);
    });
  }

  const toolGrid = document.getElementById('toolGrid');
  if (toolGrid) {
    tools.forEach(tool => {
      const card = document.createElement('div');
      card.className = 'tool-card';
      card.innerHTML = `<i class="${tool.icon}"></i><span>${tool.name}</span>`;
      toolGrid.appendChild(card);
    });
  }

  // Animate skill bars when visible
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-bar-fill').forEach(fill => {
          fill.style.width = fill.getAttribute('data-level') + '%';
        });
        skillObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });
  const skillsSection = document.getElementById('skills');
  if (skillsSection) skillObserver.observe(skillsSection);

  /* ==========================================================================
     RENDER — Timeline
     ========================================================================== */
  const timelineContainer = document.getElementById('timelineContainer');
  if (timelineContainer) {
    experience.forEach((job, i) => {
      const item = document.createElement('div');
      item.className = 'timeline-item';
      item.setAttribute('data-aos', 'fade-up');
      item.setAttribute('data-aos-delay', i * 100);
      item.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <h4 class="timeline-role">${job.role}</h4>
          <p class="timeline-company">${job.company}</p>
          <span class="timeline-duration">${job.duration}</span>
          <ul class="timeline-list">
            ${job.points.map(p => `<li>${p}</li>`).join('')}
          </ul>
        </div>`;
      timelineContainer.appendChild(item);
    });
  }

  /* ==========================================================================
     RENDER — Projects (browser-chrome signature cards)
     ========================================================================== */
  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    projects.forEach((proj, i) => {
      const col = document.createElement('div');
      col.className = 'col-lg-4 col-md-6';
      col.setAttribute('data-aos', 'fade-up');
      col.setAttribute('data-aos-delay', (i % 3) * 100);
      col.innerHTML = `
        <div class="project-card">
          <div class="browser-chrome">
            <div class="chrome-dots"><span></span><span></span><span></span></div>
            <div class="chrome-url">${proj.url}</div>
          </div>
          <div class="project-media">
            <div class="placeholder-art"><i class="${proj.icon}"></i></div>
          </div>
          <div class="project-body">
            <p class="project-platform">${proj.platform}</p>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-desc">${proj.desc}</p>
            <div class="project-tags">${proj.tags.map(t => `<span>${t}</span>`).join('')}</div>
            <div class="project-links">
              <a href="${proj.link}" target="_blank" rel="noopener"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
              <a href="https://github.com/repos" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>
            </div>
          </div>
        </div>`;
      projectsGrid.appendChild(col);
    });
  }

  /* ---------------- CONTACT FORM (demo submit) ---------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formStatus.textContent = "Thanks! This is a demo form — please email varunk0618@gmail.com directly.";
      contactForm.reset();
    });
  }

  /* ---------------- GSAP SCROLL REVEALS ---------------- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-title').forEach(title => {
      gsap.from(title, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: { trigger: title, start: 'top 85%' }
      });
    });
  }

});

// -------Email-js-start--------
emailjs.init("abcdEFGH12345");

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    )
    .then(() => {

        status.innerHTML = "✅ Message Sent Successfully!";
        status.style.color = "lime";

        form.reset();

    }, (error) => {

        status.innerHTML = "❌ Failed to send message.";
        status.style.color = "red";

        console.log(error);

    });

});
// -------Email-js-end--------