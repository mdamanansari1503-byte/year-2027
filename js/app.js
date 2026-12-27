/* =========================================================================
   For Appi • 2027 — Clean Minimal App Wiring
   ========================================================================= */

(function () {
  const LS_UNLOCKED = 'appi2027_unlocked';
  let isUnlocked = false;
  let isReadyToCelebrate = false;

  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === '1' || localStorage.getItem(LS_UNLOCKED) === '1') {
      isUnlocked = true;
    }
  } catch {}

  function applyLockState() {
    document.body.classList.toggle('is-locked', !isUnlocked);
    const btn = document.getElementById('btn-fireworks');
    const lockTxt = document.getElementById('vl-text');

    if (isUnlocked) {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('btn-locked', 'btn-ready-pulse');
      }
    } else if (isReadyToCelebrate) {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove('btn-locked');
        btn.classList.add('btn-ready-pulse');
      }
      if (lockTxt) lockTxt.textContent = 'Tap Celebrate ✨';
    } else {
      if (btn) {
        btn.disabled = true;
        btn.classList.add('btn-locked');
        btn.classList.remove('btn-ready-pulse');
      }
      if (lockTxt) lockTxt.textContent = 'Unlocks on 1 Jan 2027';
    }
  }

  function unlockCelebration(e) {
    if (isUnlocked) {
      window.AppiEffects?.flowerBlast(e?.clientX, e?.clientY);
      return;
    }
    if (!isReadyToCelebrate) return;
    isUnlocked = true;
    try { localStorage.setItem(LS_UNLOCKED, '1'); } catch {}
    applyLockState();
    window.AppiAudio?.playMusic();
    const btn = document.getElementById('btn-fireworks');
    const r = btn?.getBoundingClientRect();
    const bx = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const by = r ? r.top + r.height / 2 : window.innerHeight * 0.45;
    window.AppiEffects?.flowerBlast(bx, by);
  }

  function initIntroGate() {
    const gate = document.getElementById('intro-gate');
    const openBtn = document.getElementById('btn-open-surprise');
    if (!gate || !openBtn) return;

    openBtn.addEventListener('click', () => {
      gate.classList.add('opened');
      // Only start music & grand fireworks once unlocked after timer + Celebrate!
      if (isUnlocked) {
        window.AppiAudio?.playMusic();
        window.AppiEffects?.launchFireworks(4);
      }
    });
  }

  /* ---------- Royal Vintage Scroll Letter ---------- */
  function initScrollLetter() {
    const scrollEl = document.getElementById('royal-scroll');
    const waxBtn = document.getElementById('wax-seal-btn');
    const closeLink = document.getElementById('btn-toggle-scroll');
    if (!scrollEl) return;

    const setOpen = (open) => {
      scrollEl.classList.toggle('open', open);
      closeLink?.classList.toggle('hidden', !open);
      if (open) {
        window.AppiAudio?.playScrollUnroll();
        const rect = scrollEl.getBoundingClientRect();
        window.AppiEffects?.confettiBurst(rect.left + rect.width / 2, rect.top + 80, 44);
        // Smoothly bring the unfurling letter into view on mobile phones
        setTimeout(() => {
          scrollEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 280);
      } else {
        window.AppiAudio?.playPageFlip();
      }
    };

    waxBtn?.addEventListener('click', () => setOpen(true));
    closeLink?.addEventListener('click', () => setOpen(false));
  }

  /* ---------- Floating Vinyl Music Button & Drawer ---------- */
  function initMusicControls() {
    window.AppiAudio?.tryDefaultLocalSong();

    const floatBtn = document.getElementById('floating-music-btn');
    const sheet = document.getElementById('music-sheet');
    const closeSheet = document.getElementById('ms-close');
    const playBtn = document.getElementById('music-play-btn');
    const fileInput = document.getElementById('song-file-input');

    const updatePlayLabel = () => {
      if (!playBtn) return;
      playBtn.textContent = window.AppiAudio?.isPlaying() ? '⏸ Pause' : '▶ Play';
    };

    floatBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      sheet?.classList.toggle('hidden');
      updatePlayLabel();
    });

    closeSheet?.addEventListener('click', () => sheet?.classList.add('hidden'));

    document.addEventListener('click', (e) => {
      if (!sheet || sheet.classList.contains('hidden')) return;
      if (!e.target.closest('#music-sheet, #floating-music-btn')) {
        sheet.classList.add('hidden');
      }
    });

    playBtn?.addEventListener('click', () => {
      window.AppiAudio?.toggleMusic();
      updatePlayLabel();
    });

    fileInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      window.AppiAudio?.loadUserSong(file);
      updatePlayLabel();
    });
  }

  /* ---------- Spotify-Style Music Card & Synced Lyrics ---------- */
  function fmtTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function initSpotifyCard() {
    const audio = document.getElementById('custom-audio');
    const playBtn = document.getElementById('sp-play-btn');
    const rewBtn = document.getElementById('sp-rew');
    const fwdBtn = document.getElementById('sp-fwd');
    const seek = document.getElementById('sp-seek');
    const curEl = document.getElementById('sp-cur');
    const durEl = document.getElementById('sp-dur');
    const likeBtn = document.getElementById('sp-like-btn');
    const titleEl = document.getElementById('sp-title');
    const artistEl = document.getElementById('sp-artist');
    const lyricsBox = document.getElementById('sp-lyrics-scroll');
    if (!audio || !seek || !lyricsBox) return;

    const meta = window.APPI_SONG_META;
    if (meta?.title && titleEl) titleEl.textContent = meta.title;
    if (meta?.artist && artistEl) artistEl.textContent = meta.artist;

    // Build clickable synced lyric lines
    const lyrics = window.APPI_LYRICS || [];
    lyricsBox.innerHTML = '';
    const lineEls = lyrics.map((item) => {
      const p = document.createElement('p');
      p.className = 'sp-lyric-line';
      p.textContent = item.text;
      p.dataset.time = String(item.time);
      p.addEventListener('click', () => {
        if (audio.duration) {
          audio.currentTime = Math.min(item.time, audio.duration);
          if (!window.AppiAudio?.isPlaying()) window.AppiAudio?.playMusic();
        }
      });
      lyricsBox.appendChild(p);
      return p;
    });

    let activeIdx = -1;
    let isSeeking = false;

    const updateProgressFill = (pct) => {
      seek.style.setProperty('--pct', `${Math.max(0, Math.min(100, pct))}%`);
    };

    const centerActiveLine = (idx, instant = false) => {
      const target = lineEls[idx];
      if (!target) return;
      const boxRect = lyricsBox.getBoundingClientRect();
      const lineRect = target.getBoundingClientRect();
      const delta = (lineRect.top + lineRect.height / 2) - (boxRect.top + boxRect.height / 2);
      const nextTop = Math.max(0, lyricsBox.scrollTop + delta);
      lyricsBox.scrollTo({ top: nextTop, behavior: instant ? 'auto' : 'smooth' });
    };

    const syncLyric = (t, instant = false) => {
      let idx = 0;
      for (let i = 0; i < lyrics.length; i++) {
        if (t >= lyrics[i].time) idx = i;
        else break;
      }
      if (idx !== activeIdx) {
        activeIdx = idx;
        lineEls.forEach((el, i) => {
          el.classList.toggle('active', i === idx);
          el.classList.toggle('past', i < idx);
        });
        centerActiveLine(idx, instant);
      }
    };

    audio.addEventListener('loadedmetadata', () => {
      if (durEl && Number.isFinite(audio.duration)) {
        durEl.textContent = fmtTime(audio.duration);
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (isSeeking) return;
      const cur = audio.currentTime || 0;
      const dur = audio.duration || 177;
      const pct = dur > 0 ? (cur / dur) * 100 : 0;
      seek.value = String(pct);
      updateProgressFill(pct);
      if (curEl) curEl.textContent = fmtTime(cur);
      if (durEl && Number.isFinite(audio.duration)) durEl.textContent = fmtTime(audio.duration);
      syncLyric(cur);
    });

    seek.addEventListener('input', () => {
      isSeeking = true;
      const pct = parseFloat(seek.value) || 0;
      updateProgressFill(pct);
      if (curEl && audio.duration) curEl.textContent = fmtTime((pct / 100) * audio.duration);
    });
    seek.addEventListener('change', () => {
      const pct = parseFloat(seek.value) || 0;
      if (audio.duration) {
        audio.currentTime = (pct / 100) * audio.duration;
        syncLyric(audio.currentTime);
      }
      isSeeking = false;
    });

    playBtn?.addEventListener('click', () => window.AppiAudio?.toggleMusic());
    rewBtn?.addEventListener('click', () => {
      audio.currentTime = Math.max(0, (audio.currentTime || 0) - 10);
      syncLyric(audio.currentTime);
    });
    fwdBtn?.addEventListener('click', () => {
      if (audio.duration) {
        audio.currentTime = Math.min(audio.duration, (audio.currentTime || 0) + 10);
        syncLyric(audio.currentTime);
      }
    });
    likeBtn?.addEventListener('click', () => {
      const liked = likeBtn.classList.toggle('liked');
      if (liked) {
        const r = likeBtn.getBoundingClientRect();
        window.AppiEffects?.confettiBurst(r.left + r.width / 2, r.top + r.height / 2, 20);
      }
    });

    syncLyric(audio.currentTime || 0, true);
    updateProgressFill(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.AppiEffects?.init();
    window.BookEngine?.init();
    initIntroGate();
    initScrollLetter();
    initMusicControls();
    initSpotifyCard();

    if (window.AppiEffects?.isTimerFinished()) {
      isReadyToCelebrate = true;
    }
    applyLockState();

    window.addEventListener('appi:timer-done', () => {
      isReadyToCelebrate = true;
      applyLockState();
    });

    // Helper for previewing the "Timer ended → tap Celebrate" moment anytime in DevTools
    window.testReady2027 = () => {
      isUnlocked = false;
      isReadyToCelebrate = true;
      try { localStorage.removeItem(LS_UNLOCKED); } catch {}
      document.getElementById('countdown-grid')?.classList.add('hidden');
      document.getElementById('celebrate-banner')?.classList.remove('hidden');
      applyLockState();
    };
    window.testLock2027 = () => {
      isUnlocked = false;
      isReadyToCelebrate = false;
      try { localStorage.removeItem(LS_UNLOCKED); } catch {}
      window.AppiAudio?.stopMusic();
      applyLockState();
    };

    document.querySelectorAll('[data-book]').forEach((card) => {
      card.addEventListener('click', () => {
        if (!isUnlocked) return;
        window.BookEngine?.openBook(card.dataset.book);
      });
    });

    document.getElementById('btn-fireworks')?.addEventListener('click', unlockCelebration);

    // Close photo lightbox on tap anywhere or X button
    const lb = document.getElementById('photo-lightbox');
    lb?.addEventListener('click', () => lb.classList.add('hidden'));
    document.getElementById('lightbox-close')?.addEventListener('click', (e) => {
      e.stopPropagation();
      lb?.classList.add('hidden');
    });
  });
})();
