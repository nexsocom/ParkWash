/* ---------------------------
   Smooth Scrolling + Highlight
---------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

    // Premium highlight animation
    target.classList.add('section-focus');
    setTimeout(() => target.classList.remove('section-focus'), 600);
  });
});

/* ---------------------------
   CTA Button Hover Animation
---------------------------- */
const ctaBtn = document.querySelector('.cta');
if (ctaBtn) {
  ctaBtn.addEventListener('mouseenter', () => {
    ctaBtn.style.transform = 'scale(1.07)';
    ctaBtn.style.transition = 'transform 0.25s ease';
  });

  ctaBtn.addEventListener('mouseleave', () => {
    ctaBtn.style.transform = 'scale(1)';
  });
}

/* ---------------------------
   Scroll Reveal Animations
---------------------------- */
const revealOptions = {
  threshold: 0.15
};

const revealElements = document.querySelectorAll('.section');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
    }
  });
}, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));

/* ---------------------------
   Premium Nav Hover Animation
---------------------------- */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.style.position = "relative";

  // Create animated underline
  let underline = document.createElement("span");
  underline.style.position = "absolute";
  underline.style.bottom = "-4px";
  underline.style.left = "0";
  underline.style.height = "2px";
  underline.style.width = "0%";
  underline.style.background = "#ffffff";
  underline.style.transition = "width 0.3s ease";
  link.appendChild(underline);

  link.addEventListener('mouseenter', () => {
    underline.style.width = "100%";
  });

  link.addEventListener('mouseleave', () => {
    underline.style.width = "0%";
  });
});

/* ---------------------------
   Wheel gets clean while scrolling
---------------------------- */
const wheel = document.querySelector('.wheel');
if (wheel) {
  const cleanWheel = () => {
    const h = window.innerHeight;
    const box = wheel.parentElement.getBoundingClientRect();
    const sticky = getComputedStyle(wheel).position === 'sticky';
    const p = sticky
      ? (h * 0.5 - box.top) / (box.height * 0.85)
      : (h * 0.7 - wheel.getBoundingClientRect().top) / (h * 0.55);
    wheel.style.setProperty('--clean', Math.max(0, Math.min(1, p)) * 100 + '%');
    wheel.classList.toggle('still', p <= 0 || p >= 1);
  };
  window.addEventListener('scroll', cleanWheel, { passive: true });
  window.addEventListener('resize', cleanWheel);
  cleanWheel();
}
