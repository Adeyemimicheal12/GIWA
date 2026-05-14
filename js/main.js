// Paint Works London - main JS

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle) toggle.addEventListener('click', () => nav.classList.toggle('open'));

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  // Quote form -> Web3Forms (sends to the email tied to your access key)
  document.querySelectorAll('.quote-form').forEach(form => {
    const status = form.querySelector('.form-status');
    const btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (status) { status.style.color = '#fff'; status.textContent = 'Sending...'; }
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          headers: { 'Accept': 'application/json' },
          body: new FormData(form)
        });
        const data = await res.json();
        if (res.ok && data.success) {
          if (status) { status.style.color = '#7ee787'; status.textContent = 'Thanks! Your request has been received. We will contact you shortly.'; }
          form.reset();
        } else {
          if (status) { status.style.color = '#ff8080'; status.textContent = data.message || 'Something went wrong. Please try again or call us.'; }
        }
      } catch (err) {
        if (status) { status.style.color = '#ff8080'; status.textContent = 'Network error. Please try again.'; }
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  });

  // Gallery lightbox
  const modal = document.getElementById('lightbox');
  if (modal) {
    const modalImg = modal.querySelector('img');
    document.querySelectorAll('.gallery-grid .item').forEach(item => {
      item.addEventListener('click', () => {
        const bg = item.style.backgroundImage.match(/url\(["']?(.+?)["']?\)/);
        if (bg) {
          modalImg.src = bg[1];
          modal.classList.add('open');
        }
      });
    });
    modal.querySelector('.modal-close').addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('open'); });
  }

  // Smooth fade-in on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.style.opacity = 1, e.target.style.transform = 'translateY(0)'; });
  }, { threshold: 0.12 });
  document.querySelectorAll('.feature, .service-card, .process-step').forEach(el => {
    el.style.opacity = 0; el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    obs.observe(el);
  });
});


const form = document.getElementById('form');
const submitBtn = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "8bdf464d-01db-4c8e-bb78-3a9d261505aa");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});