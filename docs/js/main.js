/* ===== MAIN.JS — Prisca M Portfolio ===== */

// ===== LOADER & PAGE TRANSITION =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 800);
  }
});

// ===== AOS INIT =====
if (typeof AOS !== 'undefined') {
  AOS.init({
    duration: 700,
    once: true,
    offset: 80,
    easing: 'ease-out-cubic'
  });
}

// ===== MULTI-PAGE ACTIVE NAVIGATION & TRANSITIONS =====
document.addEventListener('DOMContentLoaded', () => {
  // 1. Highlight active page in Navbar
  const path = window.location.pathname;
  const pageName = path.split('/').pop() || 'index.html';
  const navLinksList = document.querySelectorAll('.nav-link');
  
  navLinksList.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || (pageName === '' && href === 'index.html')) {
      link.classList.add('active-page');
    } else {
      link.classList.remove('active-page');
    }
  });

  // 2. Page transition trigger
  const transitionOverlay = document.createElement('div');
  transitionOverlay.id = 'page-transition';
  document.body.appendChild(transitionOverlay);

  document.querySelectorAll('a').forEach(anchor => {
    const href = anchor.getAttribute('href');
    // Check if the link is a local HTML page link (excluding anchors, mailto, tel, and external links)
    if (href && href.endsWith('.html') && !href.startsWith('http') && !anchor.getAttribute('target')) {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        transitionOverlay.classList.add('active');
        setTimeout(() => {
          window.location.href = href;
        }, 250);
      });
    }
  });
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const html = document.documentElement;

if (themeToggle && themeIcon) {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
  });
}

function updateThemeIcon(theme) {
  if (themeIcon) {
    themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  }
}

// ===== NAVBAR SCROLL & MOBILE TOGGLE =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    toggleBackTop();
  });
}

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
  });

  navLinkItems.forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

// ===== TYPED TEXT (Landing Page Only) =====
const phrases = [
  'CSE Student 👩‍💻',
  'Cybersecurity Enthusiast 🛡️',
  'Web Developer 🌐',
  'Problem Solver 🧩',
  'CTF Player 🚩',
  'NASA Hackathon Winner 🚀'
];

let phraseIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');

if (typedEl) {
  function typeLoop() {
    const phrase = phrases[phraseIdx];
    if (!deleting) {
      typedEl.textContent = phrase.substring(0, charIdx + 1);
      charIdx++;
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      typedEl.textContent = phrase.substring(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 60 : 90);
  }
  typeLoop();
}

// ===== SKILL BARS (About Page Only) =====
function animateSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  fills.forEach(fill => {
    const width = fill.getAttribute('data-width');
    const rect = fill.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      fill.style.width = width + '%';
    }
  });
}

if (document.querySelectorAll('.skill-fill').length > 0) {
  window.addEventListener('scroll', animateSkillBars);
  // Trigger once on load
  setTimeout(animateSkillBars, 500);
}

// ===== PROJECT FILTER (Projects Page Only) =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0 && projectCards.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach(card => {
        const cats = card.getAttribute('data-category') || '';
        if (filter === 'all' || cats.includes(filter)) {
          card.classList.remove('hidden');
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

// ===== BACK TO TOP =====
const backTop = document.getElementById('backTop');

function toggleBackTop() {
  if (backTop) {
    backTop.classList.toggle('visible', window.scrollY > 400);
  }
}

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CONTACT ITEMS — Click-to-Call & Click-to-Email Ripple =====
document.querySelectorAll('.contact-item').forEach(item => {
  item.addEventListener('click', function() {
    this.classList.add('contact-item-pulse');
    setTimeout(() => this.classList.remove('contact-item-pulse'), 600);
  });
});

// ===== RESUME DOWNLOAD =====
// Handled natively by HTML5 download attribute


// ===== SCROLL REVEAL COUNTER ANIMATION =====
function animateCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  statNums.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && !el.dataset.animated) {
      el.dataset.animated = 'true';
      const target = el.textContent.replace(/[^0-9]/g, '');
      const suffix = el.textContent.replace(/[0-9]/g, '');
      let current = 0;
      const step = Math.ceil(parseInt(target) / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= parseInt(target)) {
          current = parseInt(target);
          clearInterval(timer);
        }
        el.textContent = current + suffix;
      }, 25);
    }
  });
}

if (document.querySelectorAll('.stat-num').length > 0) {
  window.addEventListener('scroll', animateCounters);
  setTimeout(animateCounters, 600);
}

