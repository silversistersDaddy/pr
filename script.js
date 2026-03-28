/* =============================================
   스크롤 페이드인 애니메이션
   ============================================= */
(function () {
  const fadeEls = document.querySelectorAll('.fade-in');

  if (!fadeEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  fadeEls.forEach((el, index) => {
    el.dataset.delay = index * 100;
    observer.observe(el);
  });
})();


/* =============================================
   커피챗 버튼 — 구글 폼 링크 연결
   ============================================= */
(function () {
  const COFFEE_CHAT_URL = 'https://forms.gle/tgigxmMoaHPjNfEw8';

  const btns = document.querySelectorAll('#coffee-chat-btn, .hero a[href="#coffee-chat"]');

  btns.forEach((btn) => {
    if (btn.id === 'coffee-chat-btn') {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.open(COFFEE_CHAT_URL, '_blank', 'noopener,noreferrer');
      });
    }
  });
})();


/* =============================================
   Hero 섹션 — 텍스트 타이핑 효과 (선택)
   ============================================= */
(function () {
  const badge = document.querySelector('.hero__badge');
  if (!badge) return;

  badge.style.opacity = '0';
  badge.style.transform = 'translateY(-10px)';
  badge.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  window.addEventListener('load', () => {
    setTimeout(() => {
      badge.style.opacity = '1';
      badge.style.transform = 'translateY(0)';
    }, 200);
  });
})();
