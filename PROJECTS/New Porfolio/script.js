/* ============================================
   KARTHIKEYAN M — PORTFOLIO SCRIPTS
   ============================================ */

// ── EmailJS Configuration ──────────────────
// HOW TO SET UP (takes ~5 minutes, free):
//
// STEP 1 — Create account:
//   Go to https://emailjs.com → click "Sign Up Free"
//   Use your email: karthidhanam341@gmail.com
//
// STEP 2 — Add Email Service:
//   Dashboard → "Email Services" → "Add New Service"
//   Choose "Gmail" → click "Connect Account"
//   Sign in with karthidhanam341@gmail.com → Authorize
//   Give it a name (e.g. "portfolio_gmail") → "Create Service"
//   Copy the SERVICE ID (looks like: service_xxxxxxx)
//   Paste it below as EMAILJS_SERVICE_ID
//
// STEP 3 — Create Email Template:
//   Dashboard → "Email Templates" → "Create New Template"
//   Set these fields:
//     To Email:  karthidhanam341@gmail.com
//     Subject:   New message from {{from_name}}
//     Content:   Name: {{from_name}}
//                Email: {{from_email}}
//                Message: {{message}}
//   Click "Save" → Copy the TEMPLATE ID (template_xxxxxxx)
//   Paste it below as EMAILJS_TEMPLATE_ID
//
// STEP 4 — Get Public Key:
//   Dashboard → top-right avatar → "Account" tab
//   Copy the "Public Key" (looks like: AbCdEfGh12345678)
//   Paste it below as EMAILJS_PUBLIC_KEY
//
// STEP 5 — Replace the placeholder values below and save.
// ───────────────────────────────────────────
const EMAILJS_SERVICE_ID  = 'service_ixopett';
const EMAILJS_TEMPLATE_ID = 'template_t4ydvsm';
const EMAILJS_PUBLIC_KEY  = 'budyrqhwstW-vmmdy';

const EMAILJS_CONFIGURED = (
  EMAILJS_SERVICE_ID  !== 'YOUR_SERVICE_ID' &&
  EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
  EMAILJS_PUBLIC_KEY  !== 'YOUR_PUBLIC_KEY'
);

// ── Scroll Progress Bar ────────────────────
const progressBar = document.createElement('div');
progressBar.id = 'scroll-progress';
document.body.prepend(progressBar);

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (window.scrollY / max * 100).toFixed(2) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });

// ── Nav — shrink on scroll ─────────────────
const navEl = document.querySelector('nav');
window.addEventListener('scroll', () => {
  navEl.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Hamburger menu ─────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Modal ──────────────────────────────────
const overlay     = document.getElementById('contactOverlay');
const chatBtn     = document.getElementById('chatBtn');
const navChatBtn  = document.getElementById('navChatBtn');
const modalClose  = document.getElementById('modalClose');
const contactForm = document.getElementById('contactForm');
const formStatus  = document.getElementById('formStatus');
const sendBtn     = document.getElementById('sendBtn');

function openModal() {
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('f-name').focus();
}

function closeModal() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => {
    contactForm.reset();
    formStatus.textContent = '';
    formStatus.className = 'form-status';
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send Message →';
  }, 300);
}

