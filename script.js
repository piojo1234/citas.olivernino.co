(() => {
  const ADDRESS =
    'Edificio Sixta, Cra. 43 #15 - 101, primer piso, Villavicencio, Meta';

  // Logo fallback to alternative official logo if primary fails to load
  const logoImg = document.querySelector('.brand-logo');
  if (logoImg) {
    logoImg.addEventListener('error', () => {
      const fallback = logoImg.getAttribute('data-fallback');
      if (fallback && logoImg.src !== fallback) {
        logoImg.src = fallback;
      }
    });
  }

  // Keep copyright year current
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Subtle editorial stagger reveal
  const reveals = document.querySelectorAll('.reveal');
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add('is-revealed'));
  } else {
    requestAnimationFrame(() => {
      reveals.forEach((el) => {
        const delayIndex = Number(el.getAttribute('data-delay') || 0);
        setTimeout(() => {
          el.classList.add('is-revealed');
        }, delayIndex * 70);
      });
    });
  }

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  async function copyText(text, successMessage) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMessage);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast(successMessage);
    }
  }

  // Copy address button
  const copyAddressBtn = document.getElementById('copyAddressBtn');
  if (copyAddressBtn) {
    copyAddressBtn.addEventListener('click', () => {
      copyText(ADDRESS, 'Dirección copiada');
    });
  }

  // Share page button
  const sharePageBtn = document.getElementById('sharePageBtn');
  if (sharePageBtn) {
    sharePageBtn.addEventListener('click', async () => {
      const shareData = {
        title: 'Dr. Oliver Niño | Medicina Estética & Regenerativa',
        text: 'Agenda tu valoración médica especializada y consulta los canales oficiales del Dr. Oliver Niño.',
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      copyText(window.location.href, 'Enlace copiado');
    });
  }
})();
