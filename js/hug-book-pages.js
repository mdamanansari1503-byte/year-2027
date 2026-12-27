/* =========================================================================
   Jadu Ki Kitab — Handmade Stitched "When you need a hug" Mini-Book Pages
   Includes interactive Bear Hug, Orange Pocket, Polka-Dot Mug Tea-Bag Pull,
   Cloud-to-Sun Reveal, Pink Envelope Mail & Pull-Down Mirror Photo Reveal!
   ========================================================================= */

window.HugBook = (function () {
  const BEAR_SVG = (hugMode = false) => `
    <svg viewBox="0 0 140 132" class="hb-svg ${hugMode ? 'hb-bear-hug' : ''}">
      <g stroke="#4a2c18" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <!-- Ears -->
        <circle cx="48" cy="30" r="11" fill="#d99f62"/>
        <circle cx="48" cy="30" r="5" fill="#f3c6a5" stroke="none"/>
        <circle cx="92" cy="30" r="11" fill="#d99f62"/>
        <circle cx="92" cy="30" r="5" fill="#f3c6a5" stroke="none"/>
        <!-- Arms wide open for a hug! -->
        <path d="M46 66C30 56 18 52 14 60c-3 6 4 14 14 16l18 4z" fill="#d99f62"/>
        <path d="M94 66c16-10 28-14 32-6 3 6-4 14-14 16l-18 4z" fill="#d99f62"/>
        <!-- Legs -->
        <ellipse cx="54" cy="108" rx="11" ry="13" fill="#d99f62"/>
        <ellipse cx="86" cy="108" rx="11" ry="13" fill="#d99f62"/>
        <!-- Body -->
        <ellipse cx="70" cy="84" rx="28" ry="26" fill="#d99f62"/>
        <ellipse cx="70" cy="86" rx="16" ry="15" fill="#f7dfc4" stroke="none"/>
        <!-- Head -->
        <ellipse cx="70" cy="48" rx="28" ry="24" fill="#d99f62"/>
        <ellipse cx="70" cy="54" rx="12" ry="9" fill="#f7dfc4" stroke="none"/>
        <!-- Happy Eyes & Smile -->
        <path d="M56 44q4-5 8 0" fill="none" stroke-width="2.4"/>
        <path d="M76 44q4-5 8 0" fill="none" stroke-width="2.4"/>
        <circle cx="70" cy="51" r="3" fill="#4a2c18" stroke="none"/>
        <path d="M64 56q6 5 12 0" fill="none" stroke-width="2"/>
        <!-- Rosy Cheeks -->
        <ellipse cx="50" cy="53" rx="5" ry="2.8" fill="#f29cb0" stroke="none" opacity="0.8"/>
        <ellipse cx="90" cy="53" rx="5" ry="2.8" fill="#f29cb0" stroke="none" opacity="0.8"/>
      </g>
      <path d="M24 30c0-5 7-6 7 0 0 5-7 9-7 9s-7-4-7-9c0-6 7-5 7 0z" fill="#7c56a6" opacity="0.85"/>
      <path d="M114 26c0-4 6-5 6 0 0 4-6 8-6 8s-6-4-6-8c0-5 6-4 6 0z" fill="#7c56a6" opacity="0.85"/>
      <path d="M108 100c0-4 5-5 5 0 0 4-5 7-5 7s-5-3-5-7c0-5 5-4 5 0z" fill="#e65c8a" opacity="0.9"/>
    </svg>`;

  function buildCoverHtml(book) {
    return `
      <div class="hb-page stitch-purple hb-cover">
        <div class="hb-stitch-box">
          <p class="hb-hand hb-lg" style="color:#3e2759;">when you<br/>need a hug</p>
          <div class="hb-art">${BEAR_SVG(false)}</div>
          <p class="hb-hand hb-md" style="color:#4b306b;">open me</p>
          <button class="hb-pill-btn" data-action="start-book">${book.startBtn || 'Open →'}</button>
        </div>
      </div>
    `;
  }

  function renderPage(page) {
    const cls = `hb-page ${page.bg || 'stitch-purple'}`;
    switch (page.type) {
      /* --- SPREAD 1: Big Long Hug --- */
      case 'hug-text-bear':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <p class="hb-hand hb-lg" style="color:#3e2759;">Give you<br/>a big,</p>
              <div style="font-size:2rem;margin-top:8px;">💜✨</div>
            </div>
          </div>`;
      case 'hug-popup-bear':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center" data-widget="hug-bear">
              <div class="hb-popup-bear" role="button" tabindex="0" aria-label="Tap for a big hug">
                ${BEAR_SVG(true)}
              </div>
              <p class="hb-hand hb-lg" style="color:#3e2759;">long hug</p>
            </div>
          </div>`;

      /* --- SPREAD 2: It's gonna be okay + Band-aid & flowers --- */
      case 'hug-okay':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <p class="hb-hand hb-lg" style="color:#4a2330;">It’s<br/>gonna<br/>be okay</p>
              <p class="hb-hand hb-sm" style="color:#8a435a;margin-top:6px;">really</p>
            </div>
          </div>`;
      case 'hug-bandaid':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <svg viewBox="0 0 140 150" class="hb-svg">
                <!-- Cute Little Bouquet Above Band-Aid -->
                <g stroke="#4a2c24" stroke-width="2" stroke-linecap="round">
                  <path d="M54 88l-8-38" stroke="#5b9661" stroke-width="2.6"/>
                  <path d="M70 86l2-44" stroke="#5b9661" stroke-width="2.6"/>
                  <path d="M88 88l12-34" stroke="#5b9661" stroke-width="2.6"/>
                  <!-- Red flower -->
                  <circle cx="44" cy="46" r="10" fill="#e6536b"/>
                  <circle cx="44" cy="46" r="4" fill="#ffd94a" stroke="none"/>
                  <!-- Yellow daisy -->
                  <circle cx="72" cy="36" r="12" fill="#ffe156"/>
                  <circle cx="72" cy="36" r="4.5" fill="#f08a24" stroke="none"/>
                  <!-- Blue flower -->
                  <circle cx="102" cy="52" r="10" fill="#6cc0f0"/>
                  <circle cx="102" cy="52" r="4" fill="#fff8d6" stroke="none"/>
                </g>
                <!-- Smiling Band-Aid! -->
                <g transform="rotate(14 70 108)">
                  <rect x="22" y="88" width="96" height="40" rx="18" fill="#f5d5b0" stroke="#4a2c24" stroke-width="2.4"/>
                  <rect x="52" y="88" width="36" height="40" fill="#fbe8d0" stroke="#4a2c24" stroke-width="2"/>
                  <circle cx="63" cy="105" r="2.2" fill="#4a2c24"/><circle cx="77" cy="105" r="2.2" fill="#4a2c24"/>
                  <path d="M64 113q6 4 12 0" fill="none" stroke="#4a2c24" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="34" cy="100" r="2" fill="#d4aa7d"/><circle cx="42" cy="116" r="2" fill="#d4aa7d"/>
                  <circle cx="98" cy="100" r="2" fill="#d4aa7d"/><circle cx="106" cy="116" r="2" fill="#d4aa7d"/>
                </g>
              </svg>
            </div>
          </div>`;

      /* --- SPREAD 3: Sunny Yellow "YOU ARE" Web --- */
      case 'hug-youare-left':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-youare-box">
              <span class="ya-word" style="top:14%;left:8%;">strong</span>
              <span class="ya-word" style="top:28%;left:34%;">magical</span>
              <span class="ya-word" style="top:46%;left:6%;">kind</span>
              <span class="ya-word" style="top:68%;left:10%;">amazing</span>
              <span class="ya-word" style="bottom:8%;left:34%;">enough</span>
              <div class="ya-badge ya-badge-l" data-widget="youare">YOU</div>
              <span class="ya-heart" style="top:10%;right:14%;">♡</span>
              <span class="ya-heart" style="bottom:20%;left:22%;">♡</span>
            </div>
          </div>`;
      case 'hug-youare-right':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-youare-box">
              <span class="ya-word" style="top:10%;left:14%;">wonderful</span>
              <span class="ya-word" style="top:26%;right:8%;">awesome</span>
              <span class="ya-word" style="top:48%;right:10%;">special</span>
              <span class="ya-word" style="bottom:22%;left:18%;">loved</span>
              <span class="ya-word" style="bottom:8%;right:12%;">worthy</span>
              <div class="ya-badge ya-badge-r" data-widget="youare">ARE</div>
              <span class="ya-heart" style="top:38%;left:18%;">♡</span>
              <span class="ya-heart" style="bottom:14%;left:46%;">♡</span>
            </div>
          </div>`;

      /* --- SPREAD 4: Cute Chick + Orange Pull-Out Pocket --- */
      case 'hug-chick':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <svg viewBox="0 0 140 150" class="hb-svg">
                <g stroke="#5c3a10" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                  <!-- Legs -->
                  <path d="M58 118l-4 16m4-16l6 14M82 118l-2 16m2-16l8 12" fill="none" stroke="#c96f18" stroke-width="3"/>
                  <!-- Body -->
                  <ellipse cx="70" cy="80" rx="38" ry="42" fill="#ffe27a"/>
                  <!-- Cute crest tuft -->
                  <path d="M62 40c2-12 8-12 10-2 2-10 10-8 8 4" fill="#ffe27a"/>
                  <!-- Tiny fluttering wings -->
                  <path d="M32 78c-10 8-8 22 4 22" fill="#ffd24c"/>
                  <path d="M108 78c10 8 8 22-4 22" fill="#ffd24c"/>
                  <!-- Happy winking eyes -->
                  <path d="M52 68q5-6 10 0" fill="none" stroke-width="2.4"/>
                  <path d="M78 68q5-6 10 0" fill="none" stroke-width="2.4"/>
                  <!-- Little beak -->
                  <path d="M64 76l6 10 6-10z" fill="#f7941d"/>
                  <!-- Rosy cheeks -->
                  <ellipse cx="48" cy="78" rx="6" ry="3.2" fill="#ff9eb5" stroke="none" opacity="0.75"/>
                  <ellipse cx="92" cy="78" rx="6" ry="3.2" fill="#ff9eb5" stroke="none" opacity="0.75"/>
                </g>
              </svg>
            </div>
          </div>`;
      case 'hug-pocket':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <div class="hb-pocket-wrap" data-widget="hb-pocket">
                <div class="hb-pocket-note" role="button" tabindex="0">
                  <span class="hb-heart-tab">❤</span>
                  <p>${page.note || 'You are loved!'}</p>
                </div>
                <div class="hb-orange-pocket" role="button" tabindex="0">
                  <div class="hb-pocket-notch"></div>
                </div>
              </div>
            </div>
          </div>`;

      /* --- SPREAD 5: Please take care + Cat + Red Polka-Dot Mug Tea-Bag Pull --- */
      case 'hug-cat':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box" style="justify-content:space-between;align-items:center;padding-bottom:0;">
              <p class="hb-hand hb-md" style="color:#4a2330;margin-top:16px;">Please take<br/>care of yourself.</p>
              <svg viewBox="0 0 140 82" class="hb-svg" style="max-height:84px;margin-bottom:-4px;">
                <g stroke="#5c3518" stroke-width="2.4" stroke-linejoin="round">
                  <!-- Orange kitty peeking up! -->
                  <path d="M26 82c0-26 12-40 44-40s44 14 44 40z" fill="#f7a84b"/>
                  <path d="M30 50l-6-28 24 14z" fill="#f7a84b"/>
                  <path d="M32 45l-3-14 13 8z" fill="#f9c2c2" stroke="none"/>
                  <path d="M110 50l6-28-24 14z" fill="#f7a84b"/>
                  <path d="M108 45l3-14-13 8z" fill="#f9c2c2" stroke="none"/>
                  <!-- Stripes -->
                  <path d="M62 43v10M70 42v12M78 43v10" stroke="#c96f18" stroke-width="3" stroke-linecap="round"/>
                  <!-- Eyes -->
                  <circle cx="52" cy="64" r="3.4" fill="#3a2010" stroke="none"/>
                  <circle cx="88" cy="64" r="3.4" fill="#3a2010" stroke="none"/>
                  <path d="M66 72l4 4 4-4" fill="none" stroke-width="2" stroke-linecap="round"/>
                </g>
              </svg>
            </div>
          </div>`;
      case 'hug-mug':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <div class="hb-mug-wrap" data-widget="hb-mug">
                <div class="hb-mug-note" role="button" tabindex="0">
                  <p>${page.note || 'You are my sweetest cup of warmth!'}</p>
                </div>
                <div class="hb-teabag-tag" role="button" tabindex="0" aria-label="Pull tea bag">
                  <span class="tb-string"></span>
                  <span class="tb-card">✿</span>
                </div>
                <svg viewBox="0 0 140 116" class="hb-svg hb-mug-svg">
                  <!-- Handle -->
                  <path d="M98 46c22 0 24 38-2 38" fill="none" stroke="#d93b48" stroke-width="11" stroke-linecap="round"/>
                  <!-- Mug body -->
                  <rect x="22" y="34" width="78" height="68" rx="18" fill="#e0434f" stroke="#7d1f28" stroke-width="2.4"/>
                  <!-- Coffee top rim -->
                  <ellipse cx="61" cy="34" rx="38" ry="10" fill="#a66838" stroke="#fffdf9" stroke-width="4"/>
                  <!-- Cute white polka dots -->
                  <circle cx="38" cy="58" r="4" fill="#fff5f5" opacity="0.9"/>
                  <circle cx="62" cy="50" r="3.6" fill="#fff5f5" opacity="0.9"/>
                  <circle cx="84" cy="60" r="4" fill="#fff5f5" opacity="0.9"/>
                  <circle cx="44" cy="80" r="3.6" fill="#fff5f5" opacity="0.9"/>
                  <circle cx="68" cy="76" r="4.2" fill="#fff5f5" opacity="0.9"/>
                  <circle cx="88" cy="84" r="3.2" fill="#fff5f5" opacity="0.9"/>
                </svg>
              </div>
            </div>
          </div>`;

      /* --- SPREAD 6: Raining now + Cloud & Sun Reveal --- */
      case 'hug-rain-text':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <p class="hb-hand hb-md" style="color:#1e4054;line-height:1.45;">
                It may be<br/><strong>raining now</strong><br/>but the sun<br/>always<br/>comes out
              </p>
              <div style="font-size:1.3rem;margin-top:6px;">🌧️ → ☀️</div>
            </div>
          </div>`;
      case 'hug-cloud-sun':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <div class="hb-cloud-scene" data-widget="hb-cloud" role="button" tabindex="0" aria-label="Move cloud to reveal sun">
                <div class="hb-sun-reveal">
                  <svg viewBox="0 0 110 110" class="hb-svg" style="max-width:96px;">
                    <g stroke="#f0a500" stroke-width="4" stroke-linecap="round">
                      <path d="M55 8v12M55 90v12M8 55h12M90 55h12M22 22l9 9M79 79l9 9M88 22l-9 9M31 79l-9 9"/>
                    </g>
                    <circle cx="55" cy="55" r="28" fill="#ffd84d" stroke="#e09a00" stroke-width="2.4"/>
                    <circle cx="46" cy="51" r="2.6" fill="#4a3100"/><circle cx="64" cy="51" r="2.6" fill="#4a3100"/>
                    <path d="M44 62q11 9 22 0" fill="none" stroke="#4a3100" stroke-width="2.4" stroke-linecap="round"/>
                  </svg>
                </div>
                <div class="hb-cloud-cover">
                  <svg viewBox="0 0 140 90" class="hb-svg" style="max-width:126px;">
                    <path d="M30 68c-14 0-20-16-8-24-2-18 16-28 32-18 10-16 36-14 40 6 16-2 24 14 14 26 2 8-4 10-12 10H30z" fill="#fff5f7" stroke="#b5949e" stroke-width="2.4"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>`;

      /* --- SPREAD 7: You've got a mail + Interactive Pink Envelope --- */
      case 'hug-mail-bear':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center" style="gap:6px;">
              <p class="hb-hand hb-md" style="color:#22424a;">You’ve got<br/>a mail</p>
              <svg viewBox="0 0 140 120" class="hb-svg" style="max-height:110px;">
                <g stroke="#3d2c28" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <!-- White bear waving mail -->
                  <circle cx="42" cy="40" r="9" fill="#fdf6f0"/>
                  <circle cx="72" cy="36" r="9" fill="#fdf6f0"/>
                  <path d="M42 110c-4-20-2-44 10-54 12-10 34-8 38 14l4 40" fill="#fdf6f0"/>
                  <circle cx="58" cy="52" r="20" fill="#fdf6f0"/>
                  <circle cx="52" cy="50" r="2" fill="#3d2c28" stroke="none"/><circle cx="66" cy="49" r="2" fill="#3d2c28" stroke="none"/>
                  <path d="M55 56q4 3 8 0" fill="none"/>
                  <!-- Pink letter held high -->
                  <g transform="rotate(-14 98 30)">
                    <rect x="76" y="14" width="44" height="30" rx="4" fill="#ff9ebb" stroke="#7d2945" stroke-width="2"/>
                    <path d="M76 14l22 18 22-18" fill="none" stroke="#7d2945" stroke-width="2"/>
                    <circle cx="98" cy="30" r="3.6" fill="#e63956" stroke="none"/>
                  </g>
                </g>
              </svg>
            </div>
          </div>`;
      case 'hug-envelope':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <div class="hb-env-wrap" data-widget="hb-envelope" role="button" tabindex="0" aria-label="Open mail">
                <div class="hb-env-letter">
                  <p>${page.note || 'Happy New Year 2027, Appi!'}</p>
                </div>
                <div class="hb-env-body"></div>
                <div class="hb-env-flap"></div>
                <span class="hb-env-seal">❤</span>
              </div>
            </div>
          </div>`;

      /* --- SPREAD 8: I Hope You Smiled Today (Frog) + PULL-DOWN MIRROR PHOTO REVEAL! --- */
      case 'hug-frog':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box" style="justify-content:space-between;align-items:center;padding-bottom:0;">
              <div style="margin-top:8px;">
                <p class="hb-hand hb-md" style="color:#3d2f0a;line-height:1.22;">I HOPE YOU<br/>SMILED TODAY</p>
                <p class="hb-hand hb-xs" style="color:#664e12;margin-top:6px;">If not, do it now<br/>and look in the mirror</p>
              </div>
              <svg viewBox="0 0 140 76" class="hb-svg" style="max-height:76px;margin-bottom:-4px;">
                <g stroke="#2c4a2e" stroke-width="2.2">
                  <!-- Frog eyes bumping up -->
                  <circle cx="42" cy="28" r="16" fill="#d9efd6"/>
                  <circle cx="98" cy="28" r="16" fill="#d9efd6"/>
                  <!-- Face -->
                  <path d="M18 76c0-26 20-44 52-44s52 18 52 44z" fill="#d9efd6"/>
                  <circle cx="42" cy="26" r="4.5" fill="#2c4a2e" stroke="none"/>
                  <circle cx="98" cy="26" r="4.5" fill="#2c4a2e" stroke="none"/>
                  <ellipse cx="34" cy="48" rx="6" ry="3" fill="#ff9eb5" stroke="none" opacity="0.65"/>
                  <ellipse cx="106" cy="48" rx="6" ry="3" fill="#ff9eb5" stroke="none" opacity="0.65"/>
                  <path d="M56 54q14 10 28 0" fill="none" stroke-width="2.2" stroke-linecap="round"/>
                </g>
              </svg>
            </div>
          </div>`;
      case 'hug-mirror':
        return `
          <div class="${cls}">
            <div class="hb-stitch-box hb-center">
              <div class="hb-mirror-frame" data-widget="hb-mirror">
                <!-- Appi's Real Photo Revealed Inside the Pink Frame! -->
                <img src="${page.photo || 'images/appi.jpg'}" alt="Appi" class="hb-mirror-photo" draggable="false" />
                <span class="hb-mirror-caption">Sabse Pyaari ✨</span>
                <!-- Glossy Sliding Mirror Pane (Drag DOWN or Tap to Reveal Photo!) -->
                <div class="hb-mirror-pane" role="button" tabindex="0" aria-label="Slide down mirror frame">
                  <div class="mirror-sheen"></div>
                  <span class="mirror-pull-tab">↓</span>
                </div>
              </div>
            </div>
          </div>`;

      default:
        return '';
    }
  }

  function wireWidgets(root) {
    // 1. Pop-up Bear Hug
    root.querySelectorAll('[data-widget="hug-bear"]').forEach(box => {
      const bear = box.querySelector('.hb-popup-bear');
      if (!bear) return;
      bear.addEventListener('click', () => {
        bear.classList.remove('hugging');
        void bear.offsetWidth;
        bear.classList.add('hugging');
        window.AppiAudio?.playSparkle();
        window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 36);
      });
    });

    // 2. YOU ARE glow toggle
    root.querySelectorAll('[data-widget="youare"]').forEach(badge => {
      badge.addEventListener('click', () => {
        const spread = badge.closest('.book-3d-stage');
        spread?.querySelectorAll('.ya-word').forEach(w => w.classList.toggle('glow'));
        window.AppiAudio?.playSparkle();
      });
    });

    // 3. Orange Pocket Pull-Out
    root.querySelectorAll('[data-widget="hb-pocket"]').forEach(wrap => {
      const note = wrap.querySelector('.hb-pocket-note');
      const front = wrap.querySelector('.hb-orange-pocket');
      const toggle = () => {
        const pulled = note?.classList.toggle('pulled');
        if (pulled) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 32);
        }
      };
      note?.addEventListener('click', toggle);
      front?.addEventListener('click', toggle);
    });

    // 4. Red Polka-Dot Mug Tea-Bag Pull
    root.querySelectorAll('[data-widget="hb-mug"]').forEach(wrap => {
      const note = wrap.querySelector('.hb-mug-note');
      const tag = wrap.querySelector('.hb-teabag-tag');
      const toggle = () => {
        const pulled = wrap.classList.toggle('pulled');
        if (pulled) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 36);
        }
      };
      tag?.addEventListener('click', toggle);
      note?.addEventListener('click', toggle);
    });

    // 5. Cloud-to-Sun Reveal
    root.querySelectorAll('[data-widget="hb-cloud"]').forEach(scene => {
      scene.addEventListener('click', () => {
        const sunny = scene.classList.toggle('sunny');
        if (sunny) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 30);
        }
      });
    });

    // 6. Pink Envelope Mail Pull
    root.querySelectorAll('[data-widget="hb-envelope"]').forEach(env => {
      env.addEventListener('click', () => {
        const opened = env.classList.toggle('open');
        if (opened) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 38);
        }
      });
    });

    // 7. SLIDE-DOWN MIRROR FRAME REVEALING APPI'S REAL PHOTO!
    root.querySelectorAll('[data-widget="hb-mirror"]').forEach(frame => {
      const pane = frame.querySelector('.hb-mirror-pane');
      if (!pane) return;
      let startY = 0;
      let dragging = false;
      let revealed = false;

      const setRevealed = (val) => {
        revealed = val;
        pane.style.transform = '';
        frame.classList.toggle('revealed', revealed);
        if (revealed) {
          window.AppiAudio?.playSparkle();
          window.AppiEffects?.confettiBurst(window.innerWidth / 2, window.innerHeight / 2, 65);
        }
      };

      pane.addEventListener('pointerdown', (e) => {
        dragging = true;
        startY = e.clientY;
        pane.classList.add('dragging');
        pane.setPointerCapture?.(e.pointerId);
      });
      pane.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dy = Math.max(0, e.clientY - startY);
        pane.style.transform = `translateY(${dy}px)`;
      });
      const endDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        pane.classList.remove('dragging');
        const dy = e.clientY - startY;
        if (Math.abs(dy) < 12) setRevealed(!revealed);
        else if (dy > 28) setRevealed(true);
        else setRevealed(false);
      };
      pane.addEventListener('pointerup', endDrag);
      pane.addEventListener('pointercancel', endDrag);

      // Tapping the revealed photo gently brings the mirror back if she wants to replay it
      frame.querySelector('.hb-mirror-photo')?.addEventListener('click', () => {
        if (revealed) setRevealed(false);
      });
    });
  }

  return { buildCoverHtml, renderPage, wireWidgets };
})();
