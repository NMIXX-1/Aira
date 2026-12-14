// ===== 滚动淡入：进入视口时为 .reveal 元素添加 .show =====
const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target); // 只触发一次
        }
      });
    },
    { threshold: 0.15 }
  );
  
  document.querySelectorAll('.reveal').forEach(function (el) {
    observer.observe(el);
  });
  
  // ===== 数据统计：数字从 0 滚动到目标值 =====
  function animateNumber(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1500;
    const startTime = performance.now();
  
    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // 缓出
      el.textContent = Math.round(target * eased);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
  
  const statsObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  
  document.querySelectorAll('.stat-num').forEach(function (el) {
    statsObserver.observe(el);
  });
  
  // ===== 顶部滚动进度条 + 返回顶部按钮 =====
  (function scrollEffects() {
    const bar = document.getElementById('scrollProgress');
    const backTop = document.getElementById('backTop');
  
    function onScroll() {
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      bar.style.width = (total > 0 ? (scrollTop / total) * 100 : 0) + '%';
      backTop.classList.toggle('visible', scrollTop > 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  })();
  
  // ===== 课程卡片 3D 倾斜跟随鼠标 =====
  (function cardTilt() {
    document.querySelectorAll('.course-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          'translateY(-8px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  })();
  
  // ===== 背景音乐播放器 =====
  (function musicPlayer() {
    const player = document.getElementById('musicPlayer');
    const audio = document.getElementById('bgm');
    if (!player || !audio) return;
    audio.volume = 0.45;
  
    function play() {
      audio.play().then(function () {
        player.classList.add('playing');
      }).catch(function () { /* 浏览器阻止自动播放时静默处理 */ });
    }
    function toggle() {
      if (audio.paused) { play(); }
      else {
        audio.pause();
        player.classList.remove('playing');
      }
    }
  
    player.addEventListener('click', toggle);
  
    function firstInteract() {
      if (audio.paused) play();
      document.removeEventListener('click', firstInteract);
      document.removeEventListener('keydown', firstInteract);
      document.removeEventListener('scroll', firstInteract);
    }
    document.addEventListener('click', firstInteract);
    document.addEventListener('keydown', firstInteract);
    document.addEventListener('scroll', firstInteract, { passive: true });
  })();