document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const pageName = document.body.dataset.page;
  const params = new URLSearchParams(window.location.search);
  const trackingCode = params.get('code');
  const defaultCode = 'PLS-8823-NG';

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      if (link.dataset.page === pageName) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }

      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  document.querySelectorAll('[data-sample-code]').forEach((sample) => {
    sample.addEventListener('click', () => {
      const input = document.querySelector('[data-track-input]');
      if (input) {
        input.value = sample.textContent.trim();
        input.focus();
      }
    });
  });

  document.querySelectorAll('[data-track-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const input = form.querySelector('[data-track-input]');
      const code = (input && input.value.trim()) || defaultCode;
      window.location.href = `tracking.html?code=${encodeURIComponent(code)}`;
    });
  });

  const codeToShow = trackingCode || defaultCode;
  document.querySelectorAll('[data-track-code]').forEach((element) => {
    if (element.tagName === 'INPUT') {
      element.value = codeToShow;
    } else {
      element.textContent = codeToShow;
    }
  });
});
