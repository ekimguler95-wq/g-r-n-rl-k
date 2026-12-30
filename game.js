(() => {
  'use strict';

  /* =========================================================
     1. LIGHT CHEERFUL MUSIC & SOFT SFX (Web Audio API)
        NO VOICEOVER / NO SPEECH SYNTHESIS
     ========================================================= */
  const SoundEngine = {
    ctx: null,
    musicEnabled: true,
    isPlayingMusic: false,
    loopTimer: null,
    stepIdx: 0,
    masterGain: null,
    musicGain: null,

    // Gentle C-major pentatonic music-box melody (playful & soft for ages 3-6)
    melody: [
      523.25, 0, 659.25, 587.33, 523.25, 0, 392.00, 0,
      440.00, 523.25, 659.25, 0, 587.33, 0, 0, 0,
      659.25, 0, 783.99, 659.25, 587.33, 0, 523.25, 0,
      440.00, 392.00, 523.25, 0, 523.25, 0, 0, 0
    ],
    bass: [
      261.63, 0, 0, 0, 196.00, 0, 0, 0,
      220.00, 0, 0, 0, 196.00, 0, 0, 0,
      261.63, 0, 0, 0, 196.00, 0, 0, 0,
      174.61, 0, 196.00, 0, 261.63, 0, 0, 0
    ],

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.8;
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value = 0.14; // Very gentle background volume
        this.musicGain.connect(this.masterGain);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    playTone(freq, duration, type, volume, targetGain, delay = 0) {
      const ctx = this.ensureContext();
      if (!ctx || freq <= 0) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(volume, now + 0.025);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(env);
      env.connect(targetGain);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    },

    startMusic() {
      if (!this.musicEnabled) return;
      const ctx = this.ensureContext();
      if (!ctx || this.isPlayingMusic) return;
      this.isPlayingMusic = true;
      const stepMs = 265;
      const tick = () => {
        if (!this.isPlayingMusic || !this.musicEnabled) return;
        const m = this.melody[this.stepIdx];
        const b = this.bass[this.stepIdx];
        if (m) this.playTone(m, 0.34, 'triangle', 0.42, this.musicGain);
        if (b) this.playTone(b, 0.58, 'sine', 0.32, this.musicGain);
        this.stepIdx = (this.stepIdx + 1) % this.melody.length;
        this.loopTimer = setTimeout(tick, stepMs);
      };
      tick();
    },

    stopMusic() {
      this.isPlayingMusic = false;
      if (this.loopTimer) {
        clearTimeout(this.loopTimer);
        this.loopTimer = null;
      }
    },

    toggleMusic() {
      this.musicEnabled = !this.musicEnabled;
      if (this.musicEnabled) {
        this.startMusic();
      } else {
        this.stopMusic();
      }
      return this.musicEnabled;
    },

    sfxClick() {
      if (!this.musicEnabled) return;
      this.playTone(580, 0.09, 'sine', 0.14, this.masterGain);
    },

    sfxCorrect() {
      if (!this.musicEnabled) return;
      this.playTone(523.25, 0.18, 'triangle', 0.22, this.masterGain, 0);
      this.playTone(659.25, 0.18, 'triangle', 0.22, this.masterGain, 0.11);
      this.playTone(783.99, 0.32, 'triangle', 0.24, this.masterGain, 0.22);
    },

    sfxWrong() {
      if (!this.musicEnabled) return;
      this.playTone(300, 0.16, 'sine', 0.14, this.masterGain, 0);
      this.playTone(255, 0.2, 'sine', 0.12, this.masterGain, 0.12);
    },

    sfxFanfare() {
      if (!this.musicEnabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        this.playTone(n, idx === 3 ? 0.55 : 0.2, 'triangle', 0.24, this.masterGain, idx * 0.13);
      });
    }
  };

  /* =========================================================
     2. STORYBOOK SVG ILLUSTRATIONS (Clean, Kid-Friendly)
     ========================================================= */
  const ICONS = {
    pedestrian: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#eaf7ff"/>
        <circle cx="60" cy="30" r="15" fill="#ffd1a9" stroke="#2c3e50" stroke-width="3"/>
        <path d="M46 26 Q60 10 74 26 Q72 16 60 15 Q48 16 46 26Z" fill="#6b4423"/>
        <circle cx="55" cy="30" r="2.2" fill="#2c3e50"/><circle cx="65" cy="30" r="2.2" fill="#2c3e50"/>
        <path d="M55 37 Q60 41 65 37" fill="none" stroke="#c0392b" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="44" y="47" width="32" height="32" rx="10" fill="#ffd93d" stroke="#2c3e50" stroke-width="3"/>
        <rect x="44" y="62" width="32" height="6" fill="#fff"/>
        <path d="M44 52 L30 66" stroke="#ffd93d" stroke-width="9" stroke-linecap="round"/>
        <path d="M76 52 L90 42" stroke="#ffd93d" stroke-width="9" stroke-linecap="round"/>
        <path d="M52 79 L44 102" stroke="#3b6ea5" stroke-width="10" stroke-linecap="round"/>
        <path d="M68 79 L78 98" stroke="#3b6ea5" stroke-width="10" stroke-linecap="round"/>
        <rect x="35" y="99" width="16" height="8" rx="4" fill="#ff7675"/>
        <rect x="72" y="95" width="16" height="8" rx="4" fill="#ff7675"/>
      </svg>`,

    vehicle: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff1f1"/>
        <rect x="16" y="44" width="88" height="40" rx="14" fill="#ff6b6b" stroke="#2c3e50" stroke-width="3"/>
        <path d="M30 44 L42 26 H78 L90 44 Z" fill="#ff8787" stroke="#2c3e50" stroke-width="3"/>
        <rect x="44" y="31" width="14" height="11" rx="3" fill="#bce6ff"/>
        <rect x="62" y="31" width="14" height="11" rx="3" fill="#bce6ff"/>
        <circle cx="24" cy="60" r="6" fill="#ffe066"/>
        <circle cx="96" cy="60" r="6" fill="#ffe066"/>
        <circle cx="36" cy="85" r="12" fill="#2c3e50"/><circle cx="36" cy="85" r="5" fill="#dfe6e9"/>
        <circle cx="84" cy="85" r="12" fill="#2c3e50"/><circle cx="84" cy="85" r="5" fill="#dfe6e9"/>
      </svg>`,

    busAndCar: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#e8f4ff"/>
        <rect x="14" y="30" width="64" height="44" rx="10" fill="#4cc3ff" stroke="#2c3e50" stroke-width="3"/>
        <rect x="22" y="38" width="18" height="14" rx="4" fill="#dff6ff"/>
        <rect x="46" y="38" width="24" height="14" rx="4" fill="#dff6ff"/>
        <rect x="14" y="59" width="64" height="6" fill="#ffd93d"/>
        <circle cx="29" cy="75" r="9" fill="#2c3e50"/><circle cx="29" cy="75" r="4" fill="#fff"/>
        <circle cx="64" cy="75" r="9" fill="#2c3e50"/><circle cx="64" cy="75" r="4" fill="#fff"/>
        <rect x="62" y="64" width="46" height="26" rx="9" fill="#ff7675" stroke="#2c3e50" stroke-width="3"/>
        <path d="M70 64 L76 52 H96 L102 64Z" fill="#ffa09e" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="74" cy="91" r="8" fill="#2c3e50"/><circle cx="96" cy="91" r="8" fill="#2c3e50"/>
      </svg>`,

    trafficLight: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#f1f5ff"/>
        <rect x="55" y="88" width="10" height="24" rx="3" fill="#636e72"/>
        <rect x="38" y="14" width="44" height="80" rx="16" fill="#2d3436" stroke="#1e272e" stroke-width="3"/>
        <circle cx="60" cy="34" r="10" fill="#ff5252"/>
        <circle cx="60" cy="54" r="10" fill="#ffd93d"/>
        <circle cx="60" cy="74" r="10" fill="#38d39f"/>
      </svg>`,

    sidewalk: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#dff5e7"/>
        <rect x="6" y="54" width="108" height="60" rx="0" fill="#b8c9d9"/>
        <rect x="6" y="54" width="108" height="12" fill="#f4d06f"/>
        <rect x="6" y="66" width="108" height="48" fill="#dbe6f2"/>
        <path d="M36 66 L26 114 M60 66 L60 114 M84 66 L94 114" stroke="#b6c6d8" stroke-width="3"/>
        <circle cx="46" cy="36" r="11" fill="#ffd1a9" stroke="#2c3e50" stroke-width="2.5"/>
        <rect x="36" y="47" width="20" height="28" rx="7" fill="#ff7675" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="76" cy="50" r="9" fill="#ffd1a9" stroke="#2c3e50" stroke-width="2.5"/>
        <rect x="67" y="59" width="18" height="22" rx="6" fill="#ffd93d" stroke="#2c3e50" stroke-width="2.5"/>
        <line x1="56" y1="60" x2="67" y2="66" stroke="#ffd1a9" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

    road: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#cbe9ff"/>
        <rect x="6" y="56" width="108" height="58" fill="#4b5563"/>
        <rect x="14" y="81" width="18" height="7" rx="3" fill="#ffd93d"/>
        <rect x="51" y="81" width="18" height="7" rx="3" fill="#ffd93d"/>
        <rect x="88" y="81" width="18" height="7" rx="3" fill="#ffd93d"/>
        <rect x="6" y="48" width="108" height="9" fill="#7bed9f"/>
        <circle cx="30" cy="36" r="12" fill="#4ecdc4"/><rect x="27" y="44" width="6" height="8" fill="#8b5a2b"/>
        <circle cx="92" cy="34" r="14" fill="#38d39f"/><rect x="89" y="44" width="6" height="8" fill="#8b5a2b"/>
      </svg>`,

    roadMiddleDanger: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#ffe9e9"/>
        <rect x="6" y="44" width="108" height="70" fill="#4b5563"/>
        <rect x="18" y="76" width="20" height="6" rx="3" fill="#fff"/>
        <rect x="82" y="76" width="20" height="6" rx="3" fill="#fff"/>
        <circle cx="60" cy="48" r="10" fill="#ffd1a9" stroke="#2c3e50" stroke-width="2.5"/>
        <rect x="51" y="58" width="18" height="24" rx="6" fill="#74b9ff" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="88" cy="24" r="14" fill="#ff6b6b"/>
        <line x1="82" y1="18" x2="94" y2="30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <line x1="94" y1="18" x2="82" y2="30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      </svg>`,

    inFrontOfCar: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#ffe9e9"/>
        <rect x="6" y="62" width="108" height="52" fill="#4b5563"/>
        <rect x="12" y="44" width="60" height="34" rx="10" fill="#ff7675" stroke="#2c3e50" stroke-width="3"/>
        <circle cx="66" cy="58" r="5" fill="#ffe066"/>
        <circle cx="26" cy="79" r="9" fill="#2c3e50"/><circle cx="58" cy="79" r="9" fill="#2c3e50"/>
        <circle cx="90" cy="50" r="9" fill="#ffd1a9" stroke="#2c3e50" stroke-width="2.5"/>
        <rect x="82" y="59" width="16" height="22" rx="5" fill="#a29bfe" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="90" cy="24" r="13" fill="#ff6b6b"/>
        <line x1="84" y1="18" x2="96" y2="30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <line x1="96" y1="18" x2="84" y2="30" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      </svg>`,

    nightRain: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#182b5c"/>
        <path d="M40 24 A20 20 0 1 0 58 52 A15 15 0 1 1 40 24Z" fill="#ffe680"/>
        <path d="M52 62 H92 A12 12 0 0 0 92 38 A15 15 0 0 0 64 34 A12 12 0 0 0 52 62Z" fill="#b9d4f2"/>
        <line x1="60" y1="70" x2="54" y2="86" stroke="#6ec6ff" stroke-width="5" stroke-linecap="round"/>
        <line x1="76" y1="70" x2="70" y2="88" stroke="#6ec6ff" stroke-width="5" stroke-linecap="round"/>
        <line x1="90" y1="70" x2="84" y2="85" stroke="#6ec6ff" stroke-width="5" stroke-linecap="round"/>
        <circle cx="28" cy="28" r="2.5" fill="#fff6b8"/><circle cx="98" cy="22" r="2.5" fill="#fff6b8"/>
      </svg>`,

    rainbowRoad: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#fff7e6"/>
        <path d="M18 86 A42 42 0 0 1 102 86" fill="none" stroke="#ff6b6b" stroke-width="9"/>
        <path d="M27 86 A33 33 0 0 1 93 86" fill="none" stroke="#ffd93d" stroke-width="9"/>
        <path d="M36 86 A24 24 0 0 1 84 86" fill="none" stroke="#4cc3ff" stroke-width="9"/>
        <circle cx="26" cy="86" r="11" fill="#fff"/>
        <circle cx="94" cy="86" r="11" fill="#fff"/>
      </svg>`,

    flyingCar: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#e0f3ff"/>
        <ellipse cx="32" cy="86" rx="18" ry="10" fill="#fff"/>
        <ellipse cx="88" cy="82" rx="18" ry="10" fill="#fff"/>
        <path d="M32 54 L10 38 L22 60 Z" fill="#fff"/>
        <path d="M88 54 L110 38 L98 60 Z" fill="#fff"/>
        <rect x="30" y="44" width="60" height="28" rx="12" fill="#a29bfe" stroke="#2c3e50" stroke-width="3"/>
        <path d="M40 44 L48 30 H72 L80 44Z" fill="#c7bfff" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="44" cy="72" r="8" fill="#2c3e50"/><circle cx="76" cy="72" r="8" fill="#2c3e50"/>
      </svg>`,

    brightShirts: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#1e356d"/>
        <circle cx="60" cy="60" r="42" fill="rgba(255,224,102,0.22)"/>
        <path d="M16 52 L28 42 H44 L56 52 L48 62 L44 58 V84 H28 V58 L24 62Z" fill="#ffd93d" stroke="#fff" stroke-width="2"/>
        <path d="M40 34 L52 24 H68 L80 34 L72 44 L68 40 V66 H52 V40 L48 44Z" fill="#ffffff" stroke="#b9d6ff" stroke-width="2"/>
        <path d="M64 52 L76 42 H92 L104 52 L96 62 L92 58 V84 H76 V58 L72 62Z" fill="#70d6ff" stroke="#fff" stroke-width="2"/>
        <text x="60" y="102" text-anchor="middle" font-size="13" font-weight="900" fill="#ffe87a">Sarı • Beyaz • Mavi</text>
      </svg>`,

    darkShirts: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#1b2640"/>
        <path d="M18 52 L30 42 H46 L58 52 L50 62 L46 58 V84 H30 V58 L26 62Z" fill="#1f242c" stroke="#3c4452" stroke-width="2"/>
        <path d="M62 52 L74 42 H90 L102 52 L94 62 L90 58 V84 H74 V58 L70 62Z" fill="#464d57" stroke="#626b78" stroke-width="2"/>
        <text x="60" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#a2aec4">Koyu Renkler</text>
      </svg>`,

    brownShirt: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#232c42"/>
        <path d="M32 42 L48 30 H72 L88 42 L78 55 L72 50 V86 H48 V50 L42 55Z" fill="#5c3a21" stroke="#3e2715" stroke-width="2.5"/>
        <text x="60" y="104" text-anchor="middle" font-size="13" font-weight="800" fill="#d0b7a4">Koyu Kahve</text>
      </svg>`,

    reflectorBeam: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#142857"/>
        <polygon points="36,54 88,28 88,88 36,64" fill="rgba(255,232,110,0.42)"/>
        <rect x="14" y="48" width="24" height="18" rx="5" fill="#4cc3ff" stroke="#fff" stroke-width="2"/>
        <rect x="34" y="45" width="8" height="24" rx="2" fill="#ffd93d"/>
        <rect x="76" y="32" width="28" height="54" rx="10" fill="#ff7675" stroke="#fff" stroke-width="2.5"/>
        <rect x="76" y="53" width="28" height="10" fill="#ffffff"/>
        <path d="M90 36 L94 48 L106 50 L96 58 L99 70 L90 63 L81 70 L84 58 L74 50 L86 48Z" fill="#ffe66d"/>
      </svg>`,

    umbrella: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#eef6ff"/>
        <path d="M22 58 A38 34 0 0 1 98 58 Q88 52 79 58 Q69 52 60 58 Q50 52 41 58 Q31 52 22 58Z" fill="#9c88ff" stroke="#2c3e50" stroke-width="3"/>
        <line x1="60" y1="22" x2="60" y2="88" stroke="#2c3e50" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 88 A8 8 0 0 1 46 88" fill="none" stroke="#2c3e50" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

    pillow: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#f7f0ff"/>
        <rect x="18" y="34" width="84" height="52" rx="22" fill="#d9c8ff" stroke="#5f4b8b" stroke-width="3"/>
        <path d="M36 52 Q60 66 84 52" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
        <text x="60" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#6b5b95">Zzz</text>
      </svg>`,

    reflectorGear: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#172c5e"/>
        <rect x="16" y="32" width="32" height="44" rx="10" fill="#ff6b6b" stroke="#fff" stroke-width="2.5"/>
        <rect x="16" y="54" width="32" height="7" fill="#fff"/>
        <path d="M52 38 L62 28 H76 L86 38 L78 48 L76 46 V74 H58 V46 L56 48Z" fill="#ffd93d" stroke="#fff" stroke-width="2"/>
        <rect x="58" y="58" width="18" height="6" fill="#fff"/>
        <path d="M62 88 H94 A10 10 0 0 1 104 98 H56 V84 H62Z" fill="#4cc3ff" stroke="#fff" stroke-width="2.5"/>
        <circle cx="90" cy="92" r="5" fill="#fff6a0"/>
        <polygon points="32,20 35,28 43,29 37,35 38,43 32,39 26,43 27,35 21,29 29,28" fill="#ffe066"/>
      </svg>`,

    bed: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff4eb"/>
        <rect x="16" y="50" width="88" height="28" rx="8" fill="#a29bfe" stroke="#2c3e50" stroke-width="3"/>
        <rect x="16" y="36" width="12" height="54" rx="4" fill="#8b5a2b"/>
        <rect x="92" y="56" width="12" height="34" rx="4" fill="#8b5a2b"/>
        <rect x="28" y="42" width="26" height="14" rx="6" fill="#fff" stroke="#2c3e50" stroke-width="2"/>
        <line x1="20" y1="90" x2="100" y2="90" stroke="#636e72" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

    kitchen: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff8e6"/>
        <rect x="24" y="24" width="72" height="72" rx="12" fill="#f7c873" stroke="#7d5620" stroke-width="3"/>
        <line x1="60" y1="24" x2="60" y2="96" stroke="#7d5620" stroke-width="3"/>
        <circle cx="51" cy="60" r="4" fill="#7d5620"/>
        <circle cx="69" cy="60" r="4" fill="#7d5620"/>
      </svg>`,

    holdingHands: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#e8fff5"/>
        <circle cx="38" cy="36" r="14" fill="#ffd1a9" stroke="#2c3e50" stroke-width="3"/>
        <rect x="24" y="50" width="28" height="44" rx="10" fill="#4cc3ff" stroke="#2c3e50" stroke-width="3"/>
        <circle cx="80" cy="48" r="11" fill="#ffd1a9" stroke="#2c3e50" stroke-width="3"/>
        <rect x="69" y="59" width="22" height="35" rx="9" fill="#ffd93d" stroke="#2c3e50" stroke-width="3"/>
        <path d="M52 64 L69 70" stroke="#ffd1a9" stroke-width="10" stroke-linecap="round"/>
        <path d="M60 44 C60 36 70 36 70 44 C70 50 60 56 60 56 C60 56 50 50 50 44 C50 36 60 36 60 44Z" fill="#ff6b6b"/>
      </svg>`,

    runningAlone: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff0f0"/>
        <circle cx="62" cy="30" r="13" fill="#ffd1a9" stroke="#2c3e50" stroke-width="3"/>
        <rect x="48" y="45" width="26" height="28" rx="9" fill="#ff9f43" stroke="#2c3e50" stroke-width="3"/>
        <path d="M50 73 L32 96" stroke="#2c3e50" stroke-width="8" stroke-linecap="round"/>
        <path d="M72 73 L92 86" stroke="#2c3e50" stroke-width="8" stroke-linecap="round"/>
        <line x1="20" y1="54" x2="36" y2="54" stroke="#b2bec3" stroke-width="4" stroke-linecap="round"/>
        <line x1="16" y1="68" x2="32" y2="68" stroke="#b2bec3" stroke-width="4" stroke-linecap="round"/>
        <circle cx="94" cy="28" r="12" fill="#ff6b6b"/><text x="94" y="33" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">!</text>
      </svg>`,

    handsInPocket: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#f2f4f8"/>
        <circle cx="60" cy="32" r="13" fill="#ffd1a9" stroke="#2c3e50" stroke-width="3"/>
        <rect x="40" y="48" width="40" height="46" rx="12" fill="#74b9ff" stroke="#2c3e50" stroke-width="3"/>
        <path d="M40 58 Q46 76 52 76" fill="none" stroke="#2c3e50" stroke-width="4" stroke-linecap="round"/>
        <path d="M80 58 Q74 76 68 76" fill="none" stroke="#2c3e50" stroke-width="4" stroke-linecap="round"/>
        <rect x="46" y="70" width="12" height="10" rx="3" fill="#4f94d4"/>
        <rect x="62" y="70" width="12" height="10" rx="3" fill="#4f94d4"/>
      </svg>`,

    greenLightLook: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#e6fff4"/>
        <rect x="40" y="14" width="40" height="62" rx="12" fill="#2d3436"/>
        <circle cx="60" cy="32" r="11" fill="#4d575a"/>
        <circle cx="60" cy="58" r="13" fill="#38d39f"/>
        <circle cx="60" cy="54" r="4" fill="#fff"/>
        <line x1="60" y1="58" x2="60" y2="66" stroke="#fff" stroke-width="3"/>
        <path d="M22 96 H44 M22 96 L30 88 M22 96 L30 104" stroke="#1b8a62" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M98 96 H76 M98 96 L90 88 M98 96 L90 104" stroke="#1b8a62" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="60" cy="96" r="10" fill="#fff" stroke="#1b8a62" stroke-width="3"/>
        <circle cx="60" cy="96" r="4" fill="#1b8a62"/>
      </svg>`,

    redLight: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#ffecec"/>
        <rect x="38" y="18" width="44" height="74" rx="14" fill="#2d3436"/>
        <circle cx="60" cy="40" r="15" fill="#ff5252"/>
        <circle cx="60" cy="72" r="12" fill="#4d575a"/>
        <text x="60" y="45" text-anchor="middle" font-size="13" font-weight="900" fill="#fff">DUR</text>
      </svg>`,

    closedEyes: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff3e6"/>
        <circle cx="60" cy="60" r="38" fill="#ffd93d" stroke="#2c3e50" stroke-width="3"/>
        <path d="M36 56 Q46 66 54 56" fill="none" stroke="#2c3e50" stroke-width="4" stroke-linecap="round"/>
        <path d="M66 56 Q74 66 84 56" fill="none" stroke="#2c3e50" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="74" r="6" fill="#e17055"/>
      </svg>`,

    flashlightDown: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#132654"/>
        <polygon points="48,46 98,98 34,98" fill="rgba(255,232,102,0.5)"/>
        <rect x="22" y="22" width="38" height="18" rx="6" transform="rotate(42 40 34)" fill="#4cc3ff" stroke="#fff" stroke-width="2.5"/>
        <ellipse cx="66" cy="96" rx="28" ry="8" fill="#ffe66d"/>
        <path d="M66 72 V86 M66 86 L58 78 M66 86 L74 78" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

    flashlightUp: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#1f3264"/>
        <polygon points="60,72 34,14 86,14" fill="rgba(255,232,102,0.32)"/>
        <rect x="46" y="64" width="28" height="40" rx="8" fill="#4cc3ff" stroke="#fff" stroke-width="2.5"/>
        <rect x="42" y="56" width="36" height="12" rx="4" fill="#ffd93d"/>
        <ellipse cx="60" cy="24" rx="20" ry="8" fill="rgba(255,255,255,0.6)"/>
      </svg>`,

    flashlightInBag: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#eef2fa"/>
        <rect x="28" y="28" width="64" height="70" rx="18" fill="#74b9ff" stroke="#2c3e50" stroke-width="3"/>
        <rect x="40" y="58" width="40" height="28" rx="8" fill="#a29bfe" stroke="#2c3e50" stroke-width="2.5"/>
        <rect x="46" y="38" width="28" height="12" rx="5" fill="#dfe6e9" stroke="#2c3e50" stroke-width="2"/>
        <circle cx="60" cy="72" r="6" fill="#2c3e50"/>
      </svg>`,

    zebraCrossing: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#1e356d"/>
        <rect x="6" y="52" width="108" height="62" fill="#3f4a5c"/>
        <rect x="16" y="60" width="14" height="46" rx="3" fill="#fff"/>
        <rect x="41" y="60" width="14" height="46" rx="3" fill="#fff"/>
        <rect x="66" y="60" width="14" height="46" rx="3" fill="#fff"/>
        <rect x="91" y="60" width="14" height="46" rx="3" fill="#fff"/>
        <circle cx="60" cy="28" r="14" fill="#38d39f"/>
        <circle cx="60" cy="23" r="4" fill="#fff"/>
        <line x1="60" y1="27" x2="60" y2="36" stroke="#fff" stroke-width="3"/>
      </svg>`,

    starBadge: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#172b5d"/>
        <circle cx="60" cy="20" r="8" fill="none" stroke="#b9d6ff" stroke-width="5"/>
        <polygon points="60,26 71,50 97,53 77,71 83,96 60,83 37,96 43,71 23,53 49,50" fill="#ffe066" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="52" cy="60" r="3" fill="#2c3e50"/><circle cx="68" cy="60" r="3" fill="#2c3e50"/>
        <path d="M54 68 Q60 73 66 68" fill="none" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    backpack: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#eaf3ff"/>
        <path d="M44 24 A16 14 0 0 1 76 24" fill="none" stroke="#2c3e50" stroke-width="6"/>
        <rect x="28" y="28" width="64" height="72" rx="20" fill="#3a86ff" stroke="#2c3e50" stroke-width="3"/>
        <rect x="28" y="62" width="64" height="10" fill="#ffffff"/>
        <rect x="40" y="76" width="40" height="18" rx="7" fill="#ff6b6b" stroke="#2c3e50" stroke-width="2.5"/>
        <circle cx="60" cy="52" r="5" fill="#ffe066"/>
      </svg>`,

    reflectiveStripes: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#172b5d"/>
        <rect x="20" y="32" width="80" height="16" rx="8" fill="#ffe066"/>
        <rect x="20" y="54" width="80" height="16" rx="8" fill="#ffffff"/>
        <rect x="20" y="76" width="80" height="16" rx="8" fill="#70d6ff"/>
        <polygon points="34,14 38,24 48,25 40,32 42,42 34,36 26,42 28,32 20,25 30,24" fill="#fff59d"/>
        <polygon points="88,68 91,76 99,77 93,83 94,91 88,86 82,91 83,83 77,77 85,76" fill="#fff59d"/>
      </svg>`,

    jacketAndShoes: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <circle cx="60" cy="60" r="54" fill="#fff8dc"/>
        <path d="M24 30 L40 18 H68 L84 30 L74 44 L68 38 V72 H40 V38 L34 44Z" fill="#ffd93d" stroke="#2c3e50" stroke-width="3"/>
        <rect x="40" y="54" width="28" height="7" fill="#fff"/>
        <path d="M40 88 H78 A12 12 0 0 1 90 100 H34 V82 H40Z" fill="#4cc3ff" stroke="#2c3e50" stroke-width="3"/>
        <rect x="52" y="89" width="18" height="5" fill="#fff"/>
      </svg>`,

    flashlight: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#172b5d"/>
        <polygon points="62,48 106,24 106,72" fill="rgba(255,230,102,0.45)"/>
        <rect x="18" y="46" width="44" height="24" rx="8" fill="#4cc3ff" stroke="#fff" stroke-width="2.5"/>
        <rect x="58" y="40" width="12" height="36" rx="4" fill="#ffd93d"/>
        <circle cx="38" cy="58" r="4" fill="#fff"/>
      </svg>`,

    brightVisibility: `
      <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="108" rx="22" fill="#fff7d6"/>
        <circle cx="60" cy="60" r="24" fill="#ffd93d" stroke="#e6a800" stroke-width="3"/>
        <circle cx="52" cy="56" r="3" fill="#2c3e50"/><circle cx="68" cy="56" r="3" fill="#2c3e50"/>
        <path d="M52 66 Q60 72 68 66" fill="none" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>
        <g stroke="#ffc107" stroke-width="6" stroke-linecap="round">
          <line x1="60" y1="16" x2="60" y2="28"/><line x1="60" y1="92" x2="60" y2="104"/>
          <line x1="16" y1="60" x2="28" y2="60"/><line x1="92" y1="60" x2="104" y2="60"/>
          <line x1="28" y1="28" x2="36" y2="36"/><line x1="84" y1="84" x2="92" y2="92"/>
          <line x1="92" y1="28" x2="84" y2="36"/><line x1="36" y1="84" x2="28" y2="92"/>
        </g>
      </svg>`
  };

  /* =========================================================
     3. GAME DATA — 100% FROM ++Görünürlük_(3-6_Yaş)_(3).pptx
        Only Traffic & Pedestrian Questions!
     ========================================================= */
  const QUIZ_QUESTIONS = [
    {
      // Slide 2
      q: 'Dışarı çıkıp yürüdüğümüzde hepimiz ne oluruz?',
      options: [
        { label: 'Yaya', icon: 'pedestrian', correct: true },
        { label: 'Taşıt', icon: 'vehicle', correct: false },
        { label: 'Trafik ışığı', icon: 'trafficLight', correct: false }
      ],
      okMsg: 'Aferin! Dışarı çıktığımızda hepimiz birer yaya oluruz.'
    },
    {
      // Slide 2
      q: 'Taşıtlar yolda gider. Peki yayalar nerede yürür?',
      options: [
        { label: 'Yolun ortasında', icon: 'roadMiddleDanger', correct: false },
        { label: 'Kaldırımda', icon: 'sidewalk', correct: true },
        { label: 'Arabaların önünde', icon: 'inFrontOfCar', correct: false }
      ],
      okMsg: 'Doğru! Taşıtlar yolda, biz kaldırımlarda yürürüz.'
    },
    {
      // Slide 3
      q: 'Güneş battığında ya da yağmur yağdığında şoförler bizi neden zor görür?',
      options: [
        { label: 'Etraf biraz karardığı için', icon: 'nightRain', correct: true },
        { label: 'Yollar gökkuşağı olduğu için', icon: 'rainbowRoad', correct: false },
        { label: 'Arabalar bulutta uçtuğu için', icon: 'flyingCar', correct: false }
      ],
      okMsg: 'Süpersin! Karanlıkta ve yağmurda etraf kararır, şoförler bizi zor görür.'
    },
    {
      // Slide 4
      q: 'Trafikte herkesin bizi güneş gibi görmesi için hangi renk kıyafetler giyeriz?',
      options: [
        { label: 'Sadece siyah ve koyu gri', icon: 'darkShirts', correct: false },
        { label: 'Sadece koyu kahverengi', icon: 'brownShirt', correct: false },
        { label: 'Sarı, beyaz ve açık mavi', icon: 'brightShirts', correct: true }
      ],
      okMsg: 'Harika! Sarı, beyaz ve açık mavi sihirli renklerimizdir.'
    },
    {
      // Slide 5
      q: 'Üzerine ışık gelince gece lambası gibi parlayan malzemeye ne denir?',
      options: [
        { label: 'Şemsiye', icon: 'umbrella', correct: false },
        { label: 'Reflektör', icon: 'reflectorBeam', correct: true },
        { label: 'Yastık', icon: 'pillow', correct: false }
      ],
      okMsg: 'Bravo! Reflektör üzerine ışık gelince sihirli bir şekilde parlar!'
    },
    {
      // Slide 6 — Uses actual Slide 6 cropped artwork!
      q: 'Sence arabalar karanlıkta hangi çocuğu hemen fark eder?',
      twoCols: true,
      options: [
        { label: 'A — Koyu renk giyen', img: 'assets/q6-a.jpg', badge: 'A', correct: false },
        { label: 'B — Parlak sarı ve reflektörlü', img: 'assets/q6-b.jpg', badge: 'B', correct: true }
      ],
      okMsg: 'Harikasın! Arabalar parlak ve reflektörlü çocuğu hemen fark eder.'
    },
    {
      // Slide 7
      q: 'Parlayan reflektörlerimizi nerede taşıyabiliriz?',
      options: [
        { label: 'Çanta, mont ve ayakkabımızda', icon: 'reflectorGear', correct: true },
        { label: 'Sadece yatağın altında', icon: 'bed', correct: false },
        { label: 'Sadece mutfak dolabında', icon: 'kitchen', correct: false }
      ],
      okMsg: 'Çok doğru! Çanta rozeti, mont ve ayakkabılarımızda reflektör taşırız.'
    },
    {
      // Slide 8
      q: 'Yaya geçidinden karşıya geçerken kimin elini tutarız?',
      options: [
        { label: 'Tek başımıza koşarız', icon: 'runningAlone', correct: false },
        { label: 'Ellerimizi cebe koyarız', icon: 'handsInPocket', correct: false },
        { label: 'Büyüklerimizin elini tutarız', icon: 'holdingHands', correct: true }
      ],
      okMsg: 'Aferin! Altın kural: Eller hiç bırakılmaz!'
    },
    {
      // Slide 8
      q: 'Yaya geçidinden geçmeden önce hangi ışığı bekleriz ve nasıl bakarız?',
      options: [
        { label: 'Kırmızı ışıkta hiç bakmadan geçeriz', icon: 'redLight', correct: false },
        { label: 'Yeşil ışıkta; önce sola, sonra sağa, tekrar sola bakarız', icon: 'greenLightLook', correct: true },
        { label: 'Gözlerimizi kapatıp yürürüz', icon: 'closedEyes', correct: false }
      ],
      okMsg: 'Süper! Yeşil ışıkta; önce sola, sonra sağa, sonra tekrar sola bakarız.'
    },
    {
      // Slide 9
      q: 'Karanlıkta karayolunda ilerlerken el fenerimizi nereye doğru tutarız?',
      options: [
        { label: 'Gökyüzüne doğru', icon: 'flashlightUp', correct: false },
        { label: 'Çantamıza saklarız', icon: 'flashlightInBag', correct: false },
        { label: 'Yere doğru', icon: 'flashlightDown', correct: true }
      ],
      okMsg: 'Tebrikler! Feneri yere doğru tutarız; hem yolumuzu aydınlatır hem sürücüler bizi görür.'
    }
  ];

  // 3 Matching Games — strictly from the presentation slides!
  const MATCHING_GAMES = [
    {
      // Slide 2 & Slide 8
      title: 'Kim Nerede Olur?',
      okMsg: 'Harika eşleştirdin! Taşıtlar yolda, yayalar kaldırımda, karşıya geçiş yaya geçidinde olur.',
      pairs: [
        { id: 'tasit', left: { label: 'Taşıtlar (Otobüs ve Araba)', icon: 'busAndCar' }, right: { label: 'Yol', icon: 'road' } },
        { id: 'yaya', left: { label: 'Yayalar (Biz)', icon: 'pedestrian' }, right: { label: 'Kaldırım', icon: 'sidewalk' } },
        { id: 'gecis', left: { label: 'Karşıya Geçerken', icon: 'greenLightLook' }, right: { label: 'Yaya Geçidi', icon: 'zebraCrossing' } }
      ]
    },
    {
      // Slide 7 & Slide 9
      title: 'Görünürlük Eşyalarını Eşleştir!',
      okMsg: 'Süpersin! Rozet çantada, şeritler mont ve ayakkabıda, fener ise karanlıkta yere tutulur.',
      pairs: [
        { id: 'rozet', left: { label: 'Yıldız Reflektör Rozeti', icon: 'starBadge' }, right: { label: 'Sırt Çantası', icon: 'backpack' } },
        { id: 'serit', left: { label: 'Parlak Şeritler', icon: 'reflectiveStripes' }, right: { label: 'Mont ve Ayakkabı', icon: 'jacketAndShoes' } },
        { id: 'fener', left: { label: 'El Feneri', icon: 'flashlight' }, right: { label: 'Karanlıkta Yere Tutulur', icon: 'flashlightDown' } }
      ]
    },
    {
      // Slide 10 (Trafik Süper Kahramanı'nın 4 kuralı!)
      title: 'Trafik Süper Kuralları',
      okMsg: 'Bravo! Tüm görünürlük ve yaya kurallarını harika eşleştirdin!',
      pairs: [
        { id: 'renk', left: { label: 'Sarı, Beyaz, Açık Mavi', icon: 'brightShirts' }, right: { label: 'Güneş Gibi Fark Ediliriz', icon: 'brightVisibility' } },
        { id: 'reflektor', left: { label: 'Reflektörlü Çanta', icon: 'backpack' }, right: { label: 'Işık Gelince Parlar', icon: 'reflectorBeam' } },
        { id: 'el', left: { label: 'Elini Hiç Bırakma', icon: 'holdingHands' }, right: { label: 'Güvenle Geçeriz', icon: 'zebraCrossing' } },
        { id: 'lamba', left: { label: 'El Feneri Kullan', icon: 'flashlight' }, right: { label: 'Yolumuzu Aydınlatır', icon: 'flashlightDown' } }
      ]
    }
  ];

  const MATCH_COLORS = [
    { color: '#38d39f', dark: '#1ba073', bg: '#e9fff6' },
    { color: '#4cc3ff', dark: '#1d8ec9', bg: '#e8f7ff' },
    { color: '#ffb703', dark: '#cc8a00', bg: '#fff9df' },
    { color: '#a29bfe', dark: '#6c5ce7', bg: '#f1efff' }
  ];

  /* =========================================================
     4. STATE & DOM HELPERS
     ========================================================= */
  const $ = (id) => document.getElementById(id);

  const state = {
    mode: 'all', // 'all' | 'quiz' | 'match'
    qIndex: 0,
    qAnswered: false,
    qHadMistake: false,
    qFirstTryScore: 0,
    mIndex: 0,
    mCompleted: 0,
    stars: 0,
    selectedLeft: null,
    selectedRight: null,
    matchedPairs: [], // [{ pairId, colorIdx, leftEl, rightEl }]
    rightOrder: []
  };

  const screens = {
    start: $('screenStart'),
    quiz: $('screenQuiz'),
    bridge: $('screenBridge'),
    match: $('screenMatch'),
    end: $('screenEnd')
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle('active', k === name);
    });
    const showHud = name === 'quiz' || name === 'match';
    $('hud').classList.toggle('visible', showHud);
    document.querySelector('.app').classList.toggle('has-hud', showHud);
    if (name !== 'end') {
      $('confettiLayer').innerHTML = '';
    }
    if (name === 'match') {
      requestAnimationFrame(drawMatchLines);
    }
  }

  function updateStars(add = 0) {
    state.stars += add;
    $('starCount').textContent = state.stars;
    if (add > 0) {
      const box = $('hudStars');
      box.classList.remove('bump');
      void box.offsetWidth;
      box.classList.add('bump');
    }
  }

  function updateHud(label, current, total) {
    $('hudStageBadge').textContent = label;
    const pct = Math.max(5, Math.min(100, Math.round((current / total) * 100)));
    $('hudProgressFill').style.width = `${pct}%`;
  }

  function syncMusicButtons() {
    const on = SoundEngine.musicEnabled;
    $('musicIcon').textContent = on ? '🎵' : '🔇';
    $('musicLabel').textContent = on ? 'Müzik Açık' : 'Müzik Kapalı';
    $('btnMusic').classList.toggle('muted', !on);
    $('btnMusic').setAttribute('aria-pressed', String(on));

    $('musicStartIcon').textContent = on ? '🎵' : '🔇';
    $('musicStartLabel').textContent = on ? 'Müzik: Açık' : 'Müzik: Kapalı';
    $('btnMusicStart').setAttribute('aria-pressed', String(on));
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function createStarsBackground() {
    const layer = $('starsLayer');
    for (let i = 0; i < 48; i++) {
      const s = document.createElement('span');
      s.className = 'bg-star';
      const size = 2 + Math.random() * 4.5;
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.top = `${Math.random() * 100}%`;
      s.style.left = `${Math.random() * 100}%`;
      s.style.setProperty('--dur', `${2.2 + Math.random() * 3}s`);
      s.style.setProperty('--delay', `${Math.random() * 3}s`);
      layer.appendChild(s);
    }
  }

  function launchConfetti() {
    const layer = $('confettiLayer');
    layer.innerHTML = '';
    const symbols = ['⭐', '🌟', '✨', '🎉', '💛', '💙', '💚'];
    for (let i = 0; i < 36; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.textContent = symbols[i % symbols.length];
      p.style.left = `${Math.random() * 98}%`;
      p.style.fontSize = `${18 + Math.random() * 18}px`;
      p.style.animationDuration = `${2.6 + Math.random() * 2.4}s`;
      p.style.animationDelay = `${Math.random() * 1.4}s`;
      layer.appendChild(p);
    }
  }

  /* =========================================================
     5. QUIZ LOGIC (10 Questions)
     ========================================================= */
  function startQuiz() {
    state.qIndex = 0;
    state.qFirstTryScore = 0;
    renderQuestion();
    showScreen('quiz');
  }

  function renderQuestion() {
    const q = QUIZ_QUESTIONS[state.qIndex];
    state.qAnswered = false;
    state.qHadMistake = false;

    const totalAll = state.mode === 'all' ? QUIZ_QUESTIONS.length + MATCHING_GAMES.length : QUIZ_QUESTIONS.length;
    updateHud(`Soru ${state.qIndex + 1} / ${QUIZ_QUESTIONS.length}`, state.qIndex + 1, totalAll);

    $('qChip').textContent = `Soru ${state.qIndex + 1} / ${QUIZ_QUESTIONS.length}`;
    $('qText').textContent = q.q;

    const grid = $('optionsGrid');
    grid.innerHTML = '';
    grid.classList.toggle('two-cols', Boolean(q.twoCols));

    const fb = $('quizFeedback');
    fb.classList.add('hidden');
    fb.classList.remove('try-again');
    $('btnQuizNext').classList.add('hidden');

    const labels = ['A', 'B', 'C'];
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-card';

      const visualHtml = opt.img
        ? `<div class="option-visual photo-visual"><img src="${opt.img}" alt="${opt.label}" /></div>`
        : `<div class="option-visual">${ICONS[opt.icon] || ''}</div>`;

      btn.innerHTML = `
        <span class="option-badge">${opt.badge || labels[idx]}</span>
        ${visualHtml}
        <span class="option-label">${opt.label}</span>
      `;

      btn.addEventListener('click', () => handleQuizPick(btn, opt, q));
      grid.appendChild(btn);
    });
  }

  function handleQuizPick(btn, opt, q) {
    if (state.qAnswered) return;
    const fb = $('quizFeedback');
    const fbEmoji = $('quizFeedbackEmoji');
    const fbText = $('quizFeedbackText');

    if (opt.correct) {
      state.qAnswered = true;
      btn.classList.remove('wrong-try');
      btn.classList.add('correct');
      btn.querySelector('.option-badge').textContent = '✓';

      document.querySelectorAll('#optionsGrid .option-card').forEach((card) => {
        card.disabled = true;
        if (card !== btn) card.classList.add('dimmed');
      });

      if (!state.qHadMistake) {
        state.qFirstTryScore += 1;
        updateStars(1);
      }

      SoundEngine.sfxCorrect();
      fb.classList.remove('hidden', 'try-again');
      fbEmoji.textContent = '🌟';
      fbText.textContent = q.okMsg;

      const nextBtn = $('btnQuizNext');
      const isLast = state.qIndex === QUIZ_QUESTIONS.length - 1;
      nextBtn.innerHTML = isLast
        ? (state.mode === 'all' ? 'Eşleştirmeye Geç <span aria-hidden="true">➜</span>' : 'Sonucu Gör <span aria-hidden="true">➜</span>')
        : 'Sonraki Soru <span aria-hidden="true">➜</span>';
      nextBtn.classList.remove('hidden');
    } else {
      state.qHadMistake = true;
      btn.classList.remove('wrong-try');
      void btn.offsetWidth;
      btn.classList.add('wrong-try');
      SoundEngine.sfxWrong();

      fb.classList.remove('hidden');
      fb.classList.add('try-again');
      fbEmoji.textContent = '💡';
      fbText.textContent = 'Bir daha düşünelim, tekrar dene!';
      $('btnQuizNext').classList.add('hidden');
    }
  }

  function goNextQuestion() {
    SoundEngine.sfxClick();
    if (state.qIndex < QUIZ_QUESTIONS.length - 1) {
      state.qIndex += 1;
      renderQuestion();
    } else if (state.mode === 'all') {
      showScreen('bridge');
    } else {
      finishGame();
    }
  }

  /* =========================================================
     6. MATCHING LOGIC (3 Matching Games)
     ========================================================= */
  function startMatching() {
    state.mIndex = 0;
    state.mCompleted = 0;
    renderMatching();
    showScreen('match');
  }

  function renderMatching() {
    const game = MATCHING_GAMES[state.mIndex];
    state.selectedLeft = null;
    state.selectedRight = null;
    state.matchedPairs = [];

    const totalAll = state.mode === 'all' ? QUIZ_QUESTIONS.length + MATCHING_GAMES.length : MATCHING_GAMES.length;
    const stepNow = state.mode === 'all' ? QUIZ_QUESTIONS.length + state.mIndex + 1 : state.mIndex + 1;
    updateHud(`Eşleştirme ${state.mIndex + 1} / ${MATCHING_GAMES.length}`, stepNow, totalAll);

    $('matchChip').textContent = `Eşleştirme ${state.mIndex + 1} / ${MATCHING_GAMES.length}`;
    $('matchTitle').textContent = game.title;

    const fb = $('matchFeedback');
    fb.classList.add('hidden');
    fb.classList.remove('try-again');
    $('btnMatchNext').classList.add('hidden');

    const leftCol = $('matchLeft');
    const rightCol = $('matchRight');
    leftCol.innerHTML = '';
    rightCol.innerHTML = '';
    $('matchLines').innerHTML = '';

    // Shuffle right column ensuring it's not completely identical order
    let rightItems = shuffle(game.pairs);
    if (rightItems.length > 1 && rightItems.every((p, i) => p.id === game.pairs[i].id)) {
      rightItems = [rightItems[1], rightItems[0], ...rightItems.slice(2)];
    }

    game.pairs.forEach((pair) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-card left-card';
      btn.dataset.pairId = pair.id;
      btn.innerHTML = `
        <div class="match-visual">${ICONS[pair.left.icon] || ''}</div>
        <span class="match-label">${pair.left.label}</span>
        <span class="match-dot" aria-hidden="true"></span>
      `;
      btn.addEventListener('click', () => handleMatchSelect('left', btn, pair.id));
      leftCol.appendChild(btn);
    });

    rightItems.forEach((pair) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-card right-card';
      btn.dataset.pairId = pair.id;
      btn.innerHTML = `
        <span class="match-dot" aria-hidden="true"></span>
        <div class="match-visual">${ICONS[pair.right.icon] || ''}</div>
        <span class="match-label">${pair.right.label}</span>
      `;
      btn.addEventListener('click', () => handleMatchSelect('right', btn, pair.id));
      rightCol.appendChild(btn);
    });
  }

  function handleMatchSelect(side, el, pairId) {
    if (el.disabled) return;
    SoundEngine.sfxClick();

    if (side === 'left') {
      document.querySelectorAll('.left-card.selected').forEach((c) => c.classList.remove('selected'));
      state.selectedLeft = { el, pairId };
      el.classList.add('selected');
    } else {
      document.querySelectorAll('.right-card.selected').forEach((c) => c.classList.remove('selected'));
      state.selectedRight = { el, pairId };
      el.classList.add('selected');
    }

    if (state.selectedLeft && state.selectedRight) {
      const L = state.selectedLeft;
      const R = state.selectedRight;
      state.selectedLeft = null;
      state.selectedRight = null;

      const fb = $('matchFeedback');
      const fbEmoji = $('matchFeedbackEmoji');
      const fbText = $('matchFeedbackText');

      if (L.pairId === R.pairId) {
        const colorIdx = state.matchedPairs.length % MATCH_COLORS.length;
        const theme = MATCH_COLORS[colorIdx];

        [L.el, R.el].forEach((card) => {
          card.classList.remove('selected', 'wrong-try');
          card.classList.add('matched');
          card.disabled = true;
          card.style.setProperty('--match-color', theme.color);
          card.style.setProperty('--match-color-dark', theme.dark);
          card.style.setProperty('--match-bg', theme.bg);
          const check = document.createElement('span');
          check.className = 'match-check';
          check.textContent = '✓';
          card.appendChild(check);
        });

        state.matchedPairs.push({ leftEl: L.el, rightEl: R.el, color: theme.color });
        drawMatchLines();
        updateStars(1);
        SoundEngine.sfxCorrect();

        const game = MATCHING_GAMES[state.mIndex];
        if (state.matchedPairs.length === game.pairs.length) {
          state.mCompleted += 1;
          fb.classList.remove('hidden', 'try-again');
          fbEmoji.textContent = '🎉';
          fbText.textContent = game.okMsg;
          const nextBtn = $('btnMatchNext');
          const isLast = state.mIndex === MATCHING_GAMES.length - 1;
          nextBtn.innerHTML = isLast
            ? 'Oyunu Bitir <span aria-hidden="true">➜</span>'
            : 'Sonraki Eşleştirme <span aria-hidden="true">➜</span>';
          nextBtn.classList.remove('hidden');
        } else {
          fb.classList.remove('hidden', 'try-again');
          fbEmoji.textContent = '✨';
          fbText.textContent = 'Harika eşleştirme! Devam et!';
          $('btnMatchNext').classList.add('hidden');
        }
      } else {
        SoundEngine.sfxWrong();
        [L.el, R.el].forEach((card) => {
          card.classList.remove('selected', 'wrong-try');
          void card.offsetWidth;
          card.classList.add('wrong-try');
          setTimeout(() => card.classList.remove('wrong-try'), 450);
        });
        fb.classList.remove('hidden');
        fb.classList.add('try-again');
        fbEmoji.textContent = '💡';
        fbText.textContent = 'Bu ikisi eşleşmedi, bir daha deneyelim!';
        $('btnMatchNext').classList.add('hidden');
      }
    }
  }

  function drawMatchLines() {
    const svg = $('matchLines');
    const board = $('matchBoard');
    if (!svg || !board) return;
    const bRect = board.getBoundingClientRect();
    if (bRect.width === 0 || bRect.height === 0) return;

    svg.setAttribute('viewBox', `0 0 ${bRect.width} ${bRect.height}`);
    svg.innerHTML = '';

    state.matchedPairs.forEach((mp) => {
      const lDot = mp.leftEl.querySelector('.match-dot').getBoundingClientRect();
      const rDot = mp.rightEl.querySelector('.match-dot').getBoundingClientRect();

      const x1 = lDot.left + lDot.width / 2 - bRect.left;
      const y1 = lDot.top + lDot.height / 2 - bRect.top;
      const x2 = rDot.left + rDot.width / 2 - bRect.left;
      const y2 = rDot.top + rDot.height / 2 - bRect.top;
      const cx = (x1 + x2) / 2;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', `M ${x1} ${y1} C ${cx} ${y1}, ${cx} ${y2}, ${x2} ${y2}`);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', mp.color);
      path.setAttribute('stroke-width', '7');
      path.setAttribute('stroke-linecap', 'round');
      path.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.18))';
      svg.appendChild(path);
    });
  }

  function goNextMatch() {
    SoundEngine.sfxClick();
    if (state.mIndex < MATCHING_GAMES.length - 1) {
      state.mIndex += 1;
      renderMatching();
    } else {
      finishGame();
    }
  }

  /* =========================================================
     7. START / END / REPLAY (NO CERTIFICATE!)
     ========================================================= */
  function startMode(mode) {
    state.mode = mode;
    state.stars = 0;
    state.qFirstTryScore = 0;
    state.mCompleted = 0;
    $('starCount').textContent = '0';
    SoundEngine.startMusic();
    SoundEngine.sfxClick();

    if (mode === 'match') {
      startMatching();
    } else {
      startQuiz();
    }
  }

  function finishGame() {
    SoundEngine.sfxFanfare();
    $('sumQuizTile').classList.toggle('hidden', state.mode === 'match');
    $('sumMatchTile').classList.toggle('hidden', state.mode === 'quiz');
    $('sumQuiz').textContent = `${state.qFirstTryScore} / ${QUIZ_QUESTIONS.length}`;
    $('sumMatch').textContent = `${state.mCompleted} / ${MATCHING_GAMES.length}`;
    $('sumStars').textContent = state.stars;

    const title = state.stars >= 16
      ? 'Süper Oynadın! 🎉'
      : state.stars >= 8
        ? 'Harika Oynadın! 🌟'
        : 'Tebrikler, Bitirdin! 😊';
    $('endTitle').textContent = title;

    showScreen('end');
    launchConfetti();
  }

  /* =========================================================
     8. EVENT WIRING
     ========================================================= */
  function init() {
    createStarsBackground();
    syncMusicButtons();

    $('btnStartAll').addEventListener('click', () => startMode('all'));
    $('btnOnlyQuiz').addEventListener('click', () => startMode('quiz'));
    $('btnOnlyMatch').addEventListener('click', () => startMode('match'));

    $('btnQuizNext').addEventListener('click', goNextQuestion);
    $('btnGoMatching').addEventListener('click', () => {
      SoundEngine.sfxClick();
      startMatching();
    });
    $('btnMatchNext').addEventListener('click', goNextMatch);

    $('btnReplay').addEventListener('click', () => startMode(state.mode));
    $('btnHome').addEventListener('click', () => {
      SoundEngine.sfxClick();
      showScreen('start');
    });
    $('btnEndHome').addEventListener('click', () => {
      SoundEngine.sfxClick();
      showScreen('start');
    });

    const onToggleMusic = () => {
      SoundEngine.toggleMusic();
      syncMusicButtons();
    };
    $('btnMusic').addEventListener('click', onToggleMusic);
    $('btnMusicStart').addEventListener('click', onToggleMusic);

    window.addEventListener('resize', () => {
      if (screens.match.classList.contains('active')) {
        drawMatchLines();
      }
    });
  }

  init();
})();
