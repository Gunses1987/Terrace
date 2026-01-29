document.querySelectorAll('.lightbox-img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';

    overlay.innerHTML = `
      <button class="lightbox-close">✕</button>
      <div class="lightbox-content">
        <img src="${img.src}" alt="">
      </div>
    `;

    document.body.appendChild(overlay);

    // Close actions
    overlay.querySelector('.lightbox-close').onclick = () => overlay.remove();
    overlay.addEventListener('click', e => {
      if (e.target === overlay) overlay.remove();
    });

    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape') {
        overlay.remove();
        document.removeEventListener('keydown', esc);
      }
    });
  });
});

const zoomImg = overlay.querySelector('img');
let zoomed = false;

zoomImg.addEventListener('click', e => {
  e.stopPropagation();
  zoomed = !zoomed;
  zoomImg.style.transform = zoomed ? 'scale(2)' : 'scale(1)';
  zoomImg.style.cursor = zoomed ? 'zoom-out' : 'zoom-in';
});
