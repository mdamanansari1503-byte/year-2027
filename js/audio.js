/* =========================================================================
   Audio Engine: Sound Effects + Hindi Song Player
   Upgraded Built-in Lush Raag Yaman Flute & Piano Melody Fallback
   ========================================================================= */

window.AppiAudio = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let isMusicPlaying = false;
  let useCustomAudio = true;
  let melodyTimer = null;
  let noteStep = 0;

  // Romantic, nostalgic Raag Yaman / Bollywood-style melody (Hz + duration sec)
  const MELODY_SEQ = [
    { f: 493.88, d: 0.48 }, // B4
    { f: 523.25, d: 0.48 }, // C5
    { f: 587.33, d: 0.52 }, // D5
    { f: 659.25, d: 0.85 }, // E5
    { f: 739.99, d: 0.52 }, // F#5
    { f: 783.99, d: 0.92 }, // G5
    { f: 659.25, d: 0.48 }, // E5
    { f: 587.33, d: 0.65 }, // D5
    { f: 523.25, d: 0.95 }, // C5
    { f: 0, d: 0.32 },
    { f: 659.25, d: 0.46 }, // E5
    { f: 783.99, d: 0.50 }, // G5
    { f: 880.00, d: 0.82 }, // A5
    { f: 783.99, d: 0.52 }, // G5
    { f: 739.99, d: 0.52 }, // F#5
    { f: 659.25, d: 0.62 }, // E5
    { f: 587.33, d: 0.52 }, // D5
    { f: 493.88, d: 0.55 }, // B4
    { f: 523.25, d: 1.15 }, // C5
    { f: 0, d: 0.45 }
  ];

  // Warm soft chord arpeggio notes (C major / Em / Am / G7 feel)
  const CHORD_NOTES = [261.63, 329.63, 392.0, 293.66, 369.99, 440.0, 246.94, 329.63, 392.0];

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function playNoiseRustle(duration = 0.22, volume = 0.12, freq = 1000) {
    if (!sfxEnabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const len = Math.floor(ac.sampleRate * duration);
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    const gain = ac.createGain();
    gain.gain.value = volume;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start();
  }

  function playChime(freq = 880, dur = 0.42, vol = 0.08) {
    if (!sfxEnabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    const now = ac.currentTime;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playPageFlip() { playNoiseRustle(0.22, 0.12, 1300); }
  function playScrollUnroll() {
    playNoiseRustle(0.6, 0.1, 700);
    setTimeout(() => playChime(587.33, 0.4, 0.07), 180);
    setTimeout(() => playChime(783.99, 0.55, 0.07), 380);
  }
  function playSparkle() {
    [659.25, 783.99, 987.77, 1318.5].forEach((f, i) => setTimeout(() => playChime(f, 0.35, 0.07), i * 65));
  }
  function playPop() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => setTimeout(() => playChime(f, 0.42, 0.09), i * 70));
  }

  /* Soft expressive flute/bansuri-inspired note with gentle vibrato */
  function playFluteNote(ac, freq, dur) {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const vib = ac.createOscillator();
    const vibGain = ac.createGain();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    // Gentle soulful vibrato
    vib.type = 'sine';
    vib.frequency.value = 5.2;
    vibGain.gain.value = freq * 0.008;
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    // Warm lowpass so it sounds soft & silky like a flute
    filter.type = 'lowpass';
    filter.frequency.value = 1850;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.072, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.052, now + dur * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    vib.start(now);
    osc.stop(now + dur * 1.5);
    vib.stop(now + dur * 1.5);
  }

  function playSoftPiano(ac, freq) {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 1.5);
  }

  function scheduleNext() {
    if (!isMusicPlaying || useCustomAudio) return;
    const ac = ensureCtx();
    if (!ac) return;

    const item = MELODY_SEQ[noteStep % MELODY_SEQ.length];
    if (item.f > 0) playFluteNote(ac, item.f, item.d);

    // Gentle accompaniment chord pluck
    const chord = CHORD_NOTES[noteStep % CHORD_NOTES.length];
    playSoftPiano(ac, chord * 0.5);
    if (noteStep % 2 === 0) {
      setTimeout(() => {
        if (isMusicPlaying && !useCustomAudio) playSoftPiano(ac, chord);
      }, 210);
    }

    noteStep++;
    melodyTimer = setTimeout(scheduleNext, item.d * 1000);
  }

  const audioEl = () => document.getElementById('custom-audio');

  function setUiPlaying(playing) {
    document.getElementById('vinyl-disc')?.classList.toggle('spinning', playing);
    document.getElementById('dock-vinyl')?.classList.toggle('spinning', playing);
    document.getElementById('eq-bars')?.classList.toggle('playing', playing);
    document.getElementById('sp-live-eq')?.classList.toggle('playing', playing);
    document.getElementById('spotify-card')?.classList.toggle('playing', playing);
    const spBtn = document.getElementById('sp-play-btn');
    if (spBtn) spBtn.textContent = playing ? '⏸' : '▶';
  }

  function tryDefaultLocalSong() {
    const el = audioEl();
    if (!el) return;
    if (!el.getAttribute('src')) {
      el.src = 'music/song.mp3';
    }
    el.addEventListener(
      'canplay',
      () => {
        if (!el.dataset.userPicked) {
          useCustomAudio = true;
          const t = document.getElementById('music-title');
          const s = document.getElementById('music-subtitle');
          if (t) t.textContent = 'For Appi';
          if (s) s.textContent = 'Hindi Song';
        }
      },
      { once: true }
    );
    el.addEventListener(
      'error',
      () => { if (!el.dataset.userPicked) useCustomAudio = false; },
      { once: true }
    );
  }

  function loadUserSong(file) {
    const el = audioEl();
    if (!el || !file) return;
    stopMusic();
    el.src = URL.createObjectURL(file);
    el.dataset.userPicked = '1';
    useCustomAudio = true;
    const t = document.getElementById('music-title');
    const s = document.getElementById('music-subtitle');
    if (t) t.textContent = file.name.replace(/\.[^/.]+$/, '').slice(0, 26);
    if (s) s.textContent = 'Your chosen Hindi song 💖';
    playMusic();
  }

  function playMusic() {
    isMusicPlaying = true;
    setUiPlaying(true);
    const el = audioEl();
    if (useCustomAudio && el && el.src) {
      el.volume = 0.8;
      el.play().catch(() => {
        useCustomAudio = false;
        clearTimeout(melodyTimer);
        scheduleNext();
      });
    } else {
      clearTimeout(melodyTimer);
      scheduleNext();
    }
  }

  function stopMusic() {
    isMusicPlaying = false;
    setUiPlaying(false);
    clearTimeout(melodyTimer);
    audioEl()?.pause();
  }

  function toggleMusic() {
    if (isMusicPlaying) { stopMusic(); return false; }
    playMusic(); return true;
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    const icon = document.getElementById('sound-icon');
    if (icon) icon.textContent = sfxEnabled ? '🔊' : '🔇';
    return sfxEnabled;
  }

  return {
    playPageFlip, playScrollUnroll, playSparkle, playPop,
    toggleMusic, playMusic, stopMusic, loadUserSong, tryDefaultLocalSong, toggleSfx,
    isPlaying: () => isMusicPlaying
  };
})();
