/* =========================================================================
   Professional Floral Visual Effects:
   1) Falling Rose Petals & Blossoms Canvas
   2) Fireworks & Gold Confetti Canvas
   3) Tap-Burst Flower Sparks Anywhere on Phone Screen
   4) Scroll-Triggered Blooming Reveal (IntersectionObserver)
   5) Live Countdown to 2027
   ========================================================================= */

window.AppiEffects = (function () {
  const FX_COLORS = ['#d94c76', '#f2a5bc', '#e5b864', '#fae2a8', '#86b38f', '#c77d9b', '#fff0f4'];
  const PETAL_COLORS = [
    'rgba(232, 118, 152, 0.72)',
    'rgba(249, 190, 208, 0.78)',
    'rgba(255, 224, 232, 0.82)',
    'rgba(217, 76, 118, 0.52)',
    'rgba(242, 213, 155, 0.65)'
  ];

  let fxCanvas, fxCtx, petalCanvas, petalCtx, layerEl;
  let particles = [];
  let petals = [];
  let fxRunning = false;

  function getBox() {
    if (layerEl) {
      const r = layerEl.getBoundingClientRect();
      return { w: Math.max(1, r.width), h: Math.max(1, r.height), left: r.left, top: r.top };
    }
    return { w: window.innerWidth, h: window.innerHeight, left: 0, top: 0 };
  }

  function resizeAll() {
    const b = getBox();
    if (fxCanvas) {
      fxCanvas.width = b.w;
      fxCanvas.height = b.h;
    }
    if (petalCanvas) {
      petalCanvas.width = b.w;
      petalCanvas.height = b.h;
    }
  }

  /* ---------- Continuous Falling Rose Petals (STRICTLY Inside Phone Frame!) ---------- */
  function createPetal(randomY = false) {
    const b = getBox();
    return {
      x: Math.random() * b.w,
      y: randomY ? Math.random() * b.h : -18 - Math.random() * 40,
      size: 5 + Math.random() * 6.5,
      speedY: 0.65 + Math.random() * 1.05,
      swayAmp: 0.35 + Math.random() * 0.75,
      swaySpeed: 0.012 + Math.random() * 0.018,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.032,
      tilt: Math.random() * Math.PI,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
      isSpark: Math.random() < 0.18
    };
  }

  function startPetals() {
    if (!petalCanvas || !petalCtx) return;
    const count = 20;
    petals = Array.from({ length: count }, () => createPetal(true));

    const loop = () => {
      petalCtx.clearRect(0, 0, petalCanvas.width, petalCanvas.height);
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp;
        p.y += p.speedY;
        p.rot += p.rotSpeed;
        p.tilt += 0.025;

        if (p.y > petalCanvas.height + 24) {
          petals[i] = createPetal(false);
          continue;
        }

        petalCtx.save();
        petalCtx.translate(p.x, p.y);
        petalCtx.rotate(p.rot);
        petalCtx.fillStyle = p.color;

        if (p.isSpark) {
          // Tiny golden sparkle dot
          petalCtx.globalAlpha = 0.45 + 0.4 * Math.sin(p.tilt * 2);
          petalCtx.beginPath();
          petalCtx.arc(0, 0, p.size * 0.3, 0, Math.PI * 2);
          petalCtx.fill();
        } else {
          // Realistic soft curved rose petal
          const scaleX = 0.55 + 0.45 * Math.abs(Math.cos(p.tilt));
          petalCtx.scale(scaleX, 1);
          petalCtx.beginPath();
          petalCtx.moveTo(0, -p.size);
          petalCtx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.9, p.size * 0.7, 0, p.size);
          petalCtx.bezierCurveTo(-p.size * 0.9, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
          petalCtx.fill();
        }
        petalCtx.restore();
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  /* ---------- Fireworks / Confetti / Petal Burst Canvas ---------- */
  function startFxLoop() {
    if (fxRunning) return;
    fxRunning = true;
    const tick = () => {
      if (!fxCtx) return;
      fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.vx *= 0.985;
        p.rot += p.vr;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, p.life);
        fxCtx.translate(p.x, p.y);
        fxCtx.rotate(p.rot);
        fxCtx.fillStyle = p.color;

        if (p.shape === 'emoji') {
          fxCtx.font = `${Math.round(p.size * 2.8)}px serif`;
          fxCtx.textAlign = 'center';
          fxCtx.textBaseline = 'middle';
          fxCtx.fillText(p.emoji, 0, 0);
        } else if (p.shape === 'petal') {
          fxCtx.beginPath();
          fxCtx.ellipse(0, 0, p.size * 1.15, p.size * 0.65, 0, 0, Math.PI * 2);
          fxCtx.fill();
        } else if (p.shape === 'circle') {
          fxCtx.beginPath();
          fxCtx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          fxCtx.fill();
        } else {
          fxCtx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
        }
        fxCtx.restore();
      }
      if (particles.length > 0) requestAnimationFrame(tick);
      else fxRunning = false;
    };
    requestAnimationFrame(tick);
  }

  function confettiBurst(x, y, count = 52) {
    const b = getBox();
    const lx = typeof x === 'number' ? x - b.left : b.w / 2;
    const ly = typeof y === 'number' ? y - b.top : b.h * 0.4;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6.5 + 1.8;
      const r = Math.random();
      particles.push({
        x: lx, y: ly,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        g: 0.16,
        size: 3.2 + Math.random() * 4.5,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.2,
        life: 1,
        decay: 0.011 + Math.random() * 0.012,
        shape: r < 0.55 ? 'petal' : r < 0.8 ? 'circle' : 'rect'
      });
    }
    startFxLoop();
  }

  function tapBloom(x, y) {
    const b = getBox();
    if (x < b.left || x > b.left + b.w) return;
    confettiBurst(x, y, 10);
  }

  function flowerBlast(originX, originY) {
    const b = getBox();
    const ox = typeof originX === 'number' ? originX - b.left : b.w / 2;
    const oy = typeof originY === 'number' ? originY - b.top : b.h * 0.42;
    const blooms = ['🌸', '🌹', '🌺', '🌷', '💮', '✨'];
    window.AppiAudio?.playPop();

    // Big central flower explosion right from the Celebrate button!
    for (let i = 0; i < 42; i++) {
      const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.25;
      const speed = 3.2 + Math.random() * 7.8;
      particles.push({
        x: ox, y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.6,
        g: 0.14,
        size: 6 + Math.random() * 4.5,
        color: '#fff',
        emoji: blooms[Math.floor(Math.random() * blooms.length)],
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.14,
        life: 1.25,
        decay: 0.008 + Math.random() * 0.007,
        shape: 'emoji'
      });
    }

    // Lush wave of soft rose petals & gold sparkles
    confettiBurst(b.left + ox, b.top + oy, 75);
    setTimeout(() => launchFireworks(5), 260);
    setTimeout(() => {
      confettiBurst(b.left + b.w * 0.28, b.top + b.h * 0.28, 45);
      confettiBurst(b.left + b.w * 0.72, b.top + b.h * 0.28, 45);
    }, 620);
    startFxLoop();
  }

  function launchFireworks(bursts = 5) {
    window.AppiAudio?.playPop();
    const b = getBox();
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = b.left + b.w * (0.2 + Math.random() * 0.6);
        const y = b.top + b.h * (0.14 + Math.random() * 0.34);
        confettiBurst(x, y, 44);
      }, i * 260);
    }
  }

  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach(el => io.observe(el));
  }

  let timerFinished = false;

  function initCountdown() {
    const target = new Date('2027-01-01T00:00:00').getTime();
    const dEl = document.getElementById('cd-days');
    const hEl = document.getElementById('cd-hours');
    const mEl = document.getElementById('cd-mins');
    const sEl = document.getElementById('cd-secs');
    const grid = document.getElementById('countdown-grid');
    const banner = document.getElementById('celebrate-banner');
    const pad = (n) => String(n).padStart(2, '0');

    const update = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        grid?.classList.add('hidden');
        banner?.classList.remove('hidden');
        if (!timerFinished) {
          timerFinished = true;
          window.dispatchEvent(new CustomEvent('appi:timer-done'));
        }
        return;
      }
      if (dEl) dEl.textContent = pad(Math.floor(diff / 86400000));
      if (hEl) hEl.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      if (mEl) mEl.textContent = pad(Math.floor((diff % 3600000) / 60000));
      if (sEl) sEl.textContent = pad(Math.floor((diff % 60000) / 1000));
    };
    update();
    setInterval(update, 1000);
  }

  function init() {
    layerEl = document.getElementById('phone-fx-layer');
    petalCanvas = document.getElementById('petals-canvas');
    fxCanvas = document.getElementById('fx-canvas');
    if (petalCanvas) petalCtx = petalCanvas.getContext('2d');
    if (fxCanvas) fxCtx = fxCanvas.getContext('2d');
    resizeAll();
    window.addEventListener('resize', resizeAll);

    startPetals();
    initScrollReveal();
    initCountdown();

    // Gentle rose-petal tap burst anywhere on phone screen!
    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('canvas.scratch-canvas, .cup-secret-note')) return;
      tapBloom(e.clientX, e.clientY);
    });
  }

  return { init, confettiBurst, launchFireworks, flowerBlast, tapBloom, isTimerFinished: () => timerFinished };
})();
