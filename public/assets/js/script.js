/* =======================
   NAVBAR TOGGLE
======================= */
const navbar = document.querySelector('.navbar');
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelectorAll('.navbar a');

/* TOGGLE MENU */
if (menuBtn && navbar) {
  menuBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });
}

/* AUTO CLOSE ON LINK CLICK (MOBILE) */
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (navbar.classList.contains('active')) {
      navbar.classList.remove('active');
    }
  });
});


/* =======================
   HERO SLIDER
======================= */
if (document.querySelector('.home-slid')) {
  new Swiper('.home-slid', {
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    speed: 700,
  });
}

/* =======================
   TEAM SLIDER
======================= */
if (document.querySelector('.team-slider')) {
  new Swiper('.team-slider', {
    loop: true,
    spaceBetween: 20,
    breakpoints: {
      0: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1020: { slidesPerView: 3 },
    },
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  });
}

/* =======================
   ENHANCED SCROLL REVEAL - Cyamsys style
======================= */
const revealElements = document.querySelectorAll(
  'section, .solutions-card, .product .box, .stats-card, .project-card, .testimonial-card, .clients-pill'
);

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        entry.target.style.setProperty('--index', idx);
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
);

revealElements.forEach((el, idx) => {
  el.classList.add('reveal');
  el.style.setProperty('--index', idx);
  revealObserver.observe(el);
});

/* =======================
   SMOOTH SCROLL ENHANCEMENT
======================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#' || href === '#home') return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/* =======================
   TYPING EFFECT
======================= */
const typedElement = document.querySelector('.typed');
if (typedElement) {
  const words = ['modern businesses', 'smart industries', 'future tech'];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeWriter() {
    const currentWord = words[wordIndex];
    typedElement.textContent = isDeleting
      ? currentWord.substring(0, charIndex--)
      : currentWord.substring(0, charIndex++);

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1500);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      setTimeout(typeWriter, 400);
    } else {
      setTimeout(typeWriter, isDeleting ? 80 : 120);
    }
  }
  typeWriter();
}

/* =======================
   TRUST TEXT LOOP
======================= */
const trustTexts = document.querySelectorAll('.trust-text');
let trustIndex = 0;

if (trustTexts.length > 0) {
  setInterval(() => {
    trustTexts.forEach(text => text.classList.remove('active'));
    trustIndex = (trustIndex + 1) % trustTexts.length;
    trustTexts[trustIndex].classList.add('active');
  }, 3000);
}


/* =======================
   ACTIVE NAVBAR ON SCROLL
======================= */
const sections = document.querySelectorAll('section');
// const navLinks = document.querySelectorAll('header .navbar a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - section.clientHeight / 3) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      'active',
      link.getAttribute('href')?.includes(current)
    );
  });
});

/* =======================
   BACK TO TOP
======================= */
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  if (backToTop) {
    backToTop.classList.toggle('show', window.scrollY > 300);
  }
});

/* =======================
   STATS COUNTER
======================= */
const statsCards = document.querySelectorAll('.stats-card');

const counterObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target.querySelector('h3');
        if (counter && !counter.classList.contains('animated')) {
          counter.classList.add('animated');
          animateCounter(counter);
        }
      }
    });
  },
  { threshold: 0.5 }
);

statsCards.forEach(card => {
  const h3 = card.querySelector('h3');
  if (h3) {
    h3.dataset.target = h3.innerText.replace('+', '');
    h3.innerText = '0';
    counterObserver.observe(card);
  }
});

function animateCounter(counter) {
  const target = +counter.dataset.target;
  const increment = target / 200;

  const update = () => {
    const current = +counter.innerText;
    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
}

/* =======================
   WHAT WE BUILD – Number navigation (click + auto)
======================= */
const items = document.querySelectorAll('.build-item');
const img = document.getElementById('buildImg');
const navBtns = document.querySelectorAll('.build-nav-btn');
const buildWrapper = document.querySelector('.build-wrapper');

let index = 0;
let autoInterval;

function showItem(i) {
  if (!items[i]) return;

  index = i;

  items.forEach(item => item.classList.remove('active'));
  navBtns.forEach(btn => btn.classList.remove('active'));

  items[i].classList.add('active');
  navBtns[i].classList.add('active');

  img.style.opacity = 0;
  setTimeout(() => {
    img.src = items[i].dataset.img;
    img.style.opacity = 1;
  }, 250);
}

/* CLICK */
navBtns.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    showItem(i);
    buildWrapper.classList.add('user-interacted');
  });
});

/* AUTO SLIDE */
autoInterval = setInterval(() => {
  if (buildWrapper.classList.contains('user-interacted')) return;
  index = (index + 1) % items.length;
  showItem(index);
}, 8000);

/* =======================
   SMOOTH SCROLL MOMENTUM - Cyamsys style
======================= */
let isScrolling = false;
let scrollTimeout;

window.addEventListener('scroll', () => {
  if (!isScrolling) {
    document.body.classList.add('is-scrolling');
    isScrolling = true;
  }

  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    document.body.classList.remove('is-scrolling');
    isScrolling = false;
  }, 150);
}, { passive: true });


const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  if (statusText) statusText.innerText = "Sending...";

  fetch("https://script.google.com/macros/s/AKfycbxpWvPvjocpVh2tPCtTTkEDVWRm4F2bO1Qxsl7mblhEOiwDKoWLB8cnV8raY8zLWa0/exec", {
    method: "POST",
    body: new FormData(form)
  })
    .then(res => res.json())
    .then(data => {
      console.log("Server response:", data);

      if (data.status === "success") {
        if (statusText) statusText.innerText = "✅ Message sent successfully!";
        form.reset();
      } else {
        if (statusText) statusText.innerText = "❌ " + (data.message || "Something went wrong");
      }
    })
    .catch(err => {
      console.error(err);
      if (statusText) statusText.innerText = "❌ Network error";
    });
});