// ===== CARD TILT EFFECT =====
document.querySelectorAll('.glass-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-2px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== INTERACTIVE TERMINAL CLI PANEL =====
const terminalHtml = `
  <div class="terminal-toggle-btn" id="terminalToggle" title="Open Interactive CLI Terminal">
    <i class="fas fa-terminal"></i>
  </div>
  <div class="terminal-widget" id="terminalWidget">
    <div class="terminal-header-bar">
      <span class="terminal-title">PRISCA_SHELL v1.0.4</span>
      <div class="terminal-controls">
        <span class="terminal-control minimize" id="terminalMin"></span>
        <span class="terminal-control close" id="terminalClose"></span>
      </div>
    </div>
    <div class="terminal-body" id="terminalBody">
      <div class="terminal-output" id="terminalOutput">
        <div class="terminal-line">Welcome to Prisca's Portfolio Interactive Shell.</div>
        <div class="terminal-line">Type <span style="color:#06b6d4">help</span> to view available security & navigation commands.</div>
      </div>
      <div class="terminal-input-line">
        <span class="terminal-prompt">guest@prisca:~$</span>
        <input type="text" class="terminal-input" id="terminalInput" autofocus autocomplete="off" spellcheck="false" />
      </div>
    </div>
  </div>
`;

// Insert the terminal HTML into the body
document.body.insertAdjacentHTML('beforeend', terminalHtml);

const tToggle = document.getElementById('terminalToggle');
const tWidget = document.getElementById('terminalWidget');
const tClose = document.getElementById('terminalClose');
const tMin = document.getElementById('terminalMin');
const tInput = document.getElementById('terminalInput');
const tOutput = document.getElementById('terminalOutput');
const tBody = document.getElementById('terminalBody');

if (tToggle && tWidget) {
  tToggle.addEventListener('click', () => {
    tWidget.classList.toggle('active');
    if (tWidget.classList.contains('active')) {
      tInput.focus();
    }
  });
}

if (tClose) {
  tClose.addEventListener('click', () => {
    tWidget.classList.remove('active');
  });
}
if (tMin) {
  tMin.addEventListener('click', () => {
    tWidget.classList.remove('active');
  });
}

// Commands logic
const commands = {
  help: 'Available commands:<br>- <span style="color:#06b6d4">about</span>: Tell me about Prisca<br>- <span style="color:#06b6d4">skills</span>: List technical skill sets<br>- <span style="color:#06b6d4">projects</span>: View her projects page<br>- <span style="color:#06b6d4">experience</span>: View intern work experience<br>- <span style="color:#06b6d4">achievements</span>: View awards & certifications<br>- <span style="color:#06b6d4">contact</span>: Quick email/phone links<br>- <span style="color:#06b6d4">hack</span>: Execute cybersecurity test audit<br>- <span style="color:#06b6d4">clear</span>: Reset terminal log',
  about: 'Prisca M is a 3rd Year B.E. CSE Student at National Engineering College. Passionate about Cybersecurity & Web Dev. Currently interning as a Web Dev Intern at Doozy Info Software Solutions.',
  skills: 'Skills:<br>• Python, C, C++, Java<br>• HTML5, CSS3, JavaScript, Spring Boot<br>• H2 Database, REST APIs, Linux, Git<br>• Cybersecurity: Network Security, CTF player',
  projects: 'Navigating to projects.html... Please stand by.',
  experience: 'Navigating to experience.html... Please stand by.',
  achievements: 'Navigating to achievements.html... Please stand by.',
  contact: 'Contact Info:<br>• Email: priska000001@gmail.com<br>• Phone: +91 6385624947<br>• GitHub: @Priss16',
  clear: ''
};

if (tInput && tOutput) {
  tInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmdText = tInput.value.trim().toLowerCase();
      tInput.value = '';
      
      // Print the command line
      const userLine = document.createElement('div');
      userLine.className = 'terminal-line';
      userLine.innerHTML = `<span class="terminal-prompt">guest@prisca:~$</span> ${cmdText}`;
      tOutput.appendChild(userLine);
      
      if (cmdText === 'clear') {
        tOutput.innerHTML = '';
      } else if (cmdText === 'hack') {
        runMockAudit();
      } else if (commands[cmdText] !== undefined) {
        const responseLine = document.createElement('div');
        responseLine.className = 'terminal-line';
        responseLine.innerHTML = commands[cmdText];
        tOutput.appendChild(responseLine);
        
        // Navigation shortcuts
        if (cmdText === 'projects' || cmdText === 'experience' || cmdText === 'achievements') {
          setTimeout(() => {
            const transitionOverlay = document.getElementById('page-transition');
            if (transitionOverlay) transitionOverlay.classList.add('active');
            setTimeout(() => {
              window.location.href = `${cmdText}.html`;
            }, 300);
          }, 1000);
        }
      } else if (cmdText !== '') {
        const responseLine = document.createElement('div');
        responseLine.className = 'terminal-line';
        responseLine.style.color = '#ff5f57';
        responseLine.innerHTML = `Command not found: "${cmdText}". Type 'help' for instructions.`;
        tOutput.appendChild(responseLine);
      }
      
      // Auto scroll
      tBody.scrollTop = tBody.scrollHeight;
    }
  });
}

function runMockAudit() {
  const steps = [
    'Initializing vulnerability scanner...',
    'Scanning local host configurations... [OK]',
    'Auditing firewall rules... Warning: Port 80 Open',
    'Checking database encryption configurations...',
    'STATUS: Hashing validation secure (AES-256 enabled)',
    'AUDIT COMPLETE: Prisca\'s Portfolio is fully patched and secured!'
  ];
  
  let i = 0;
  tInput.disabled = true;
  
  function nextStep() {
    if (i < steps.length) {
      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.style.color = i === 2 ? '#febc2e' : (i === 5 ? '#00ea64' : '#10b981');
      line.innerHTML = `[+] ${steps[i]}`;
      tOutput.appendChild(line);
      tBody.scrollTop = tBody.scrollHeight;
      i++;
      setTimeout(nextStep, 600);
    } else {
      tInput.disabled = false;
      tInput.focus();
    }
  }
  nextStep();
}

// Fade in up stylesheet support
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ===== SCROLL PROGRESS BAR (all pages) =====
(function() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const pct = (doc.scrollTop / (doc.scrollHeight - doc.clientHeight)) * 100;
    bar.style.width = pct + '%';
  });
})();
