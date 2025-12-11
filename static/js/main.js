// Smooth scroll to About section
function scrollToAbout() {
  const el = document.getElementById('about');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

// Count-up animation logic
function animateCounters() {
  const counters = document.querySelectorAll('.count');
  const speed = 200; // bigger = slower

  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'), 10); // numeric target
    const hasPlus = counter.getAttribute('data-has-plus') === 'True';
    const increment = Math.max(1, Math.ceil(target / speed));

    function update() {
      const current = parseInt(counter.innerText.replace(/\D/g, ''), 10) || 0;

      if (current < target) {
        const next = Math.min(current + increment, target);
        counter.innerText = hasPlus ? next + '+' : String(next);
        requestAnimationFrame(update);
      } else {
        counter.innerText = hasPlus ? target + '+' : String(target);
      }
    }

    update();
  });
}

// Handle hero booking form
function setupHeroForm() {
  const form = document.getElementById('heroBookingForm');
  const msg = document.getElementById('heroMsg');

  if (!form || !msg) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const payload = {
      pickup: document.getElementById('pickup').value,
      drop: document.getElementById('drop').value,
      date: document.getElementById('rideDate').value,
      time: document.getElementById('rideTime').value
    };

    msg.classList.remove('success', 'error');
    msg.textContent = 'Processing your request...';

    try {
      const res = await fetch('/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        msg.classList.add('success');
        msg.textContent = 'Thank you! Your ride request has been received. Our team will contact you shortly.';
        form.reset();
      } else {
        msg.classList.add('error');
        msg.textContent = data.message || 'Please fill all fields correctly.';
      }
    } catch (err) {
      msg.classList.add('error');
      msg.textContent = 'Network error. Please try again in a moment.';
    }
  });
}

// Main DOM ready block
document.addEventListener('DOMContentLoaded', () => {
  // Counters with IntersectionObserver
  const statsSection = document.querySelector('.stats');

  if (!statsSection) {
    animateCounters();
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          obs.disconnect();
        }
      });
    }, { threshold: 0.4 });

    observer.observe(statsSection);
  }

  // Hero slider auto-rotate
  const slides = document.querySelectorAll('.hero-slide');
  if (slides.length > 0) {
    let index = 0;
    slides[0].classList.add('active');

    setInterval(() => {
      slides[index].classList.remove('active');
      index = (index + 1) % slides.length;
      slides[index].classList.add('active');
    }, 5000); // change every 5 seconds
  }

  // Mobile menu toggle
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-menu-mobile');

  if (toggle && menu) {
    menu.style.display = 'none';

    toggle.addEventListener('click', () => {
      const isOpen = menu.style.display === 'flex';
      menu.style.display = isOpen ? 'none' : 'flex';
    });

    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menu.style.display = 'none';
      });
    });
  }

  // Hero form handler
  setupHeroForm();
});
