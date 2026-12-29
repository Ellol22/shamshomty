(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};

  // =========================================================
  // 1) Cozy SVG Placeholder Postcard Art (when image === "")
  // =========================================================
  function svgUri(svg) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg.trim());
  }

  const PRESET_ART = {
    christmasEve: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#132630"/>
            <stop offset="100%" stop-color="#2a1622"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#g)"/>
        <circle cx="80" cy="54" r="2" fill="#fff7d6"/><circle cx="150" cy="40" r="2.5" fill="#fff7d6"/>
        <circle cx="260" cy="60" r="2" fill="#fff7d6"/><circle cx="330" cy="36" r="2.2" fill="#fff7d6"/>
        <circle cx="320" cy="84" r="28" fill="#ffe7b0" opacity="0.22"/>
        <circle cx="320" cy="84" r="18" fill="#fff1c9"/>
        <ellipse cx="200" cy="285" rx="230" ry="48" fill="#e8f2f7" opacity="0.9"/>
        <polygon points="200,72 140,210 260,210" fill="#1c5c42"/>
        <polygon points="200,115 128,238 272,238" fill="#164b35"/>
        <rect x="188" y="236" width="24" height="30" fill="#5e371b"/>
        <polygon points="200,56 205,70 220,70 208,79 212,92 200,84 188,92 192,79 180,70 195,70" fill="#ffd970"/>
        <circle cx="176" cy="176" r="5" fill="#f05a68"/><circle cx="222" cy="192" r="5" fill="#ffd970"/>
        <circle cx="164" cy="218" r="5" fill="#ffd970"/><circle cx="238" cy="222" r="5" fill="#f05a68"/>
        <circle cx="200" cy="146" r="4.5" fill="#fff2c2"/>
        <circle cx="92" cy="118" r="3" fill="#fff" opacity="0.75"/><circle cx="282" cy="140" r="3.5" fill="#fff" opacity="0.75"/>
        <circle cx="118" cy="190" r="2.5" fill="#fff" opacity="0.7"/><circle cx="308" cy="196" r="2.8" fill="#fff" opacity="0.75"/>
        <text x="200" y="276" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#6b1d2b" font-weight="bold">Christmas Together</text>
      </svg>`),

    coffeeDate: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b231b"/>
            <stop offset="100%" stop-color="#754132"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg)"/>
        <circle cx="200" cy="145" r="110" fill="#f7c87e" opacity="0.14"/>
        <rect x="0" y="218" width="400" height="82" fill="#2a1610"/>
        <!-- Two Cozy Mugs -->
        <rect x="112" y="150" width="66" height="72" rx="10" fill="#fff4e3"/>
        <path d="M178 164 Q202 164 202 186 Q202 208 178 208" fill="none" stroke="#fff4e3" stroke-width="10"/>
        <rect x="224" y="150" width="66" height="72" rx="10" fill="#a82a3b"/>
        <path d="M290 164 Q314 164 314 186 Q314 208 290 208" fill="none" stroke="#a82a3b" stroke-width="10"/>
        <!-- Hearts & Steam -->
        <path d="M135 138 Q128 118 140 104 Q150 92 140 80" fill="none" stroke="#ffe7c7" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
        <path d="M248 138 Q242 116 254 102 Q264 90 254 78" fill="none" stroke="#ffe7c7" stroke-width="3.5" stroke-linecap="round" opacity="0.65"/>
        <path d="M202 104 C202 90 184 88 184 102 C184 114 202 126 202 126 C202 126 220 114 220 102 C220 88 202 90 202 104 Z" fill="#f5b8c2"/>
        <text x="145" y="192" text-anchor="middle" font-size="22" fill="#9c2231">❤</text>
        <text x="257" y="192" text-anchor="middle" font-size="20" fill="#ffe09e">✦</text>
        <text x="200" y="264" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#f7dea0">Warm Coffee &amp; Laughs</text>
      </svg>`),

    winterWalk: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#193342"/>
            <stop offset="100%" stop-color="#3c6070"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sky)"/>
        <circle cx="96" cy="70" r="36" fill="#ffeab8" opacity="0.16"/>
        <circle cx="96" cy="70" r="22" fill="#fff2cf"/>
        <path d="M0 205 Q100 170 200 200 T400 190 L400 300 L0 300 Z" fill="#dfeefa"/>
        <path d="M0 232 Q120 212 240 238 T400 226 L400 300 L0 300 Z" fill="#f5fafe"/>
        <!-- Lamp post -->
        <rect x="298" y="96" width="6" height="128" fill="#1e2d35"/>
        <circle cx="301" cy="96" r="28" fill="#ffe29a" opacity="0.28"/>
        <circle cx="301" cy="96" r="9" fill="#fff5d1"/>
        <!-- Pine silhouettes -->
        <polygon points="48,142 22,208 74,208" fill="#163b36"/>
        <polygon points="354,150 330,206 378,206" fill="#163b36"/>
        <!-- Footprints & Heart -->
        <path d="M168 250 C168 240 156 238 156 248 C156 256 168 264 168 264 C168 264 180 256 180 248 C180 238 168 240 168 250 Z" fill="#c94b5b" opacity="0.85"/>
        <circle cx="145" cy="60" r="2.5" fill="#fff"/><circle cx="215" cy="46" r="2" fill="#fff"/>
        <circle cx="250" cy="116" r="2.8" fill="#fff" opacity="0.8"/><circle cx="180" cy="126" r="2.2" fill="#fff" opacity="0.8"/>
        <text x="200" y="282" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#1f3b47">Winter Walk</text>
      </svg>`),

    sunset: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="sunSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3f2042"/>
            <stop offset="52%" stop-color="#c45759"/>
            <stop offset="100%" stop-color="#f6bd78"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#sunSky)"/>
        <circle cx="200" cy="184" r="56" fill="#fff0c4" opacity="0.92"/>
        <circle cx="200" cy="184" r="82" fill="#ffe1a8" opacity="0.25"/>
        <rect x="0" y="206" width="400" height="94" fill="#2d1931"/>
        <ellipse cx="200" cy="212" rx="68" ry="6" fill="#ffd99a" opacity="0.65"/>
        <ellipse cx="200" cy="228" rx="46" ry="5" fill="#f5a976" opacity="0.5"/>
        <ellipse cx="200" cy="244" rx="28" ry="4" fill="#f5a976" opacity="0.35"/>
        <path d="M120 82 Q132 72 144 82 Q156 72 168 82" fill="none" stroke="#3c1b33" stroke-width="2.5" opacity="0.6"/>
        <text x="200" y="276" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#ffe2b0">Golden Hour</text>
      </svg>`),

    beachNight: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="seaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0f1f38"/>
            <stop offset="100%" stop-color="#2c536d"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#seaSky)"/>
        <path d="M292 52 A28 28 0 1 0 326 88 A22 22 0 1 1 292 52 Z" fill="#fff2c2"/>
        <circle cx="70" cy="48" r="2" fill="#fff"/><circle cx="130" cy="70" r="2.2" fill="#fff"/>
        <circle cx="205" cy="40" r="1.8" fill="#fff"/><circle cx="250" cy="76" r="2.4" fill="#fff"/>
        <rect x="0" y="188" width="400" height="112" fill="#123044"/>
        <path d="M0 210 Q100 194 200 210 T400 206 L400 300 L0 300 Z" fill="#1f4c63"/>
        <path d="M0 242 Q120 226 240 246 T400 240 L400 300 L0 300 Z" fill="#e9caa0"/>
        <text x="200" y="278" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#2b2016">Summer Nights</text>
      </svg>`),

    stargazing: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="ng" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#0b1024"/>
            <stop offset="100%" stop-color="#222a4d"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#ng)"/>
        <circle cx="66" cy="52" r="2.2" fill="#fff"/><circle cx="110" cy="94" r="1.6" fill="#fff"/>
        <circle cx="164" cy="46" r="2.8" fill="#ffe9a6"/><circle cx="230" cy="82" r="2" fill="#fff"/>
        <circle cx="288" cy="42" r="2.5" fill="#fff"/><circle cx="342" cy="96" r="2" fill="#ffe9a6"/>
        <circle cx="198" cy="128" r="1.8" fill="#fff"/><circle cx="94" cy="150" r="2.4" fill="#ffe9a6"/>
        <path d="M120 74 L268 128" stroke="#fff3c7" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>
        <circle cx="268" cy="128" r="4" fill="#fff"/>
        <path d="M0 220 Q120 180 240 218 T400 202 L400 300 L0 300 Z" fill="#101829"/>
        <text x="200" y="266" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#f7dea0">Under the Stars</text>
      </svg>`),

    holdingHands: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="hh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#5c1626"/>
            <stop offset="100%" stop-color="#19332d"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#hh)"/>
        <circle cx="200" cy="138" r="96" fill="#f7dea0" opacity="0.14"/>
        <path d="M200 112 C200 84 156 80 156 112 C156 144 200 176 200 176 C200 176 244 144 244 112 C244 80 200 84 200 112 Z" fill="#e25563"/>
        <circle cx="122" cy="84" r="3" fill="#ffe29a"/><circle cx="282" cy="78" r="3.5" fill="#ffe29a"/>
        <circle cx="104" cy="176" r="2.5" fill="#fff"/><circle cx="296" cy="182" r="2.8" fill="#fff"/>
        <text x="200" y="232" text-anchor="middle" font-family="Georgia,serif" font-size="22" fill="#ffe6ad">Always With You</text>
        <text x="200" y="262" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#f3d6cf">Forever My Safe Place</text>
      </svg>`),

    newYearSpark: svgUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
        <defs>
          <linearGradient id="ny" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#141122"/>
            <stop offset="100%" stop-color="#3c1624"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#ny)"/>
        <g stroke="#ffd978" stroke-width="2.5" stroke-linecap="round">
          <line x1="200" y1="54" x2="200" y2="82"/><line x1="200" y1="146" x2="200" y2="174"/>
          <line x1="140" y1="114" x2="168" y2="114"/><line x1="232" y1="114" x2="260" y2="114"/>
          <line x1="158" y1="72" x2="178" y2="92"/><line x1="222" y1="136" x2="242" y2="156"/>
          <line x1="242" y1="72" x2="222" y2="92"/><line x1="178" y1="136" x2="158" y2="156"/>
        </g>
        <circle cx="96" cy="96" r="3" fill="#ff8ea1"/><circle cx="306" cy="108" r="3" fill="#ffe18f"/>
        <circle cx="122" cy="196" r="2.5" fill="#fff"/><circle cx="282" cy="190" r="2.8" fill="#ff8ea1"/>
        <text x="200" y="232" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#ffe29a" font-weight="bold">2027</text>
        <text x="200" y="264" text-anchor="middle" font-family="Georgia,serif" font-size="16" fill="#fff1df">Here's To Us</text>
      </svg>`),
  };

  function getFallbackArt(item) {
    if (item && item.preset && PRESET_ART[item.preset]) return PRESET_ART[item.preset];
    return PRESET_ART.christmasEve;
  }

  function resolveImage(item) {
    if (item && item.image && item.image.trim() !== "") return item.image.trim();
    return getFallbackArt(item);
  }

  function buildImageCandidates(item) {
    const raw = item && item.image ? item.image.trim() : "";
    const fallback = getFallbackArt(item);
    if (!raw) return [fallback];
    const match = raw.match(/^(.*)\.(jpg|jpeg|png|webp)$/i);
    if (!match) return [raw, fallback];
    const base = match[1];
    const origExt = match[2].toLowerCase();
    const exts = [origExt, "jpg", "jpeg", "png", "webp"].filter(
      (ext, idx, arr) => arr.indexOf(ext) === idx
    );
    return [...exts.map((ext) => `${base}.${ext}`), fallback];
  }

  // Tries .jpg -> .jpeg -> .png -> .webp -> cute SVG fallback automatically
  function bindSmartImage(imgEl, item) {
    if (!imgEl) return;
    const candidates = buildImageCandidates(item);
    let idx = 0;
    imgEl.onerror = () => {
      idx += 1;
      if (idx < candidates.length) {
        imgEl.src = candidates[idx];
      } else {
        imgEl.onerror = null;
      }
    };
    imgEl.src = candidates[0];
  }

  // =========================================================
  // 2) Toast Helper
  // =========================================================
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-show"), 3200);
  }

  // =========================================================
  // 3) Christmas Background Music (Built-in Music Box + MP3)
  // =========================================================
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");

  const NOTE_FREQ = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
    Bb4: 466.16, Fs4: 369.99, R: 0,
  };

  // Gentle "We Wish You a Merry Christmas" music box melody
  const MELODY = [
    ["D4", 0.45], ["G4", 0.45], ["G4", 0.22], ["A4", 0.22], ["G4", 0.22], ["Fs4", 0.22],
    ["E4", 0.45], ["E4", 0.45], ["E4", 0.45],
    ["A4", 0.45], ["A4", 0.22], ["B4", 0.22], ["A4", 0.22], ["G4", 0.22],
    ["Fs4", 0.45], ["D4", 0.45], ["D4", 0.45],
    ["B4", 0.45], ["B4", 0.22], ["C5", 0.22], ["B4", 0.22], ["A4", 0.22],
    ["G4", 0.45], ["E4", 0.45], ["D4", 0.22], ["D4", 0.22],
    ["E4", 0.45], ["A4", 0.45], ["Fs4", 0.45], ["G4", 0.9],
    ["R", 0.45],
    // Soft second phrase (Jingle Bells chorus)
    ["E4", 0.3], ["E4", 0.3], ["E4", 0.6],
    ["E4", 0.3], ["E4", 0.3], ["E4", 0.6],
    ["E4", 0.3], ["G4", 0.3], ["C4", 0.4], ["D4", 0.2], ["E4", 0.9],
    ["F4", 0.3], ["F4", 0.3], ["F4", 0.4], ["F4", 0.2],
    ["F4", 0.3], ["E4", 0.3], ["E4", 0.3], ["E4", 0.2],
    ["E4", 0.3], ["D4", 0.3], ["D4", 0.3], ["E4", 0.3], ["D4", 0.55], ["G4", 0.65],
    ["R", 0.7],
  ];

  const MusicPlayer = {
    playing: false,
    mode: cfg.customAudioPath && cfg.customAudioPath.trim() ? "custom" : "synth",
    audioEl: null,
    ctx: null,
    timer: null,
    step: 0,

    init() {
      if (this.mode === "custom") {
        this.audioEl = new Audio(cfg.customAudioPath.trim());
        this.audioEl.loop = true;
        this.audioEl.volume = 0.5;
        this.audioEl.addEventListener("error", () => {
          this.mode = "synth";
          this.audioEl = null;
          showToast("مالقيناش ملف الصوت، شغّلنالك موسيقى الكريسماس المدمجة 🎶");
        });
      }
      this.updateUI();
    },

    playNote(freq, dur) {
      if (!this.ctx || freq <= 0) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const bell = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      bell.type = "triangle";
      bell.frequency.setValueAtTime(freq * 2, now);

      const bellGain = this.ctx.createGain();
      bellGain.gain.setValueAtTime(0.08, now);
      bellGain.gain.exponentialRampToValueAtTime(0.001, now + dur * 0.9);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur * 1.45);

      osc.connect(gain);
      bell.connect(bellGain);
      bellGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      bell.start(now);
      osc.stop(now + dur * 1.5);
      bell.stop(now + dur * 1.2);
    },

    scheduleNext() {
      if (!this.playing || this.mode !== "synth") return;
      const [note, dur] = MELODY[this.step % MELODY.length];
      this.playNote(NOTE_FREQ[note] || 0, dur);
      this.step += 1;
      this.timer = setTimeout(() => this.scheduleNext(), dur * 1000);
    },

    async start() {
      if (this.playing) return;
      if (this.mode === "custom" && this.audioEl) {
        try {
          await this.audioEl.play();
          this.playing = true;
          this.updateUI();
          return;
        } catch {
          this.mode = "synth";
        }
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.ctx) this.ctx = new AudioCtx();
      if (this.ctx.state === "suspended") await this.ctx.resume();
      this.playing = true;
      this.scheduleNext();
      this.updateUI();
    },

    stop() {
      this.playing = false;
      clearTimeout(this.timer);
      if (this.audioEl) this.audioEl.pause();
      this.updateUI();
    },

    toggle() {
      if (this.playing) this.stop();
      else this.start();
    },

    updateUI() {
      if (!musicToggle || !musicLabel) return;
      musicToggle.classList.toggle("is-playing", this.playing);
      musicToggle.setAttribute("aria-pressed", String(this.playing));
      const base = this.mode === "custom"
        ? (cfg.musicLabelCustom || "أغنيتنا")
        : (cfg.musicLabelBuiltIn || "موسيقى كريسماس هادية");
      musicLabel.textContent = this.playing ? base : "شغّلي الموسيقى";
    },
  };

  MusicPlayer.init();
  musicToggle?.addEventListener("click", () => MusicPlayer.toggle());

  // =========================================================
  // 4) Snowfall & Twinkling Stars Canvas
  // =========================================================
  const snowCanvas = document.getElementById("snowCanvas");
  const snowCtx = snowCanvas?.getContext("2d");
  let snowFlakes = [];
  let bgStars = [];

  function resizeCanvases() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;

    if (snowCanvas && snowCtx) {
      snowCanvas.width = w * dpr;
      snowCanvas.height = h * dpr;
      snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (fxCanvas && fxCtx) {
      fxCanvas.width = w * dpr;
      fxCanvas.height = h * dpr;
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const flakeCount = w < 640 ? 48 : 88;
    snowFlakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 2.8,
      vy: 0.45 + Math.random() * 1.15,
      vx: -0.35 + Math.random() * 0.7,
      wobble: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.55,
    }));

    bgStars = Array.from({ length: 40 }, () => ({
      x: Math.random() * w,
      y: Math.random() * (h * 0.65),
      r: 0.7 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function renderSnow(t) {
    if (!snowCtx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    snowCtx.clearRect(0, 0, w, h);

    // Gentle twinkling stars
    for (const s of bgStars) {
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 0.0018 + s.phase));
      snowCtx.fillStyle = `rgba(255, 240, 200, ${a.toFixed(2)})`;
      snowCtx.beginPath();
      snowCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      snowCtx.fill();
    }

    // Falling snow
    for (const f of snowFlakes) {
      f.wobble += 0.015;
      f.y += f.vy;
      f.x += f.vx + Math.sin(f.wobble) * 0.3;
      if (f.y > h + 6) {
        f.y = -8;
        f.x = Math.random() * w;
      }
      if (f.x > w + 6) f.x = -6;
      if (f.x < -6) f.x = w + 6;

      snowCtx.fillStyle = `rgba(255, 250, 245, ${f.alpha})`;
      snowCtx.beginPath();
      snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      snowCtx.fill();
    }
    requestAnimationFrame(renderSnow);
  }

  // =========================================================
  // 5) Fireworks, Sparkles & Floating Hearts Canvas
  // =========================================================
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas?.getContext("2d");
  let particles = [];
  let fxRunning = false;

  const FX_COLORS = ["#ffe18f", "#f26a7a", "#fff6df", "#7ce0be", "#ffb4c2", "#e6b963"];

  function spawnBurst(x, y, count = 42) {
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = 1.8 + Math.random() * 4.8;
      particles.push({
        kind: "spark",
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 2.8,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.014,
        color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)],
      });
    }
    ensureFxLoop();
  }

  function spawnHearts(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      particles.push({
        kind: "heart",
        x: x + (Math.random() - 0.5) * 44,
        y: y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -2.2 - Math.random() * 2.6,
        size: 14 + Math.random() * 14,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.008,
        color: Math.random() > 0.35 ? "#f05a6e" : "#ffd978",
      });
    }
    ensureFxLoop();
  }

  function launchFireworksShow() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    for (let i = 0; i < 4; i++) {
      setTimeout(() => {
        spawnBurst(w * (0.18 + Math.random() * 0.64), h * (0.18 + Math.random() * 0.34), 48);
      }, i * 320);
    }
  }

  function ensureFxLoop() {
    if (fxRunning) return;
    fxRunning = true;
    requestAnimationFrame(renderFx);
  }

  function renderFx() {
    if (!fxCtx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    fxCtx.clearRect(0, 0, w, h);

    particles = particles.filter((p) => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.kind === "spark") {
        p.vy += 0.055; // gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;
        fxCtx.globalAlpha = Math.max(0, p.alpha);
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        p.vy -= 0.015;
        p.alpha -= p.decay;
        fxCtx.globalAlpha = Math.max(0, p.alpha);
        fxCtx.fillStyle = p.color;
        fxCtx.font = `${p.size}px sans-serif`;
        fxCtx.textAlign = "center";
        fxCtx.fillText("❤", p.x, p.y);
      }
    }
    fxCtx.globalAlpha = 1;

    if (particles.length > 0) {
      requestAnimationFrame(renderFx);
    } else {
      fxRunning = false;
      fxCtx.clearRect(0, 0, w, h);
    }
  }

  resizeCanvases();
  window.addEventListener("resize", resizeCanvases);
  requestAnimationFrame(renderSnow);

  // =========================================================
  // 6) Hydrate Config Content
  // =========================================================
  document.title = cfg.pageTitle || document.title;
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && typeof text === "string") el.textContent = text;
  };

  const envBadgeEl = document.getElementById("envBadge");
  if (envBadgeEl) {
    const badgeText = cfg.envelope?.badge || "";
    envBadgeEl.textContent = badgeText;
    envBadgeEl.hidden = !badgeText.trim();
  }
  setText("envHint", cfg.envelope?.hint);
  setText("snowmanBubble", cfg.envelope?.snowmanBubble);
  setText("openLetterBtn", cfg.envelope?.openButton);
  setText("envStamp", cfg.envelope?.stampText);
  if (cfg.envelope?.subtitle) {
    const subEl = document.getElementById("heroSubName");
    if (subEl) {
      subEl.textContent = cfg.envelope.subtitle;
      subEl.setAttribute("dir", "ltr");
    }
  } else if (cfg.herName) {
    setText("heroSubName", `ليكِ يا ${cfg.herName}.. أحلى حاجة في سنتي`);
  }

  // Love Letter
  setText("letterDate", cfg.letter?.dateLabel);
  setText("letterGreeting", cfg.letter?.greeting);
  setText("letterClosing", cfg.letter?.closing);
  setText("letterSignature", cfg.letter?.signature || cfg.myName);
  setText("letterCta", cfg.letter?.ctaButton);

  const letterBody = document.getElementById("letterBody");
  if (letterBody && Array.isArray(cfg.letter?.paragraphs)) {
    letterBody.innerHTML = "";
    cfg.letter.paragraphs.forEach((pText) => {
      const p = document.createElement("p");
      p.textContent = pText;
      letterBody.appendChild(p);
    });
  }

  // Memories section headers
  setText("memoriesEyebrow", cfg.memoriesSection?.eyebrow);
  setText("memoriesTitle", cfg.memoriesSection?.title);
  setText("memoriesSubtitle", cfg.memoriesSection?.subtitle);

  // Tree section headers
  setText("treeEyebrow", cfg.treeSection?.eyebrow);
  setText("treeTitle", cfg.treeSection?.title);
  setText("treeSubtitle", cfg.treeSection?.subtitle);
  setText("hangAllBtn", cfg.treeSection?.hangAllLabel);
  setText("resetTreeBtn", cfg.treeSection?.resetLabel);

  // Promises section headers
  setText("promisesEyebrow", cfg.promisesSection?.eyebrow);
  setText("promisesTitle", cfg.promisesSection?.title);
  setText("promisesSubtitle", cfg.promisesSection?.subtitle);

  // Finale
  setText("finaleEn", cfg.finale?.englishHeadline);
  setText("finaleAr", cfg.finale?.arabicHeadline);
  setText("finaleSubtext", cfg.finale?.subtext);
  setText("fireworksBtn", cfg.finale?.buttonText);
  setText("replayEnvelopeLink", cfg.finale?.replayEnvelopeText);
  setText("siteFooter", cfg.finale?.footerText);

  // =========================================================
  // 7) Envelope & Snowman Interaction
  // =========================================================
  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const waxSeal = document.getElementById("waxSeal");
  const openLetterBtn = document.getElementById("openLetterBtn");
  const closeLetterBtn = document.getElementById("closeLetterBtn");
  const letterCard = document.getElementById("letterCard");
  const snowmanBtn = document.getElementById("snowmanBtn");
  const replayEnvelopeLink = document.getElementById("replayEnvelopeLink");

  let envelopeOpened = false;

  function openEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelopeWrapper?.classList.add("is-open");
    envelopeWrapper?.setAttribute("aria-expanded", "true");

    // Start music on user gesture!
    MusicPlayer.start();

    // Sparkles at wax seal position
    if (waxSeal) {
      const rect = waxSeal.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 34);
      spawnHearts(rect.left + rect.width / 2, rect.top, 8);
    }

    setTimeout(() => {
      envelopeStage?.classList.add("is-hidden");
      letterCard?.classList.add("is-visible");
      letterCard?.setAttribute("aria-hidden", "false");
      letterCard?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 950);
  }

  function resetEnvelope() {
    envelopeOpened = false;
    letterCard?.classList.remove("is-visible");
    letterCard?.setAttribute("aria-hidden", "true");
    envelopeStage?.classList.remove("is-hidden");
    envelopeWrapper?.classList.remove("is-open");
    envelopeWrapper?.setAttribute("aria-expanded", "false");
    // Re-trigger paragraph animations on next open
    const body = document.getElementById("letterBody");
    if (body) {
      const clone = body.cloneNode(true);
      body.replaceWith(clone);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  envelopeWrapper?.addEventListener("click", openEnvelope);
  envelopeWrapper?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
  waxSeal?.addEventListener("click", (e) => {
    e.stopPropagation();
    openEnvelope();
  });
  openLetterBtn?.addEventListener("click", openEnvelope);
  closeLetterBtn?.addEventListener("click", resetEnvelope);
  replayEnvelopeLink?.addEventListener("click", (e) => {
    e.preventDefault();
    resetEnvelope();
  });

  // Cute Snowman Easter Egg
  const snowmanQuotes = [
    "كل سنة وإنتِ طيبة يا أحلى قمر ⛄",
    "افتحي الظرف، فيه مفاجأة من القلب 💌",
    "إنتِ أحلى هدية في الكريسماس كله 🎁",
    "يارب سنتك الجديدة كلها ضحك وحب ✨",
  ];
  let quoteIdx = 0;
  snowmanBtn?.addEventListener("click", () => {
    quoteIdx = (quoteIdx + 1) % snowmanQuotes.length;
    setText("snowmanBubble", snowmanQuotes[quoteIdx]);
    const rect = snowmanBtn.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top + 30, 5);
  });

  // =========================================================
  // 8) Lightbox Modal
  // =========================================================
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxDate = document.getElementById("lightboxDate");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxUnhangBtn = document.getElementById("lightboxUnhangBtn");
  let activeTreePhotoId = null;

  function openLightbox({ img, date, title, caption, treePhotoId = null }) {
    if (!lightbox) return;
    lightboxImg.src = img;
    lightboxImg.alt = title || "صورة من ذكرياتنا";
    lightboxDate.textContent = date || "";
    lightboxDate.hidden = !date;
    lightboxTitle.textContent = title || "";
    lightboxTitle.hidden = !title;
    lightboxCaption.textContent = caption || "";
    lightboxCaption.hidden = !caption;
    activeTreePhotoId = treePhotoId;
    if (lightboxUnhangBtn) lightboxUnhangBtn.hidden = !treePhotoId;
    const metaEl = lightbox.querySelector(".lightbox-meta");
    if (metaEl) metaEl.hidden = !date && !title && !caption && !treePhotoId;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeTreePhotoId = null;
  }

  lightboxBackdrop?.addEventListener("click", closeLightbox);
  lightboxClose?.addEventListener("click", closeLightbox);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // =========================================================
  // 9) Render 2026 Memories Timeline
  // =========================================================
  const timeline = document.getElementById("memoriesTimeline");
  if (timeline && Array.isArray(cfg.memories)) {
    cfg.memories.forEach((m) => {
      const src = resolveImage(m);
      const item = document.createElement("article");
      item.className = "memory-item reveal";
      item.innerHTML = `
        <span class="memory-dot" aria-hidden="true"></span>
        <div class="polaroid-card" role="button" tabindex="0">
          <div class="polaroid-photo">
            <img alt="${m.title || "ذكرى من ذكرياتنا"}" loading="lazy" />
            ${m.tag ? `<span class="polaroid-tag">${m.tag}</span>` : ""}
          </div>
          ${m.date ? `<span class="polaroid-date">${m.date}</span>` : ""}
          ${m.title ? `<h3>${m.title}</h3>` : ""}
          ${m.caption ? `<p>${m.caption}</p>` : ""}
        </div>
      `;
      const imgEl = item.querySelector("img");
      bindSmartImage(imgEl, m);
      const card = item.querySelector(".polaroid-card");
      const open = () =>
        openLightbox({
          img: imgEl?.currentSrc || imgEl?.src || src,
          date: m.date,
          title: m.title,
          caption: m.caption,
        });
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
      timeline.appendChild(item);
    });
  }

  // =========================================================
  // 10) Interactive Christmas Tree (Tap OR Drag to Hang!)
  // =========================================================
  const TREE_SLOTS = [
    { x: 50, y: 20 },
    { x: 41, y: 36 },
    { x: 59, y: 36 },
    { x: 35, y: 51 },
    { x: 50, y: 48 },
    { x: 65, y: 51 },
    { x: 27, y: 68 },
    { x: 42, y: 66 },
    { x: 58, y: 66 },
    { x: 73, y: 68 },
  ];

  const treePhotos = Array.isArray(cfg.treePhotos) ? cfg.treePhotos.slice(0, TREE_SLOTS.length) : [];
  const hungMap = new Map(); // photoId -> slotIndex

  const treeStage = document.getElementById("treeStage");
  const ornamentLayer = document.getElementById("ornamentLayer");
  const photoTray = document.getElementById("photoTray");
  const hungCountEl = document.getElementById("hungCount");
  const totalCountEl = document.getElementById("totalCount");
  const treeCompleteBanner = document.getElementById("treeCompleteBanner");
  const hangAllBtn = document.getElementById("hangAllBtn");
  const resetTreeBtn = document.getElementById("resetTreeBtn");
  const treeStarBtn = document.getElementById("treeStarBtn");

  if (totalCountEl) totalCountEl.textContent = String(treePhotos.length);

  function renderSlots() {
    if (!ornamentLayer) return;
    ornamentLayer.innerHTML = "";
    treePhotos.forEach((_, idx) => {
      const slot = TREE_SLOTS[idx];
      const el = document.createElement("div");
      el.className = "ornament-slot";
      el.dataset.slotIndex = String(idx);
      el.style.setProperty("--x", `${slot.x}%`);
      el.style.setProperty("--y", `${slot.y}%`);
      el.textContent = "+";
      ornamentLayer.appendChild(el);
    });
  }

  function renderTray() {
    if (!photoTray) return;
    photoTray.innerHTML = "";
    treePhotos.forEach((photo) => {
      const src = resolveImage(photo);
      const card = document.createElement("div");
      card.className = "tray-card";
      card.dataset.photoId = photo.id;
      card.draggable = true;
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
      card.setAttribute("aria-label", photo.label ? `علّقي صورة ${photo.label}` : "علّقي الصورة على الشجرة");
      card.innerHTML = `
        <img alt="${photo.label || "صورة من ذكرياتنا"}" />
        ${photo.label ? `<span>${photo.label}</span>` : ""}
      `;
      bindSmartImage(card.querySelector("img"), photo);

      // Tap / Click to hang
      card.addEventListener("click", () => {
        if (hungMap.has(photo.id)) return;
        hangPhoto(photo.id, card);
      });
      card.addEventListener("keydown", (e) => {
        if ((e.key === "Enter" || e.key === " ") && !hungMap.has(photo.id)) {
          e.preventDefault();
          hangPhoto(photo.id, card);
        }
      });

      // Desktop Drag & Drop
      card.addEventListener("dragstart", (e) => {
        if (hungMap.has(photo.id)) {
          e.preventDefault();
          return;
        }
        e.dataTransfer?.setData("text/plain", photo.id);
        ornamentLayer?.querySelectorAll(".ornament-slot:not(.is-filled)").forEach((s) => {
          s.classList.add("is-highlight");
        });
      });
      card.addEventListener("dragend", () => {
        treeStage?.classList.remove("is-dragover");
        ornamentLayer?.querySelectorAll(".ornament-slot").forEach((s) => {
          s.classList.remove("is-highlight");
        });
      });

      photoTray.appendChild(card);
    });
  }

  function getNextFreeSlotIndex() {
    const used = new Set(hungMap.values());
    for (let i = 0; i < treePhotos.length; i++) {
      if (!used.has(i)) return i;
    }
    return -1;
  }

  function hangPhoto(photoId, sourceCardEl = null) {
    if (hungMap.has(photoId)) return;
    const photo = treePhotos.find((p) => p.id === photoId);
    const slotIdx = getNextFreeSlotIndex();
    if (!photo || slotIdx < 0 || !ornamentLayer) return;

    const slot = TREE_SLOTS[slotIdx];
    const slotEl = ornamentLayer.querySelector(`[data-slot-index="${slotIdx}"]`);
    const trayCard = sourceCardEl || photoTray?.querySelector(`[data-photo-id="${photoId}"]`);
    const trayImg = trayCard?.querySelector("img");
    const src = trayImg?.currentSrc || trayImg?.src || resolveImage(photo);

    hungMap.set(photoId, slotIdx);
    trayCard?.classList.add("is-hung");
    slotEl?.classList.add("is-filled");

    const mountOrnament = () => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hung-ornament";
      btn.dataset.photoId = photo.id;
      btn.style.setProperty("--x", `${slot.x}%`);
      btn.style.setProperty("--y", `${slot.y}%`);
      btn.style.setProperty("--orn-accent", photo.accent || "#e6b963");
      btn.style.setProperty("--sway-dur", `${(3.6 + Math.random() * 1.4).toFixed(2)}s`);
      btn.setAttribute("aria-label", `افتحي صورة ${photo.label}`);
      btn.innerHTML = `
        <span class="hung-string" aria-hidden="true"></span>
        <span class="hung-cap" aria-hidden="true"></span>
        <span class="hung-frame ${photo.shape === "circle" ? "shape-circle" : ""}">
          <img src="${src}" alt="${photo.label || ""}" />
        </span>
      `;
      const ornImg = btn.querySelector("img");
      if (!src.startsWith("data:")) bindSmartImage(ornImg, photo);
      btn.addEventListener("click", () => {
        openLightbox({
          img: ornImg?.currentSrc || ornImg?.src || src,
          date: "ذكرى على شجرتنا 🎄",
          title: photo.label,
          caption: photo.caption,
          treePhotoId: photo.id,
        });
      });
      ornamentLayer.appendChild(btn);

      // Tiny golden sparkle on hanging
      const r = btn.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 14);
    };

    // Smooth flying shrink animation from tray card to tree branch
    if (trayCard && slotEl) {
      const fromRect = trayCard.getBoundingClientRect();
      const layerRect = ornamentLayer.getBoundingClientRect();
      const targetX = layerRect.left + (slot.x / 100) * layerRect.width - 24;
      const targetY = layerRect.top + (slot.y / 100) * layerRect.height + 10;

      const ghost = document.createElement("div");
      ghost.className = "flying-photo";
      ghost.style.left = `${fromRect.left}px`;
      ghost.style.top = `${fromRect.top}px`;
      ghost.style.width = `${fromRect.width}px`;
      ghost.style.height = `${fromRect.height}px`;
      ghost.innerHTML = `<img src="${src}" alt="" />`;
      document.body.appendChild(ghost);

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          ghost.style.left = `${targetX}px`;
          ghost.style.top = `${targetY}px`;
          ghost.style.width = "48px";
          ghost.style.height = photo.shape === "circle" ? "48px" : "68px";
          ghost.style.opacity = "0.85";
        });
      });

      setTimeout(() => {
        ghost.remove();
        mountOrnament();
        updateTreeStatus();
      }, 540);
    } else {
      mountOrnament();
      updateTreeStatus();
    }
  }

  function unhangPhoto(photoId) {
    const slotIdx = hungMap.get(photoId);
    if (slotIdx === undefined) return;
    hungMap.delete(photoId);
    ornamentLayer?.querySelector(`.hung-ornament[data-photo-id="${photoId}"]`)?.remove();
    ornamentLayer?.querySelector(`.ornament-slot[data-slot-index="${slotIdx}"]`)?.classList.remove("is-filled");
    photoTray?.querySelector(`.tray-card[data-photo-id="${photoId}"]`)?.classList.remove("is-hung");
    updateTreeStatus();
  }

  function updateTreeStatus() {
    const count = hungMap.size;
    if (hungCountEl) hungCountEl.textContent = String(count);

    const complete = count > 0 && count === treePhotos.length;
    treeStage?.classList.toggle("is-complete", complete);
    if (treeCompleteBanner) {
      treeCompleteBanner.textContent = complete
        ? (cfg.treeSection?.completeMessage || "شجرتنا نورت بيكِ وبذكرياتنا! 🌟")
        : "";
    }
    if (complete) {
      const rect = treeStage.getBoundingClientRect();
      spawnBurst(rect.left + rect.width / 2, rect.top + 80, 52);
      spawnHearts(rect.left + rect.width / 2, rect.top + 130, 12);
    }
  }

  // Drag-over & Drop on tree stage
  treeStage?.addEventListener("dragover", (e) => {
    e.preventDefault();
    treeStage.classList.add("is-dragover");
  });
  treeStage?.addEventListener("dragleave", () => {
    treeStage.classList.remove("is-dragover");
  });
  treeStage?.addEventListener("drop", (e) => {
    e.preventDefault();
    treeStage.classList.remove("is-dragover");
    const photoId = e.dataTransfer?.getData("text/plain");
    if (photoId) hangPhoto(photoId);
  });

  // Hang All button
  hangAllBtn?.addEventListener("click", () => {
    const remaining = treePhotos.filter((p) => !hungMap.has(p.id));
    if (!remaining.length) {
      showToast("كل الصور متعلقة خلاص على الشجرة 🎄");
      return;
    }
    remaining.forEach((p, idx) => {
      setTimeout(() => hangPhoto(p.id), idx * 210);
    });
  });

  // Reset button
  resetTreeBtn?.addEventListener("click", () => {
    hungMap.clear();
    renderSlots();
    photoTray?.querySelectorAll(".tray-card").forEach((c) => c.classList.remove("is-hung"));
    updateTreeStatus();
  });

  // Unhang from Lightbox
  lightboxUnhangBtn?.addEventListener("click", () => {
    if (activeTreePhotoId) {
      unhangPhoto(activeTreePhotoId);
      closeLightbox();
    }
  });

  // Tree Star Easter Egg
  treeStarBtn?.addEventListener("click", () => {
    const rect = treeStarBtn.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
    spawnHearts(rect.left + rect.width / 2, rect.top + rect.height / 2, 10);
    showToast("إنتِ نجمة شجرتي وسنتي الجديدة 🌟❤️");
  });

  renderSlots();
  renderTray();

  // =========================================================
  // 11) 2027 Promises Flip Cards
  // =========================================================
  const promisesGrid = document.getElementById("promisesGrid");
  if (promisesGrid && Array.isArray(cfg.promises)) {
    cfg.promises.forEach((p) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "flip-card reveal";
      card.setAttribute("aria-pressed", "false");
      card.innerHTML = `
        <div class="flip-inner">
          <div class="flip-front">
            <span class="flip-icon">${p.frontIcon || "✨"}</span>
            <h3>${p.frontTitle || ""}</h3>
            <small>اضغطي عشان تقلبي الكارت</small>
          </div>
          <div class="flip-back">
            <p>${p.backText || ""}</p>
          </div>
        </div>
      `;
      card.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        card.setAttribute("aria-pressed", String(flipped));
      });
      promisesGrid.appendChild(card);
    });
  }

  // =========================================================
  // 12) Countdown to 2027 & Finale Actions
  // =========================================================
  const countdownBox = document.getElementById("countdownBox");
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const targetDate = new Date(cfg.finale?.targetYearIso || "2027-01-01T00:00:00");

  function pad(n) {
    return String(Math.max(0, Math.floor(n))).padStart(2, "0");
  }

  function updateCountdown() {
    if (!countdownBox) return;
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) {
      countdownBox.classList.add("is-celebrating");
      countdownBox.textContent = cfg.finale?.afterMidnightTitle || "Happy New Year 2027! 🎉";
      return;
    }
    const days = diff / 86400000;
    const hours = (diff % 86400000) / 3600000;
    const minutes = (diff % 3600000) / 60000;
    const seconds = (diff % 60000) / 1000;
    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  document.getElementById("fireworksBtn")?.addEventListener("click", () => {
    MusicPlayer.start();
    launchFireworksShow();
    showToast("كل سنة وإحنا مع بعض يا أحلى حاجة في الدنيا 🎆❤️");
  });

  let heartsSent = 0;
  const heartCounter = document.getElementById("heartCounter");
  const sendHeartBtn = document.getElementById("sendHeartBtn");
  sendHeartBtn?.addEventListener("click", () => {
    heartsSent += 1;
    if (heartCounter) heartCounter.textContent = String(heartsSent);
    const rect = sendHeartBtn.getBoundingClientRect();
    spawnHearts(rect.left + rect.width / 2, rect.top, 9);
    if (heartsSent === 10) showToast("10 قلوب؟ بحبك قد السما كلها 🥹❤️");
  });

  // =========================================================
  // 13) Scroll Reveal Observer
  // =========================================================
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();
