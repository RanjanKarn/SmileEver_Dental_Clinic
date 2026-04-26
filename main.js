document.addEventListener("DOMContentLoaded", () => {
  setupSmoothScroll();
  setupNavbarBehavior();
  setupMobileMenu();
  setupStatsCounter();
  setupFaqAccordion();
  setupTestimonials();
  setupAppointmentForm();
});

function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const section = document.querySelector(targetId);
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupNavbarBehavior() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;
  const toggleScrolled = () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", toggleScrolled, { passive: true });
  toggleScrolled();
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-group");
  const navLinks = document.querySelectorAll(".nav-links a, .nav-group .btn");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));
}

function setupStatsCounter() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.dataset.target || 0);
    const hasDecimal = el.dataset.decimal === "true";
    const duration = 1200;
    const start = performance.now();

    const update = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      const value = target * progress;
      if (hasDecimal) {
        el.textContent = (value / 10).toFixed(1);
      } else {
        el.textContent = Math.floor(value).toLocaleString("en-IN");
      }
      if (progress < 1) {
        requestAnimationFrame(update);
      } else if (!hasDecimal) {
        el.textContent = `${target.toLocaleString("en-IN")}+`;
      }
    };

    requestAnimationFrame(update);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!button || !answer) return;

    button.addEventListener("click", () => {
      items.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        }
      });

      const isActive = item.classList.toggle("active");
      answer.style.maxHeight = isActive ? `${answer.scrollHeight}px` : null;
    });
  });
}

function setupTestimonials() {
  const carousel = document.getElementById("testimonial-carousel");
  if (!carousel) return;

  const track = carousel.querySelector(".carousel-track");
  const cards = carousel.querySelectorAll(".testimonial-card");
  const prevBtn = carousel.querySelector(".carousel-btn.prev");
  const nextBtn = carousel.querySelector(".carousel-btn.next");
  if (!track || !cards.length || !prevBtn || !nextBtn) return;

  let index = 0;
  let intervalId = null;
  let startX = 0;
  let endX = 0;

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  const next = () => {
    index = (index + 1) % cards.length;
    update();
  };

  const prev = () => {
    index = (index - 1 + cards.length) % cards.length;
    update();
  };

  const startAuto = () => {
    stopAuto();
    intervalId = window.setInterval(next, 4000);
  };

  const stopAuto = () => {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
  };

  nextBtn.addEventListener("click", () => {
    next();
    startAuto();
  });

  prevBtn.addEventListener("click", () => {
    prev();
    startAuto();
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  carousel.addEventListener("touchstart", (event) => {
    startX = event.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener("touchend", (event) => {
    endX = event.changedTouches[0].screenX;
    if (endX < startX - 40) next();
    if (endX > startX + 40) prev();
  }, { passive: true });

  startAuto();
}

function setupAppointmentForm() {
  const form = document.getElementById("appointment-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    window.alert("Thank you! We'll contact you shortly.");
    form.reset();
  });
}