chatBtn.addEventListener('click', openModal);
if (navChatBtn) navChatBtn.addEventListener('click', openModal);
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ── Contact form submit ────────────────────
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const message = document.getElementById('f-message').value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = '⚠ Please fill in all fields.';
    formStatus.className   = 'form-status error';
    return;
  }

  // If EmailJS is not configured yet, open mailto: as a reliable fallback
  if (!EMAILJS_CONFIGURED) {
    const subject = encodeURIComponent('Message from ' + name + ' via Portfolio');
    const body    = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\nMessage:\n' + message);
    window.open('mailto:karthidhanam341@gmail.com?subject=' + subject + '&body=' + body);
    formStatus.textContent = '✓ Your email client opened with the message pre-filled!';
    formStatus.className   = 'form-status success';
    setTimeout(() => {
      formStatus.textContent = '';
      formStatus.className   = 'form-status';
    }, 5000);
    return;
  }

  sendBtn.disabled    = true;
  sendBtn.textContent = 'Sending…';
  formStatus.textContent = '';
  formStatus.className   = 'form-status';

  emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    { from_name: name, from_email: email, message: message },
    EMAILJS_PUBLIC_KEY
  )
  .then(() => {
    formStatus.textContent = '✓ Message sent! I\'ll reply soon.';
    formStatus.className   = 'form-status success';
    contactForm.reset();
    sendBtn.textContent = 'Sent ✓';
    setTimeout(() => {
      sendBtn.disabled    = false;
      sendBtn.textContent = 'Send Message →';
      formStatus.textContent = '';
      formStatus.className   = 'form-status';
    }, 4000);
  })
  .catch(err => {
    console.error('EmailJS error:', err);
    formStatus.textContent = '✗ Send failed. Email me: karthidhanam341@gmail.com';
    formStatus.className   = 'form-status error';
    sendBtn.disabled    = false;
    sendBtn.textContent = 'Send Message →';
  });
});

// ── Scroll-reveal (fade-in) ────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => revealObs.observe(el));

// ── Typewriter effect ──────────────────────
const nameEl   = document.getElementById('hname');
const nameText = 'Karthikeyan M';
nameEl.textContent = '';
nameEl.classList.add('tw-cursor');

let charIdx = 0;
function typeChar() {
  if (charIdx < nameText.length) {
    nameEl.textContent += nameText[charIdx++];
    setTimeout(typeChar, 78);
  } else {
    setTimeout(() => nameEl.classList.remove('tw-cursor'), 600);
  }
}
setTimeout(typeChar, 450);

// ── Stat counter animation ─────────────────
function animateCounter(el, target, suffix) {
  let current = 0;
  const steps = Math.min(target * 4, 60);
  const delay = Math.max(Math.floor(1600 / steps), 20);
  const inc   = Math.max(Math.ceil(target / steps), 1);

  const timer = setInterval(() => {
    current = Math.min(current + inc, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, delay);
}

const statsObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-n').forEach(el => {
        const raw    = el.textContent;
        const num    = parseInt(raw.replace(/\D/g, ''), 10);
        const suffix = raw.replace(/[0-9]/g, '');
        if (!isNaN(num)) animateCounter(el, num, suffix);
      });
      statsObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.stats').forEach(el => statsObs.observe(el));

// ── Hero Floating Particles ────────────────
(function spawnParticles() {
  const hero = document.getElementById('hero');
  for (let i = 0; i < 22; i++) {
    const dot = document.createElement('div');
    const size  = (Math.random() * 3.5 + 1.5).toFixed(1);
    const x     = (Math.random() * 95).toFixed(1);
    const y     = (Math.random() * 90).toFixed(1);
    const dur   = (Math.random() * 9 + 7).toFixed(1);
    const delay = (Math.random() * 6).toFixed(1);
    const tx    = ((Math.random() * 60) - 30).toFixed(0);
    const ty    = (-(Math.random() * 70 + 20)).toFixed(0);
    const color = Math.random() > 0.5
      ? 'rgba(139,92,246,0.5)'
      : 'rgba(34,211,238,0.5)';
    dot.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      left:${x}%; top:${y}%;
      border-radius:50%;
      background:${color};
      pointer-events:none;
      z-index:0;
      --tx:${tx}px; --ty:${ty}px;
      animation: particle-float ${dur}s ${delay}s ease-in-out infinite alternate;
    `;
    hero.appendChild(dot);
  }
})();

// ── 3D Card Tilt ──────────────────────────
document.querySelectorAll('.proj-card, .ach-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width  - 0.5) * 12;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -12;
    card.style.transform = `translateY(-6px) perspective(700px) rotateX(${y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
