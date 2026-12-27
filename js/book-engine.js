/* =========================================================================
   Interactive 3D Flipping Book & Diary Engine (with Pull-Out Twists!)
   ========================================================================= */

window.BookEngine = (function () {
  let currentBook = null;
  let currentSheet = 0; // Unified 2-page 3D flipping book on ALL devices (phone + desktop)!
  let totalSheets = 0;
  let flipTimer = null;

  const LS_PROMISES = 'appi2027_promises';
  const LS_WISHES = 'appi2027_wishes';

  const overlay = () => document.getElementById('reader-overlay');
  const stage = () => document.getElementById('book-3d-stage');
  const titleEl = () => document.getElementById('reader-title');
  const emojiEl = () => document.getElementById('reader-emoji');
  const indicatorEl = () => document.getElementById('page-indicator');
  const jumpEl = () => document.getElementById('quick-jump');
  const prevBtn = () => document.getElementById('book-prev');
  const nextBtn = () => document.getElementById('book-next');

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  /* ---------- Render Individual Page HTML ---------- */
  function buildCoverHtml(book) {
    if (book.coverClass === 'cover-hug' && window.HugBook) {
      return window.HugBook.buildCoverHtml(book);
    }
    return `
      <div class="reader-cover ${book.coverClass}">
        <div class="rc-emoji">${book.coverEmoji}</div>
        <h3>${book.coverTitle}</h3>
        <p>${book.coverSubtitle}</p>
        <button class="rc-start-btn" data-action="start-book">${book.startBtn}</button>
      </div>
    `;
  }

  function buildEndPageHtml(book) {
    const isAtoZ = book.id === 'atoz';
    return `
      <div class="reader-cover ${book.coverClass}" style="opacity:0.95">
        <div class="rc-emoji">💖</div>
        <h3>${isAtoZ ? 'You are my Dilruba' : 'Always Yours'}</h3>
        <p>Happy New Year 2027, Appi</p>
        <button class="rc-start-btn" data-action="restart-book">↺ Again</button>
      </div>
    `;
  }

  function buildPageHtml(page, pageIndex, book) {
    const numLabel = `${pageIndex + 1} / ${book.pages.length}`;
    let inner = '';

    if (page.type === 'intro' || page.type === 'outro') {
      inner = `
        <div class="page-inner ${page.paper || 'page-paper-cream'}" style="justify-content:center;text-align:center;align-items:center;gap:12px;">
          ${page.badge ? `<span class="twist-badge">${page.badge}</span>` : ''}
          <div style="font-size:3rem;">${page.emoji}</div>
          <h4 class="twist-title" style="font-size:1.5rem;">${page.title}</h4>
          <p style="font-size:1rem;color:#4f2e52;max-width:290px;">${page.body}</p>
          <p style="font-family:var(--font-hindi-hand);font-size:1.08rem;color:#a02050;background:rgba(255,255,255,0.75);padding:10px 14px;border-radius:14px;">${page.hindi}</p>
          <span class="page-num">— ${numLabel} —</span>
        </div>
      `;
    } else if (page.type === 'cup') {
      inner = `
        <div class="page-inner ${page.paper}">
          <div class="twist-header">
            <h4 class="twist-title">${page.title}</h4>
          </div>
          <div class="cup-scene" data-widget="cup">
            <div class="cup-steam" aria-hidden="true">
              <span class="steam-puff">💗</span>
              <span class="steam-puff">~</span>
              <span class="steam-puff">✨</span>
            </div>
            <div class="cup-pull-wrapper">
              <div class="cup-secret-note" role="button" tabindex="0" aria-label="Pull note">
                <span class="pull-tab-top">↑ Pull</span>
                <p class="cup-note-msg">${page.noteTitle}</p>
                <p class="cup-note-hi">${page.noteHindi}</p>
              </div>
              <div class="cute-cup-front">
                <div class="cup-rim"></div>
                <div class="cup-handle"></div>
                <div class="cup-face">
                  <span class="cup-eye"></span>
                  <span class="cup-eye"></span>
                </div>
                <span class="cup-mouth">◡</span>
                <span class="cup-blush blush-l"></span>
                <span class="cup-blush blush-r"></span>
              </div>
              <div class="cup-saucer"></div>
            </div>
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'scratch') {
      inner = `
        <div class="page-inner ${page.paper}" style="align-items:center;justify-content:center;">
          <div class="twist-header">
            <h4 class="twist-title">${page.title}</h4>
          </div>
          <div class="scratch-wrap" data-widget="scratch">
            <div class="scratch-reveal">
              <div class="sr-icon">${page.icon}</div>
              <p>${page.revealText}</p>
            </div>
            <canvas class="scratch-canvas" width="250" height="180"></canvas>
          </div>
          <button class="btn-luxe btn-gold-soft btn-sm" data-action="clear-scratch" style="margin-top:8px;">Reveal</button>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'flap') {
      inner = `
        <div class="page-inner ${page.paper}" style="align-items:center;justify-content:center;">
          <div class="twist-header">
            <h4 class="twist-title">${page.title}</h4>
          </div>
          <div class="flap-scene" data-widget="flap">
            <div class="flap-inside">
              <div style="font-size:2.4rem;margin-bottom:6px;">${page.insideEmoji}</div>
              <p>${page.insideText}</p>
            </div>
            <div class="flap-door" role="button" tabindex="0" aria-label="Open door">
              <span style="font-size:2.2rem;">💌</span>
              <strong style="margin-top:6px;font-family:var(--font-serif);">${page.doorLabel}</strong>
              <span class="door-tab">Open</span>
              <span class="door-knob"></span>
            </div>
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'ribbon') {
      inner = `
        <div class="page-inner ${page.paper}" style="align-items:center;">
          <div class="twist-header">
            <h4 class="twist-title">${page.title}</h4>
          </div>
          <div class="ribbon-scene" data-widget="ribbon">
            <div class="ribbon-slot"></div>
            <div class="ribbon-mask">
              <div class="ribbon-strip">
                <div style="font-size:2rem;margin-bottom:6px;">${page.fortuneEmoji}</div>
                <p>${page.fortuneText}</p>
              </div>
            </div>
            <button class="ribbon-pull-btn" data-action="pull-ribbon">↓ Pull</button>
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'pocket') {
      inner = `
        <div class="page-inner ${page.paper}" style="align-items:center;">
          <div class="twist-header">
            <h4 class="twist-title">${page.title}</h4>
          </div>
          <div class="pocket-scene" data-widget="pocket">
            <div class="pocket-container">
              <span class="pocket-peek-tag">↑ Pull</span>
              <div class="pocket-card" role="button" tabindex="0">
                <div style="font-size:1.9rem;margin-bottom:4px;">${page.cardEmoji}</div>
                <p>${page.cardText}</p>
              </div>
              <div class="pocket-front" role="button" tabindex="0">
                <span style="font-size:2.1rem;">🌟</span>
                <strong style="font-family:var(--font-serif);font-size:1.05rem;">For Appi</strong>
              </div>
            </div>
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'atoz') {
      inner = `
        <div class="page-inner" style="background:${page.bg};padding:14px;">
          <div class="atoz-card">
            <div class="atoz-letter-badge" style="color:${page.color};">${page.letter}</div>
            <div class="atoz-emoji">${page.emoji}</div>
            <span class="atoz-word" style="color:${page.color};">${page.letter} is for ${page.word}</span>
            <p class="atoz-line">${page.line}</p>
          </div>
          <span class="page-num">${page.letter} • ${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'funny') {
      const cardsHtml = page.cards
        .map(c => `<div class="funny-card"><strong>${c.h}</strong><span>${c.b}</span></div>`)
        .join('');
      inner = `
        <div class="page-inner ${page.paper}">
          <h4 class="mem-title">${page.title}</h4>
          <div style="margin-top:6px;">${cardsHtml}</div>
          <span class="page-num">— ${numLabel} —</span>
        </div>
      `;
    } else if (page.type === 'promises') {
      const saved = loadJson(LS_PROMISES, {});
      const listHtml = page.items
        .map(it => {
          const checked = !!saved[it.id];
          return `
            <label class="promise-item ${checked ? 'checked' : ''}">
              <input type="checkbox" data-promise-id="${it.id}" ${checked ? 'checked' : ''} />
              <span>${it.text}</span>
            </label>
          `;
        })
        .join('');
      inner = `
        <div class="page-inner ${page.paper}">
          <h4 class="mem-title">${page.title}</h4>
          <p class="twist-sub" style="text-align:center;margin-bottom:10px;">${page.sub}</p>
          <div class="promise-list">${listHtml}</div>
          <span class="page-num">— ${numLabel} —</span>
        </div>
      `;
    } else if (page.type === 'blessing') {
      inner = `
        <div class="page-inner ${page.paper}" style="justify-content:center;align-items:center;text-align:center;">
          <h4 class="mem-title">${page.title}</h4>
          <p class="twist-sub">${page.sub}</p>
          <div class="blessing-box" data-widget="blessing">
            <span style="font-size:2rem;">✨</span>
            <p class="blessing-text" id="blessing-output">Click button below to reveal your 2027 lucky blessing, Appi!</p>
          </div>
          <button class="btn btn-primary btn-sm" data-action="pick-blessing">🔮 Ek Blessing Nikalo!</button>
          <span class="page-num">— ${numLabel} —</span>
        </div>
      `;
    } else if (page.type === 'wishwriter') {
      inner = `
        <div class="page-inner ${page.paper}">
          <h4 class="mem-title">${page.title}</h4>
          <p class="twist-sub" style="text-align:center;margin-bottom:8px;">${page.sub}</p>
          <div class="wish-form">
            <input type="text" class="wish-input" id="wish-input-field" placeholder="Likh do apni 2027 wish… e.g. Go on a fun trip! ✨" maxlength="100" />
            <button class="btn btn-sunny btn-sm" data-action="add-wish">💛 Save Wish</button>
          </div>
          <div class="saved-wishes" id="saved-wishes-list"></div>
          <span class="page-num">— ${numLabel} —</span>
        </div>
      `;
    } else if (page.type === 'memory') {
      inner = `
        <div class="page-inner ${page.paper || 'page-paper-cream'} memory-page">
          <div class="polaroid-wrap ${page.wide ? 'polaroid-wide' : ''}" style="--tilt:${page.tilt || '0deg'};" data-zoom-src="${page.src}" role="button" tabindex="0" aria-label="View memory">
            <span class="washi-tape" aria-hidden="true"></span>
            <img src="${page.src}" alt="Yaad" class="polaroid-img" loading="lazy" draggable="false" />
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type === 'doodle') {
      const c = page.card || {};
      inner = `
        <div class="page-inner doodle-paper">
          <div class="doodle-card-page">
            ${c.top ? `<p class="dc-text dc-top">${c.top}</p>` : ''}
            <div class="dc-art">${c.svg || ''}</div>
            ${c.bottom ? `<p class="dc-text dc-bottom">${c.bottom}</p>` : ''}
          </div>
          <span class="page-num">${numLabel}</span>
        </div>
      `;
    } else if (page.type && page.type.startsWith('hug-') && window.HugBook) {
      inner = window.HugBook.renderPage(page);
    }

    return inner;
  }

  /* ---------- Build Desktop 3D Flipping Book ---------- */
  function renderDesktopBook(book) {
    const container = stage();
    container.innerHTML = '';

    // Sequence of faces:
    // Sheet 0: Front = Cover, Back = pages[0]
    // Sheet k: Front = pages[2k-1], Back = pages[2k]
    const allFaces = [{ kind: 'cover' }];
    book.pages.forEach((p, idx) => allFaces.push({ kind: 'page', page: p, idx }));
    allFaces.push({ kind: 'end' });
    if (allFaces.length % 2 === 1) allFaces.push({ kind: 'end' });

    totalSheets = allFaces.length / 2;
    for (let s = 0; s < totalSheets; s++) {
      const sheet = document.createElement('div');
      sheet.className = 'book-sheet';
      sheet.dataset.sheet = String(s);

      const frontFaceData = allFaces[s * 2];
      const backFaceData = allFaces[s * 2 + 1];

      const frontEl = document.createElement('div');
      frontEl.className = 'sheet-face sheet-front';
      frontEl.innerHTML = renderFace(frontFaceData, book);
      if (s < totalSheets - 1) {
        const corner = document.createElement('button');
        corner.className = 'page-corner-hint';
        corner.title = 'Next page';
        corner.setAttribute('aria-label', 'Flip to next page');
        corner.addEventListener('click', (e) => {
          e.stopPropagation();
          next();
        });
        frontEl.appendChild(corner);
      }

      const backEl = document.createElement('div');
      backEl.className = 'sheet-face sheet-back';
      backEl.innerHTML = renderFace(backFaceData, book);

      sheet.appendChild(frontEl);
      sheet.appendChild(backEl);
      container.appendChild(sheet);
    }

    applyDesktopFlipState();
    wireAllInteractiveWidgets(container);
  }

  function renderFace(data, book) {
    if (data.kind === 'cover') return buildCoverHtml(book);
    if (data.kind === 'end') return buildEndPageHtml(book);
    return buildPageHtml(data.page, data.idx, book);
  }

  function applyDesktopFlipState(turningIdx = -1) {
    const sheets = stage().querySelectorAll('.book-sheet');
    clearTimeout(flipTimer);

    sheets.forEach((sheet, idx) => {
      const isFlipped = idx < currentSheet;
      sheet.classList.toggle('flipped', isFlipped);
      sheet.classList.toggle('turning', idx === turningIdx);

      if (idx === turningIdx) {
        // Keep the actively turning page floating ABOVE both stacks!
        sheet.style.zIndex = String(totalSheets + 30);
      } else if (isFlipped) {
        sheet.style.zIndex = String(idx + 1);
      } else {
        sheet.style.zIndex = String(totalSheets - idx);
      }
    });

    if (turningIdx >= 0) {
      flipTimer = setTimeout(() => {
        sheets.forEach((sheet, idx) => {
          sheet.classList.remove('turning');
          sheet.style.zIndex = idx < currentSheet ? String(idx + 1) : String(totalSheets - idx);
        });
      }, 860);
    }

    updateControlsUi();
  }

  /* ---------- Build Mobile Single-Page View ---------- */
  function renderMobilePage(book, dir = 'next') {
    const container = stage();
    container.innerHTML = '';
    const card = document.createElement('div');
    card.className = dir === 'prev' ? 'mobile-single-page dir-prev' : 'mobile-single-page';
    if (mobileIndex === 0) {
      card.innerHTML = buildCoverHtml(book);
    } else if (mobileIndex > book.pages.length) {
      card.innerHTML = buildEndPageHtml(book);
    } else {
      card.innerHTML = buildPageHtml(book.pages[mobileIndex - 1], mobileIndex - 1, book);
    }
    container.appendChild(card);
    wireAllInteractiveWidgets(container);
    updateControlsUi();
  }

  /* ---------- Wire Interactive Twists Inside Pages ---------- */
  function wireAllInteractiveWidgets(root) {
    // Wire handmade stitched Hug Book interactive widgets
    window.HugBook?.wireWidgets(root);

    // Tap-to-zoom Polaroid memory photos
    root.querySelectorAll('[data-zoom-src]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const lb = document.getElementById('photo-lightbox');
        const img = document.getElementById('lightbox-img');
        if (lb && img) {
          img.src = el.dataset.zoomSrc;
          lb.classList.remove('hidden');
        }
      });
    });

    // Start / Restart buttons
    root.querySelectorAll('[data-action="start-book"]').forEach(btn => {
      btn.addEventListener('click', () => next());
    });
    root.querySelectorAll('[data-action="restart-book"]').forEach(btn => {
      btn.addEventListener('click', () => goToStart());
    });

    // 1. CUP PULL-OUT (Supports BOTH click AND drag-up!)
    root.querySelectorAll('[data-widget="cup"]').forEach(scene => {
      const note = scene.querySelector('.cup-secret-note');
      const tab = scene.querySelector('.pull-tab-top');
      if (!note) return;

      let startY = 0;
      let dragging = false;
      let pulled = false;

      const setPulled = (val) => {
        pulled = val;
        note.style.transform = '';
        note.classList.toggle('pulled', pulled);
        if (tab) tab.textContent = pulled ? '↓ Back' : '↑ Pull';
        if (pulled) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 50);
        }
      };

      note.addEventListener('pointerdown', (e) => {
        dragging = true;
        startY = e.clientY;
        note.classList.add('dragging');
        note.setPointerCapture?.(e.pointerId);
      });

      note.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const delta = e.clientY - startY;
        const base = pulled ? -48 : 96;
        const nextY = Math.max(-68, Math.min(100, base + delta));
        note.style.transform = `translateY(${nextY}px)`;
      });

      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        note.classList.remove('dragging');
        const delta = e.clientY - startY;
        if (Math.abs(delta) < 10) {
          // Simple click/tap toggles!
          setPulled(!pulled);
        } else if (delta < -35) {
          setPulled(true);
        } else if (delta > 35) {
          setPulled(false);
        } else {
          note.style.transform = '';
        }
      };

      note.addEventListener('pointerup', endDrag);
      note.addEventListener('pointercancel', endDrag);
    });

    // 2. SCRATCH-OFF GOLD CARD
    root.querySelectorAll('[data-widget="scratch"]').forEach(wrap => {
      const canvas = wrap.querySelector('.scratch-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const w = canvas.width;
      const h = canvas.height;
      let revealed = false;

      // Paint metallic gold foil cover
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#ffd166');
      grad.addColorStop(0.35, '#fff3b0');
      grad.addColorStop(0.7, '#f4a226');
      grad.addColorStop(1, '#e09f3e');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Cute sparkles & text on foil
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 24; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#6c3b00';
      ctx.font = 'bold 20px "Playfair Display", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨ Scratch ✨', w / 2, h / 2 + 6);

      let scratching = false;
      const getPos = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - rect.left) / rect.width) * w,
          y: ((e.clientY - rect.top) / rect.height) * h
        };
      };

      const scratchAt = (e) => {
        if (!scratching || revealed) return;
        const p = getPos(e);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 20, 0, Math.PI * 2);
        ctx.fill();
        checkPercent();
      };

      const checkPercent = () => {
        const data = ctx.getImageData(0, 0, w, h).data;
        let clear = 0;
        for (let i = 3; i < data.length; i += 32) {
          if (data[i] < 128) clear++;
        }
        if (clear / (data.length / 32) > 0.38 && !revealed) {
          revealAll();
        }
      };

      const revealAll = () => {
        revealed = true;
        canvas.style.transition = 'opacity 0.5s ease';
        canvas.style.opacity = '0';
        setTimeout(() => (canvas.style.pointerEvents = 'none'), 500);
        window.AppiAudio?.playSparkle();
        window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 60);
        window.showToast?.('🏆 Award Unlocked: Sabse Pyaari Appi!');
      };

      canvas.addEventListener('pointerdown', (e) => {
        scratching = true;
        canvas.setPointerCapture?.(e.pointerId);
        scratchAt(e);
      });
      canvas.addEventListener('pointermove', scratchAt);
      canvas.addEventListener('pointerup', () => (scratching = false));
      canvas.addEventListener('pointercancel', () => (scratching = false));

      const btn = wrap.parentElement?.querySelector('[data-action="clear-scratch"]');
      if (btn) btn.addEventListener('click', revealAll);
    });

    // 3. MINI FLAP / DOOR
    root.querySelectorAll('[data-widget="flap"]').forEach(scene => {
      const door = scene.querySelector('.flap-door');
      if (!door) return;
      door.addEventListener('click', () => {
        const opening = !door.classList.contains('open');
        door.classList.toggle('open', opening);
        if (opening) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 35);
        }
      });
    });

    // 4. PULL-DOWN RIBBON
    root.querySelectorAll('[data-widget="ribbon"]').forEach(scene => {
      const strip = scene.querySelector('.ribbon-strip');
      const btn = scene.querySelector('[data-action="pull-ribbon"]');
      if (!strip || !btn) return;
      btn.addEventListener('click', () => {
        const pulled = strip.classList.toggle('pulled');
        btn.textContent = pulled ? '↑ Close' : '↓ Pull';
        if (pulled) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 36);
        }
      });
    });

    // 5. SIDE POCKET PULL-OUT
    root.querySelectorAll('[data-widget="pocket"]').forEach(scene => {
      const card = scene.querySelector('.pocket-card');
      const front = scene.querySelector('.pocket-front');
      const tag = scene.querySelector('.pocket-peek-tag');
      if (!card || !front) return;
      const toggle = () => {
        const pulled = card.classList.toggle('pulled');
        if (tag) tag.textContent = pulled ? '↓ Back' : '↑ Pull';
        if (pulled) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 40);
        }
      };
      front.addEventListener('click', toggle);
      card.addEventListener('click', toggle);
      if (tag) tag.addEventListener('click', toggle);
    });

    // 6. PROMISE CHECKBOXES (Saved in localStorage)
    root.querySelectorAll('[data-promise-id]').forEach(cb => {
      cb.addEventListener('change', () => {
        const saved = loadJson(LS_PROMISES, {});
        saved[cb.dataset.promiseId] = cb.checked;
        saveJson(LS_PROMISES, saved);
        cb.closest('.promise-item')?.classList.toggle('checked', cb.checked);
        if (cb.checked) {
          window.AppiAudio?.playPop();
          window.showToast?.('🤞 Promise locked for 2027!');
        }
      });
    });

    // 7. RANDOM 2027 BLESSING PICKER
    root.querySelectorAll('[data-action="pick-blessing"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const out = root.querySelector('#blessing-output');
        const list = window.APPI_BLESSINGS || [];
        if (out && list.length) {
          const pick = list[Math.floor(Math.random() * list.length)];
          out.textContent = pick;
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 35);
        }
      });
    });

    // 8. INTERACTIVE WISH WRITER (Saved in localStorage)
    const wishInput = root.querySelector('#wish-input-field');
    const wishList = root.querySelector('#saved-wishes-list');
    const addBtn = root.querySelector('[data-action="add-wish"]');
    if (wishList) {
      const renderWishes = () => {
        const items = loadJson(LS_WISHES, ['2027 mein khoob khushiyan aur success! ✨']);
        wishList.innerHTML = '';
        items.forEach((txt, i) => {
          const row = document.createElement('div');
          row.className = 'saved-wish-item';
          row.innerHTML = `<span>🌟 ${txt}</span><button class="wish-del-btn" aria-label="Delete wish">✕</button>`;
          row.querySelector('.wish-del-btn').addEventListener('click', () => {
            items.splice(i, 1);
            saveJson(LS_WISHES, items);
            renderWishes();
          });
          wishList.appendChild(row);
        });
      };
      renderWishes();
      if (addBtn && wishInput) {
        const submit = () => {
          const val = wishInput.value.trim();
          if (!val) return;
          const items = loadJson(LS_WISHES, ['2027 mein khoob khushiyan aur success! ✨']);
          items.unshift(val);
          saveJson(LS_WISHES, items);
          wishInput.value = '';
          renderWishes();
          window.AppiAudio?.playSparkle();
          window.showToast?.('🌟 Wish saved in Appi’s 2027 diary!');
        };
        addBtn.addEventListener('click', submit);
        wishInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') submit();
        });
      }
    }
  }

  /* ---------- Quick Jump Pills ---------- */
  function buildQuickJump() {
    const j = jumpEl();
    if (!j) return;
    j.innerHTML = '';
  }

  function updateControlsUi() {
    if (!currentBook) return;
    prevBtn().disabled = currentSheet <= 0;
    nextBtn().disabled = currentSheet >= totalSheets;
    if (currentSheet === 0) indicatorEl().textContent = 'Cover';
    else if (currentSheet >= totalSheets) indicatorEl().textContent = 'The End';
    else indicatorEl().textContent = `${currentSheet} / ${totalSheets - 1}`;
  }

  /* ---------- Navigation Actions (Unified 3D Flip Everywhere!) ---------- */
  function next() {
    if (!currentBook || currentSheet >= totalSheets) return;
    const turning = currentSheet;
    currentSheet++;
    window.AppiAudio?.playPageFlip();
    applyDesktopFlipState(turning);
  }

  function prev() {
    if (!currentBook || currentSheet <= 0) return;
    currentSheet--;
    window.AppiAudio?.playPageFlip();
    applyDesktopFlipState(currentSheet);
  }

  function goToStart() {
    if (!currentBook) return;
    window.AppiAudio?.playPageFlip();
    currentSheet = 0;
    applyDesktopFlipState(0);
  }

  function openBook(bookId) {
    const book = window.APPI_BOOKS?.[bookId];
    if (!book) return;
    currentBook = book;
    currentSheet = 0;

    titleEl().textContent = book.title;
    emojiEl().textContent = book.emoji;
    overlay().classList.remove('hidden');
    document.body.style.overflow = 'hidden';

    buildQuickJump(book);
    renderDesktopBook(book);

    // Smoothly auto-open the front cover so Appi sees BOTH pages right away!
    setTimeout(() => {
      if (currentBook === book && currentSheet === 0) {
        next();
      }
    }, 280);
  }

  function closeBook() {
    overlay().classList.add('hidden');
    document.body.style.overflow = '';
    currentBook = null;
  }

  function init() {
    prevBtn()?.addEventListener('click', prev);
    nextBtn()?.addEventListener('click', next);
    document.getElementById('close-reader-btn')?.addEventListener('click', closeBook);
    document.getElementById('reader-backdrop')?.addEventListener('click', closeBook);

    document.querySelectorAll('.switch-chip').forEach(chip => {
      chip.addEventListener('click', () => openBook(chip.dataset.switch));
    });

    window.addEventListener('keydown', (e) => {
      if (!currentBook) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'Escape') closeBook();
    });

    // Phone touch-swipe gestures to flip pages smoothly with your thumb!
    const readerStage = document.getElementById('reader-stage');
    if (readerStage) {
      let sx = 0;
      let sy = 0;
      let skipSwipe = false;

      readerStage.addEventListener(
        'touchstart',
        (e) => {
          skipSwipe = !!e.target.closest('.scratch-canvas, .cup-secret-note, .hb-mirror-pane, input, button');
          const t = e.changedTouches[0];
          sx = t.clientX;
          sy = t.clientY;
        },
        { passive: true }
      );

      readerStage.addEventListener(
        'touchend',
        (e) => {
          if (skipSwipe || !currentBook) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - sx;
          const dy = t.clientY - sy;
          if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (dx < 0) next();
            else prev();
          }
        },
        { passive: true }
      );
    }
  }

  return { init, openBook, closeBook, next, prev };
})();
