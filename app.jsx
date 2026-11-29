const { useState, useEffect, useRef, useMemo, useCallback } = React;
const { motion, AnimatePresence } = window.Motion;
const C = window.BIRTHDAY_CONFIG;
const REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- storage ---------- */
const STORE = "bday-surprise-v1";
const LOCK_TTL = 5 * 60 * 1000;
const loadStore = () => {
  try {
    const d = JSON.parse(localStorage.getItem(STORE)) || {};
    if (d.unlocked && (!d.unlockedAt || Date.now() - d.unlockedAt > LOCK_TTL)) {
      localStorage.removeItem(STORE);
      return {};
    }
    return d;
  } catch (e) { return {}; }
};
const saveStore = (s) => { try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) { } };

/* ---------- placeholder photos ---------- */
const PH_HUES = [["#F9C9D6", "#D8C3F0"], ["#FBD9C9", "#F3B6CB"], ["#D7CBF3", "#F6CFE0"], ["#F8E1C4", "#E7B9D3"], ["#CDE0F5", "#E2C8F2"], ["#F6C3CF", "#F7E3C8"]];
function photoSrc(src, i, label) {
  if (src) return src;
  const [a, b] = PH_HUES[i % PH_HUES.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="310" cy="90" r="46" fill="#fff" opacity=".35"/><path d="M0 330 L110 220 L190 290 L270 200 L400 320 L400 400 L0 400Z" fill="#fff" opacity=".35"/><path d="M200 175c-14-26-58-22-58 10 0 28 40 50 58 66 18-16 58-38 58-66 0-32-44-36-58-10z" fill="#fff" opacity=".9"/><text x="200" y="300" font-family="Georgia,serif" font-size="22" fill="#6b4a75" text-anchor="middle" opacity=".75">${label || "Your photo here"}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

/* ---------- confetti & fireworks (lightweight canvas) ---------- */
const PALETTE = ["#F49AB8", "#C9A8F0", "#E8C57E", "#FFD6E3", "#B6E0F2", "#FFFFFF", "#E77FA3"];
function makeCanvas() {
  const c = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  Object.assign(c.style, { position: "fixed", inset: "0", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 9999 });
  document.body.appendChild(c);
  const ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
  return { c, ctx };
}
function confetti(count = 150) {
  if (REDUCED) count = 40;
  const { c, ctx } = makeCanvas();
  const W = innerWidth, H = innerHeight;
  const ps = Array.from({ length: count }, () => ({
    x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.45,
    vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 15 - 5,
    s: Math.random() * 7 + 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3,
    col: PALETTE[(Math.random() * PALETTE.length) | 0], shape: Math.random() < 0.25 ? "heart" : Math.random() < 0.5 ? "c" : "r",
  }));
  const start = performance.now();
  (function tick(t) {
    ctx.clearRect(0, 0, W, H);
    ps.forEach((p) => {
      p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col;
      if (p.shape === "r") ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      else if (p.shape === "c") { ctx.beginPath(); ctx.arc(0, 0, p.s / 2.6, 0, 7); ctx.fill(); }
      else { ctx.font = p.s * 2 + "px serif"; ctx.fillText("♥", -p.s / 2, p.s / 2); }
      ctx.restore();
    });
    if (t - start < 4200) requestAnimationFrame(tick); else c.remove();
  })(start);
}
function fireworks(duration = 4500) {
  const { c, ctx } = makeCanvas();
  const W = innerWidth, H = innerHeight;
  const rockets = [], sparks = [];
  const start = performance.now(); let last = 0;
  (function tick(t) {
    if (t - start < duration && t - last > (REDUCED ? 900 : 420)) {
      last = t;
      rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vy: -(H / 70 + Math.random() * 4), ty: H * (0.15 + Math.random() * 0.3), col: PALETTE[(Math.random() * PALETTE.length) | 0] });
    }
    ctx.globalCompositeOperation = "destination-out"; ctx.fillStyle = "rgba(0,0,0,.22)"; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i]; r.y += r.vy; r.vy *= 0.985;
      ctx.fillStyle = r.col; ctx.beginPath(); ctx.arc(r.x, r.y, 2.2, 0, 7); ctx.fill();
      if (r.y <= r.ty) {
        const n = REDUCED ? 30 : 70;
        for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2, sp = Math.random() * 4 + 2; sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, col: Math.random() < 0.3 ? "#FFF3D6" : r.col }); }
        rockets.splice(i, 1);
      }
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.vy += 0.05; s.vx *= 0.98; s.vy *= 0.98; s.x += s.vx; s.y += s.vy; s.life -= 0.012;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life; ctx.fillStyle = s.col; ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    if (t - start < duration + 2500 || sparks.length) requestAnimationFrame(tick); else c.remove();
  })(start);
}

/* ---------- music: built-in music-box Happy Birthday (Web Audio) ---------- */
class MusicBox {
  constructor() { this.ctx = null; this.playing = false; }
  freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  note(m, t, len, vol = 0.22, bass = false) {
    const ctx = this.ctx, g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + (bass ? 1.2 : 1.6));
    g.connect(this.master);
    [[1, "sine", 1], [2, "triangle", bass ? 0.12 : 0.25], [3, "sine", bass ? 0 : 0.08]].forEach(([mul, type, amp]) => {
      if (!amp) return;
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = type; o.frequency.value = this.freq(m) * mul; og.gain.value = amp;
      o.connect(og); og.connect(g); o.start(t); o.stop(t + len + 1.8);
    });
  }
  song(t0) {
    const B = 0.55;
    const mel = [[67, .75], [67, .25], [69, 1], [67, 1], [72, 1], [71, 2], [67, .75], [67, .25], [69, 1], [67, 1], [74, 1], [72, 2], [67, .75], [67, .25], [79, 1], [76, 1], [72, 1], [71, 1], [69, 2], [77, .75], [77, .25], [76, 1], [72, 1], [74, 1], [72, 3]];
    const bass = [[48, 1], [43, 4], [43, 7], [48, 10], [48, 13], [53, 17], [48, 20], [43, 22], [48, 23]];
    let t = 0; mel.forEach(([m, d]) => { this.note(m, t0 + t * B, d * B); t += d; });
    bass.forEach(([m, at]) => this.note(m, t0 + at * B, 2 * B, 0.12, true));
    return t * B;
  }
  loop() {
    if (!this.playing) return;
    const len = this.song(this.next); this.next += len + 2.2;
    this.timer = setTimeout(() => this.loop(), Math.max(0, (this.next - this.ctx.currentTime - 1.2) * 1000));
  }
  start() {
    this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
    this.ctx.resume();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.55; this.master.connect(this.ctx.destination);
    this.playing = true; this.next = this.ctx.currentTime + 0.15; this.loop();
  }
  stop() {
    this.playing = false; clearTimeout(this.timer);
    if (this.master) { const m = this.master; m.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08); setTimeout(() => m.disconnect(), 500); }
  }
}

function useMusic() {
  const [on, setOn] = useState(true);
  const onRef = useRef(true);
  const box = useRef(null), audio = useRef(null);
  const playNow = useCallback(() => {
    if (!onRef.current) return;
    try {
      if (C.music && C.music.src) {
        if (!audio.current) { audio.current = new Audio(C.music.src); audio.current.loop = true; audio.current.volume = 0.6; }
        audio.current.play().catch(() => { });
      } else {
        box.current = box.current || new MusicBox();
        if (!box.current.playing) box.current.start();
        else if (box.current.ctx && box.current.ctx.state === "suspended") box.current.ctx.resume().catch(() => { });
      }
    } catch (e) { }
  }, []);
  useEffect(() => {
    playNow();
    const wake = () => playNow();
    ["pointerdown", "touchstart", "click", "keydown"].forEach((ev) => document.addEventListener(ev, wake, { passive: true }));
    return () => { ["pointerdown", "touchstart", "click", "keydown"].forEach((ev) => document.removeEventListener(ev, wake)); };
  }, [playNow]);
  const toggle = useCallback(() => {
    setOn((prev) => {
      const next = !prev;
      onRef.current = next;
      try {
        if (C.music && C.music.src) {
          if (!audio.current) { audio.current = new Audio(C.music.src); audio.current.loop = true; audio.current.volume = 0.6; }
          next ? audio.current.play().catch(() => { }) : audio.current.pause();
        } else {
          box.current = box.current || new MusicBox();
          next ? box.current.start() : box.current.stop();
        }
      } catch (e) { }
      return next;
    });
  }, []);
  return [on, toggle];
}

/* ---------- time zones & distance ---------- */
function partsIn(tz, d = new Date()) {
  try {
    const o = {};
    new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(d).forEach((p) => { if (p.type !== "literal") o[p.type] = +p.value; });
    if (o.hour === 24) o.hour = 0;
    return o;
  } catch (e) {
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate(), hour: d.getHours(), minute: d.getMinutes() };
  }
}
function tzOffsetMin(tz, d = new Date()) {
  const p = partsIn(tz, d);
  const utcMin = Math.floor(d.getTime() / 60000);
  return Math.round(Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) / 60000 - utcMin);
}
function dayNumber(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 86400000); }
function todayIn(tz) { const p = partsIn(tz); return dayNumber(p.year, p.month, p.day); }
function parseDay(s) { const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s || ""); return m ? dayNumber(+m[1], +m[2], +m[3]) : null; }
function fmtTime(tz, d) {
  try { return new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" }).format(d); }
  catch (e) { return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); }
}
function fmtDay(tz, d) {
  try { return new Intl.DateTimeFormat("en-US", { timeZone: tz, weekday: "short", day: "numeric", month: "short" }).format(d); }
  catch (e) { return d.toDateString(); }
}
function partOfDay(h) { return h < 5 ? "late night 🌙" : h < 12 ? "morning ☀️" : h < 17 ? "afternoon 🌤️" : h < 21 ? "evening 🌇" : "night 🌙"; }
function kmBetween([a1, o1], [a2, o2]) {
  const R = 6371, r = Math.PI / 180, dA = (a2 - a1) * r, dO = (o2 - o1) * r;
  const h = Math.sin(dA / 2) ** 2 + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(dO / 2) ** 2;
  return Math.round((2 * R * Math.asin(Math.sqrt(h))) / 10) * 10;
}
const KM = C.her && C.me ? kmBetween(C.her.coords, C.me.coords) : 0;
const KM_TXT = KM.toLocaleString("en-US");

function useNow(ms = 15000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), ms); return () => clearInterval(t); }, [ms]);
  return now;
}

function Clock({ who, now }) {
  const p = partsIn(who.timeZone, now);
  return (
    <div className="clock">
      {who.avatar && (
        <img src={who.avatar} alt={who.label} className="w-14 h-14 rounded-full object-cover mx-auto mb-2 shadow-md" style={{ border: "2px solid var(--rose)" }} />
      )}
      <div className="clock-who">{who.flag} {who.label}</div>
      <div className="clock-time">{fmtTime(who.timeZone, now)}</div>
      <div className="clock-city">{who.city}</div>
      <div className="clock-sub">{fmtDay(who.timeZone, now)} · {partOfDay(p.hour)}</div>
    </div>
  );
}

function HugButton({ onHug }) {
  const [p, setP] = useState(0);
  const raf = useRef(0), t0 = useRef(0);
  const HOLD = 1200;
  const stop = () => { cancelAnimationFrame(raf.current); raf.current = 0; setP(0); };
  const start = (e) => {
    e.preventDefault();
    if (raf.current) return;
    t0.current = performance.now();
    const tick = (t) => {
      const v = Math.min(1, (t - t0.current) / HOLD);
      setP(v);
      if (v >= 1) { raf.current = 0; setP(0); onHug(); return; }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return (
    <button className="hug-btn" onPointerDown={start} onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onContextMenu={(e) => e.preventDefault()}
      onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) onHug(); }} aria-label="Send a virtual hug">
      <span className="hug-fill" style={{ transform: `scaleX(${p})` }} />
      <span className="relative">{p > 0 ? "Keep holding… 🤍" : C.distance.hugButton}</span>
    </button>
  );
}

function DistanceCard({ hugs, onHug }) {
  const now = useNow();
  if (!C.her || !C.me) return null;
  const diff = tzOffsetMin(C.me.timeZone, now) - tzOffsetMin(C.her.timeZone, now);
  const h = Math.floor(Math.abs(diff) / 60), m = Math.abs(diff) % 60;
  const gap = `${h ? h + "h" : ""}${h && m ? " " : ""}${m ? m + "m" : ""}`;
  const aheadTxt = diff === 0 ? "Same time zone for once!" : diff > 0 ? `I’m ${gap} ahead of you` : `You’re ${gap} ahead of me`;
  const today = todayIn(C.her.timeZone);
  const first = parseDay(C.firstTalkDate), meet = parseDay(C.meetDate);
  const talking = first !== null && today >= first ? today - first : null;
  const toMeet = meet !== null ? meet - today : null;
  return (
    <motion.section className="glass rounded-3xl max-w-xl mx-auto mt-8 px-4 sm:px-6 py-5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} aria-label="The distance between us">
      <h2 className="script text-center" style={{ fontSize: "clamp(1.9rem, 8vw, 2.4rem)", lineHeight: 1.1 }}>{C.distance.title}</h2>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <Clock who={C.her} now={now} />
        <Clock who={C.me} now={now} />
      </div>
      <div className="route mt-4" aria-hidden="true">
        <span className="route-dot" />
        <span className="route-line"><span className="route-plane">✈️</span></span>
        <span className="route-dot" />
      </div>
      <p className="text-center font-medium mt-1">≈ {KM_TXT} km between {C.her.city} &amp; {C.me.city}</p>
      <p className="text-center text-sm soft">{aheadTxt}</p>
      <div className="grid grid-cols-2 gap-3 mt-4 text-center">
        <div className="stat"><div className="stat-n">{talking !== null ? talking.toLocaleString("en-US") : "♾️"}</div><div className="stat-l">days of talking to you</div></div>
        <div className="stat">
          <div className="stat-n">{toMeet === null ? "Soon" : toMeet > 0 ? toMeet.toLocaleString("en-US") : toMeet === 0 ? "Today!" : "💞"}</div>
          <div className="stat-l">{toMeet === null ? "until we finally meet 🤍" : toMeet > 0 ? (toMeet === 1 ? "day until I see you" : "days until I see you") : toMeet === 0 ? "we finally meet" : "since we finally met"}</div>
        </div>
      </div>
      {C.distance.midnightNote && <p className="hand text-center mt-4" style={{ fontSize: "1.35rem", lineHeight: 1.25 }}>{C.distance.midnightNote}</p>}
      <div className="text-center mt-4">
        <HugButton onHug={onHug} />
        {hugs > 0 && <p className="text-xs faint mt-2">{hugs} hug{hugs === 1 ? "" : "s"} sent so far</p>}
      </div>
    </motion.section>
  );
}

/* ---------- countdown gate (shown first, until midnight her time) ---------- */
const CD_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone || (C.her && C.her.timeZone) || "Asia/Riyadh";
function wallTimeToMs(str, tz) {
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2}))?$/.exec(str || "");
  if (!m) return null;
  const guess = Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
  let ms = guess - tzOffsetMin(tz, new Date(guess)) * 60000;
  ms = guess - tzOffsetMin(tz, new Date(ms)) * 60000; // second pass handles DST edges
  return ms;
}
const CD_TARGET = C.countdown ? wallTimeToMs(C.countdown.target, CD_TZ) : null;
const PREVIEW = /[?&#]preview\b/.test(location.search + location.hash);
const countdownActive = () => CD_TARGET !== null && !PREVIEW && Date.now() < CD_TARGET;

function Countdown({ onDone }) {
  const now = useNow(1000);
  const left = Math.max(0, CD_TARGET - now.getTime());
  const done = left === 0;
  const firedRef = useRef(false);
  useEffect(() => { if (done && !firedRef.current) { firedRef.current = true; confetti(220); setTimeout(() => fireworks(4000), 400); } }, [done]);
  const s = Math.floor(left / 1000);
  const units = [["days", Math.floor(s / 86400)], ["hours", Math.floor(s / 3600) % 24], ["mins", Math.floor(s / 60) % 60], ["secs", s % 60]];
  const shown = units[0][1] > 0 ? units : units.slice(1);
  const pad = (n) => String(n).padStart(2, "0");
  const fmtSec = (tz) => { try { return new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit", second: "2-digit" }).format(now); } catch (e) { return now.toLocaleTimeString(); } };
  return (
    <motion.section className="relative z-10 full-h flex items-center justify-center px-4 py-10" exit={{ opacity: 0, scale: 1.06, filter: "blur(10px)" }} transition={{ duration: 0.8 }}>
      <div className="text-center w-full max-w-md">
        <motion.div style={{ fontSize: "3rem" }} animate={{ rotate: done ? 0 : [0, -8, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.5 }}>{done ? "🎉" : "⏳"}</motion.div>
        <motion.h1 className="script mt-1" style={{ fontSize: "clamp(2.2rem, 10vw, 3.4rem)", lineHeight: 1.1 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
          {done ? C.countdown.doneTitle : C.countdown.title}
        </motion.h1>
        <p className="soft mt-2">{done ? C.countdown.doneSubtitle : C.countdown.subtitle}</p>

        {!done && (
          <div className={`cd-grid mt-6 ${shown.length === 4 ? "cd-4" : "cd-3"}`} role="timer" aria-live="off" aria-label="Time left until midnight">
            {shown.map(([label, n]) => (
              <div key={label} className="cd-cell glass">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div key={n} className="cd-num" initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ duration: 0.25 }}>{pad(n)}</motion.div>
                </AnimatePresence>
                <div className="cd-lbl">{label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="clock max-w-xs mx-auto mt-6">
          <div className="clock-who">🕰️ Your Time</div>
          <div className="clock-time" style={{ fontSize: "clamp(1.3rem, 6vw, 1.8rem)" }}>{now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit", second: "2-digit" })}</div>
          <div className="clock-sub">{now.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</div>
        </div>

        {done ? (
          <motion.button className="btn btn-primary text-lg mt-8" onClick={onDone} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 180, damping: 12 }}>{C.countdown.doneButton}</motion.button>
        ) : (
          <p className="hand mt-6" style={{ fontSize: "1.4rem", lineHeight: 1.25 }}>Keep this page open… it opens by itself at 12:00 AM 💗</p>
        )}
      </div>
    </motion.section>
  );
}

/* ---------- rotating nicknames ---------- */
function Nicknames({ color }) {
  const names = C.nicknames || [];
  const [k, setK] = useState(0);
  useEffect(() => { if (names.length < 2) return; const t = setInterval(() => setK((n) => (n + 1) % names.length), 2200); return () => clearInterval(t); }, [names.length]);
  if (!names.length) return null;
  return (
    <div className="hand" style={{ fontSize: "clamp(1.6rem, 7vw, 2rem)", lineHeight: 1.2, minHeight: "2.4rem", color: color || "var(--rose-deep)" }} aria-label={"also known as " + names.join(", ")}>
      <AnimatePresence mode="wait">
        <motion.span key={k} style={{ display: "inline-block" }} initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: 0.9 }} transition={{ duration: 0.4 }}>
          my {names[k]} 💗
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ---------- ambient ---------- */
function Ambient() {
  const small = typeof innerWidth !== "undefined" && innerWidth < 640;
  const hearts = useMemo(() => Array.from({ length: small ? 9 : 16 }, (_, i) => ({
    left: Math.random() * 100, size: 12 + Math.random() * 18, dur: 12 + Math.random() * 12, delay: -Math.random() * 20,
    dx: (Math.random() - 0.5) * 80, ch: ["♥", "💗", "♡", "💕"][i % 4],
  })), []);
  const sparks = useMemo(() => Array.from({ length: small ? 14 : 26 }, () => ({ left: Math.random() * 100, top: Math.random() * 100, dur: 2 + Math.random() * 4, delay: -Math.random() * 5 })), []);
  return (
    <div className="ambient" aria-hidden="true">
      {sparks.map((s, i) => <span key={"s" + i} className="spark" style={{ left: s.left + "%", top: s.top + "%", animationDuration: s.dur + "s", animationDelay: s.delay + "s" }} />)}
      {hearts.map((h, i) => <span key={i} className="fheart" style={{ left: h.left + "%", fontSize: h.size, color: "var(--rose)", animationDuration: h.dur + "s", animationDelay: h.delay + "s", "--dx": h.dx + "px" }}>{h.ch}</span>)}
    </div>
  );
}

/* ---------- intro ---------- */
function Envelope({ open, onClick, size }) {
  return (
    <div className="envelope" onClick={onClick} style={size ? { width: size } : null} role="img" aria-label="A sealed love letter">
      <div className="env-glow" />
      <div className="env-back" />
      <motion.div className="env-letter" style={{ zIndex: 2 }} animate={open ? { y: "-55%" } : { y: 0 }} transition={{ delay: open ? 0.45 : 0, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
        <span className="script" style={{ fontSize: "1.6rem" }}>for you ♡</span>
      </motion.div>
      <div className="env-front" style={{ zIndex: 3 }} />
      <motion.div className="env-flap" initial={false} animate={open ? { rotateX: 180, zIndex: 1 } : { rotateX: 0, zIndex: 4 }} transition={{ duration: 0.55, zIndex: { delay: open ? 0.25 : 0 } }} />
      <AnimatePresence>{!open && <motion.div className="env-seal" exit={{ scale: 0, opacity: 0 }} transition={{ duration: 0.25 }}>♥</motion.div>}</AnimatePresence>
    </div>
  );
}

function Intro({ onEnter, returning }) {
  const [step, setStep] = useState(0);
  const open = () => { if (step) return; setStep(1); setTimeout(() => setStep(2), 1500); };
  return (
    <motion.section className="relative z-10 full-h flex items-center justify-center px-5 py-10" exit={{ opacity: 0, scale: 1.08, filter: "blur(10px)" }} transition={{ duration: 0.9 }}>
      <AnimatePresence mode="wait">
        {step < 2 ? (
          <motion.div key="env" className="text-center max-w-md w-full" exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }}>
            <motion.h1 className="script" style={{ fontSize: "clamp(2.8rem, 12vw, 4.6rem)", lineHeight: 1.05 }} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }}>
              {C.intro.heading}
            </motion.h1>
            <motion.p className="soft mt-3 text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }}>{C.intro.subtitle}</motion.p>
            <motion.div initial={{ opacity: 0, scale: 0.8, y: 20 }} animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }} transition={{ opacity: { delay: 1.1, duration: 0.6 }, scale: { delay: 1.1, duration: 0.6 }, y: { delay: 1.8, duration: 3, repeat: Infinity, ease: "easeInOut" } }}>
              <Envelope open={step === 1} onClick={open} />
            </motion.div>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
              <button className="btn btn-primary text-lg" onClick={open} disabled={step === 1}>{C.intro.button}</button>
              {returning && <div className="mt-3"><button className="linkish" onClick={onEnter}>Go straight to my boxes</button></div>}
            </motion.div>
          </motion.div>
        ) : (
          <motion.div key="msg" className="letter-card w-full max-w-md px-7 py-9 text-center" initial={{ opacity: 0, y: 60, scale: 0.9, rotate: -2 }} animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 90, damping: 14 }}>
            <h2 className="script" style={{ fontSize: "clamp(2.2rem, 9vw, 3rem)", lineHeight: 1.1 }}>{C.intro.messageTitle}</h2>
            <div className="mt-5 space-y-3 hand" style={{ fontSize: "1.55rem", lineHeight: 1.3 }}>
              {C.intro.message.map((m, i) => (
                <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.9 }}>{m}</motion.p>
              ))}
            </div>
            <motion.button className="btn btn-primary mt-8 text-lg" onClick={onEnter} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6 + C.intro.message.length * 0.9 }}>
              {C.intro.readyButton}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

/* ---------- gift box ---------- */
const BOX_ORDER = ["gallery", "timeline", "letters", "quiz", "reasons", "cake", "bucket", "final"];
const BOX_COLORS = {
  gallery: ["#F7C3D3", "#F2AFC4", "#FFF4E2"], timeline: ["#D9C8F2", "#C9B3EC", "#F7C3D3"],
  letters: ["#FBD7C6", "#F6C2AE", "#C9A8F0"], quiz: ["#C9DDF5", "#B5CEF0", "#F2AFC4"],
  reasons: ["#F5B3C7", "#EE9CB6", "#FFF1F5"], cake: ["#FFF0D9", "#F9E2BD", "#E88FAD"],
  bucket: ["#CDEBDD", "#B6DFCB", "#E8C57E"], final: ["#E2CCF5", "#D2B5F0", "#E8C57E"],
};

function GiftBox({ id, opened, locked, onOpen, index }) {
  const [anim, setAnim] = useState(false);
  const [shake, setShake] = useState(0);
  const meta = C.boxes[id]; const [c1, c2, rb] = BOX_COLORS[id];
  const click = () => {
    if (locked) { setShake((s) => s + 1); onOpen(id, true); return; }
    setAnim(true);
    setTimeout(() => { onOpen(id); setAnim(false); }, REDUCED ? 50 : 650);
  };
  return (
    <motion.button className="gift-wrap" onClick={click} aria-label={`${meta.name}${locked ? ", locked" : opened ? ", opened" : ""}`}
      initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 120, damping: 14 }}
      whileHover={!locked ? { y: -6 } : {}} whileTap={{ scale: 0.95 }}>
      <motion.div key={shake} className={`gift ${opened ? "is-open" : ""} ${locked ? "is-locked" : ""}`} style={{ "--c1": c1, "--c2": c2, "--rb": rb }}
        animate={shake ? { x: [0, -8, 8, -6, 6, 0] } : {}} transition={{ duration: 0.45 }}>
        <div className="gift-shadow" />
        <div className="gift-body" />
        <motion.div className="gift-lid" animate={anim ? { y: -70, rotate: -24, opacity: 0 } : opened ? { y: -8, rotate: -9 } : { y: 0, rotate: 0 }} transition={{ duration: anim ? 0.6 : 0.4, ease: "easeOut" }}>
          <div className="bow"><i /></div>
        </motion.div>
        {!locked && <div className="gift-tag" aria-hidden="true">{meta.emoji}</div>}
        {locked && <div className="gift-lock" aria-hidden="true">🔒</div>}
        {anim && Array.from({ length: 10 }).map((_, k) => (
          <motion.span key={k} className="gift-burst" style={{ background: PALETTE[k % PALETTE.length] }} initial={{ x: 0, y: 0, opacity: 1 }} animate={{ x: Math.cos(k * 0.63) * 70, y: Math.sin(k * 0.63) * 60 - 20, opacity: 0, scale: 0.4 }} transition={{ duration: 0.6 }} />
        ))}
      </motion.div>
      <span className="gift-name">{meta.name}</span>
      <span className="gift-state">{locked ? "Unlocks after the others" : opened ? "Opened ♥ tap to revisit" : "Tap to open"}</span>
    </motion.button>
  );
}

/* ---------- modal shell ---------- */
function useLockScroll(active) {
  useEffect(() => { if (!active) return; const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, [active]);
}
function Modal({ id, onClose, children }) {
  useLockScroll(true);
  useEffect(() => { const k = (e) => e.key === "Escape" && onClose(); addEventListener("keydown", k); return () => removeEventListener("keydown", k); }, [onClose]);
  const meta = C.boxes[id];
  return (
    <>
      <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div className="modal" role="dialog" aria-modal="true" aria-label={meta.name}
        initial={{ opacity: 0, y: 60, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 60, scale: 0.96 }} transition={{ type: "spring", stiffness: 160, damping: 22 }}>
        <div className="modal-head">
          <span style={{ fontSize: "1.7rem" }}>{meta.emoji}</span>
          <h2 className="script flex-1" style={{ fontSize: "clamp(1.8rem, 7vw, 2.3rem)", lineHeight: 1.1 }}>{meta.name}</h2>
          <button className="icon-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal-body">{children}</div>
      </motion.div>
    </>
  );
}

/* ---------- Box 1: gallery ---------- */
function Gallery() {
  const [sel, setSel] = useState(null);
  return (
    <div>
      <p className="soft text-center mb-6">Tap a photo to read the little story behind it.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-7 px-1">
        {C.gallery.map((g, i) => (
          <motion.button key={i} className="polaroid" style={{ rotate: [-4, 3, -2, 4, -3, 2][i % 6] }} onClick={() => setSel(i)}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ rotate: 0, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <img className="ph" src={photoSrc(g.photo, i, "Photo " + (i + 1))} alt={g.caption} loading="lazy" />
            <div className="cap">{g.caption}</div>
            <div className="dt">{g.date}</div>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel !== null && (
          <motion.div className="overlay z-[60]" style={{ background: "rgba(30,12,36,.7)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            <motion.div className="polaroid" style={{ maxWidth: 360, padding: "14px 14px 20px", cursor: "default" }} initial={{ scale: 0.7, rotate: -8 }} animate={{ scale: 1, rotate: -1 }} exit={{ scale: 0.7, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <img className="ph" src={photoSrc(C.gallery[sel].photo, sel, "Photo " + (sel + 1))} alt={C.gallery[sel].caption} />
              <div className="cap" style={{ fontSize: "1.7rem" }}>{C.gallery[sel].caption}</div>
              <div className="dt">{C.gallery[sel].date}</div>
              <p className="hand mt-2" style={{ fontSize: "1.3rem", lineHeight: 1.25 }}>{C.gallery[sel].note}</p>
              <button className="btn btn-ghost btn-small mt-4" style={{ color: "#4A2C52", background: "#F7EAF0" }} onClick={() => setSel(null)}>Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Box 2: timeline ---------- */
function Timeline() {
  const [open, setOpen] = useState(0);
  return (
    <div className="max-w-xl mx-auto">
      <p className="soft text-center mb-6">Our story so far. Tap a moment to relive it.</p>
      <div className="tl space-y-4">
        {C.timeline.map((t, i) => (
          <motion.div key={i} className="relative" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}>
            <span className="tl-dot" style={open === i ? { background: "var(--rose)" } : null} />
            <button className="tl-card glass" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <div className="text-sm gold font-medium">{t.date}</div>
              <div className="text-lg font-medium mt-0.5">{t.title}</div>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} style={{ overflow: "hidden" }}>
                    <img className="mt-3 w-full rounded-xl object-cover" style={{ aspectRatio: "16/10" }} src={photoSrc(t.photo, i + 2, t.title)} alt={t.title} />
                    <p className="hand mt-3" style={{ fontSize: "1.4rem", lineHeight: 1.3 }}>{t.message}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Box 3: open-when letters ---------- */
function Letters() {
  const [sel, setSel] = useState(null);
  const [phase, setPhase] = useState(0);
  const [read, setRead] = useState([]);
  const openLetter = (i) => { setSel(i); setPhase(0); setTimeout(() => setPhase(1), 250); setTimeout(() => setPhase(2), 1300); setRead((r) => (r.includes(i) ? r : [...r, i])); };
  return (
    <div>
      <p className="soft text-center mb-6">Little letters for whenever you need them.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-xl mx-auto">
        {C.letters.map((l, i) => (
          <motion.button key={i} className="mini-env" onClick={() => openLetter(i)} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }} whileTap={{ scale: 0.97 }}>
            <span className="heart">{read.includes(i) ? "✓" : "♥"}</span>
            <span className="lbl">Open when {l.label} {l.emoji}</span>
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {sel !== null && (
          <motion.div className="overlay z-[60]" style={{ background: "rgba(30,12,36,.72)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
            {phase < 2 ? (
              <motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }}><Envelope open={phase === 1} /></motion.div>
            ) : (
              <motion.div className="letter-card w-full max-w-md px-7 py-8" initial={{ y: 80, scale: 0.85, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 110, damping: 15 }} onClick={(e) => e.stopPropagation()}>
                <div className="script" style={{ fontSize: "1.9rem", lineHeight: 1.15 }}>Open when {C.letters[sel].label} {C.letters[sel].emoji}</div>
                <p className="hand mt-4" style={{ fontSize: "1.55rem", lineHeight: "34px" }}>{C.letters[sel].message}</p>
                <p className="hand text-right mt-4" style={{ fontSize: "1.5rem" }}>— {C.yourName} ♡</p>
                <div className="text-center mt-5"><button className="btn btn-small" style={{ background: "#F3DDE6", color: "#4A2C52" }} onClick={() => setSel(null)}>Fold it back up</button></div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Box 4: quiz ---------- */
function Quiz() {
  const Q = C.quiz.questions;
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0), [done, setDone] = useState(false);
  const q = Q[i];
  const choose = (k) => { if (pick !== null) return; setPick(k); if (k === q.answer) setScore((s) => s + 1); };
  const next = () => { if (i + 1 >= Q.length) { setDone(true); confetti(160); } else { setI(i + 1); setPick(null); } };
  const restart = () => { setI(0); setPick(null); setScore(0); setDone(false); };
  if (done) {
    const ratio = score / Q.length;
    const verdict = ratio === 1 ? "Perfect score! You know us by heart. 💯" : ratio >= 0.6 ? "So close to perfect! I’m impressed. 🥰" : "We clearly need more dates to study. 😏";
    return (
      <motion.div className="text-center max-w-md mx-auto py-6" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <div style={{ fontSize: "3.5rem" }}>🏆</div>
        <div className="script mt-2" style={{ fontSize: "2.6rem" }}>{score} of {Q.length}</div>
        <p className="text-lg mt-2">{verdict}</p>
        <div className="letter-card px-6 py-6 mt-6"><p className="hand" style={{ fontSize: "1.55rem", lineHeight: 1.3 }}>{C.quiz.finalMessage}</p></div>
        <button className="btn btn-ghost mt-6" onClick={restart}>Play again</button>
      </motion.div>
    );
  }
  return (
    <div className="max-w-md mx-auto">
      <div className="flex justify-between items-center text-sm soft mb-2"><span>Question {i + 1} of {Q.length}</span><span>Score: {score}</span></div>
      <div className="prog-track mb-6"><motion.div className="prog-fill" animate={{ width: `${((i + (pick !== null ? 1 : 0)) / Q.length) * 100}%` }} /></div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}>
          <h3 className="text-xl font-medium mb-4" style={{ lineHeight: 1.35 }}>{q.q}</h3>
          <div className="space-y-3">
            {q.options.map((o, k) => {
              const cls = pick === null ? "" : k === q.answer ? "right" : k === pick ? "wrong" : "";
              return (
                <motion.button key={k} className={`opt ${cls}`} onClick={() => choose(k)} disabled={pick !== null} whileTap={{ scale: 0.98 }} animate={cls === "wrong" ? { x: [0, -6, 6, -4, 0] } : {}}>
                  {o} {cls === "right" && "✓"}
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence>
            {pick !== null && (
              <motion.div className="mt-5 text-center" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <p className="hand" style={{ fontSize: "1.6rem" }}>{pick === q.answer ? q.right : q.wrong}</p>
                <button className="btn btn-primary mt-4" onClick={next}>{i + 1 >= Q.length ? "See my score" : "Next question"}</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Box 5: reasons ---------- */
function Reasons() {
  const R = C.reasons;
  const [[i, dir], setState] = useState([0, 1]);
  const go = (d) => setState(([n]) => [(n + d + R.length) % R.length, d]);
  return (
    <div className="max-w-md mx-auto text-center">
      <p className="soft mb-5">Swipe or use the buttons. There are {R.length} of them (for now).</p>
      <div className="relative" style={{ minHeight: 300 }}>
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.div key={i} custom={dir} className="reason-card px-7 py-10 flex flex-col items-center justify-center" style={{ minHeight: 300 }}
            variants={{ enter: (d) => ({ x: d * 120, opacity: 0, rotate: d * 6 }), center: { x: 0, opacity: 1, rotate: 0 }, exit: (d) => ({ x: -d * 120, opacity: 0, rotate: -d * 6 }) }}
            initial="enter" animate="center" exit="exit" transition={{ type: "spring", stiffness: 200, damping: 24 }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6} onDragEnd={(e, info) => { if (info.offset.x < -60) go(1); else if (info.offset.x > 60) go(-1); }}>
            <motion.div style={{ fontSize: "2.4rem" }} animate={{ scale: [1, 1.18, 1] }} transition={{ duration: 1.4, repeat: Infinity }}>❤️</motion.div>
            <p className="hand mt-4" style={{ fontSize: "clamp(1.7rem, 7vw, 2.1rem)", lineHeight: 1.2 }}>{R[i]}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-center gap-4 mt-6">
        <button className="icon-btn" onClick={() => go(-1)} aria-label="Previous reason">‹</button>
        <span className="font-medium min-w-[9rem]">Reason {i + 1} of {R.length}</span>
        <button className="icon-btn" onClick={() => go(1)} aria-label="Next reason">›</button>
      </div>
    </div>
  );
}

/* ---------- Box 6: cake ---------- */
function speakBirthday(name) {
  try {
    if (!("speechSynthesis" in window)) return;
    const run = () => {
      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const isEn = (v) => v.lang && v.lang.toLowerCase().startsWith("en");
      const notFemale = (v) => !/samantha|karen|victoria|female|zira|susan|moira|tessa|fiona|veena/i.test(v.name);
      const preferred =
        voices.find((v) => isEn(v) && /natural|online|enhanced|premium|google uk english male/i.test(v.name) && notFemale(v)) ||
        voices.find((v) => isEn(v) && /natural|online|enhanced|premium|google/i.test(v.name)) ||
        voices.find((v) => isEn(v) && /daniel|rishi|aaron|arthur|oliver|ryan|george/i.test(v.name)) ||
        voices.find((v) => isEn(v) && notFemale(v)) ||
        voices.find(isEn);
      const u1 = new SpeechSynthesisUtterance("Happy birthday to you!");
      const u2 = new SpeechSynthesisUtterance(`Happy birthday, ${name}!`);
      [u1, u2].forEach((u) => {
        if (preferred) u.voice = preferred;
        u.rate = 0.96;
        u.pitch = 1.0;
        u.volume = 1;
      });
      window.speechSynthesis.speak(u1);
      window.speechSynthesis.speak(u2);
    };
    if (window.speechSynthesis.getVoices().length) run();
    else {
      window.speechSynthesis.onvoiceschanged = () => { window.speechSynthesis.onvoiceschanged = null; run(); };
      setTimeout(run, 150);
    }
  } catch (e) { }
}

function Cake() {
  const N = C.cake.candles || 5;
  const [lit, setLit] = useState(() => Array(N).fill(true));
  const [smoke, setSmoke] = useState({});
  const litCount = lit.filter(Boolean).length;
  const allOut = litCount === 0;
  useEffect(() => {
    const t = setTimeout(() => speakBirthday(C.herName), 350);
    return () => { clearTimeout(t); try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { } };
  }, []);
  const blow = (k) => {
    if (!lit[k]) return;
    setLit((l) => l.map((v, j) => (j === k ? false : v)));
    setSmoke((s) => ({ ...s, [k]: Date.now() }));
  };
  const blowAll = () => {
    lit.forEach((isLit, k) => {
      if (isLit) setTimeout(() => blow(k), k * 110);
    });
  };
  useEffect(() => {
    if (allOut) {
      const t = setTimeout(() => { confetti(220); fireworks(3500); }, 300);
      return () => clearTimeout(t);
    }
  }, [allOut]);
  const xs = Array.from({ length: N }, (_, k) => 104 + (112 * (k + 0.5)) / N);
  const candleCols = [
    ["#F9C5D5", "#E57A9E"],
    ["#BCE3F7", "#74B8DC"],
    ["#F6DE9D", "#D4A34B"],
    ["#DEC9F7", "#A480D8"],
    ["#B8E6DA", "#69B5A2"]
  ];
  return (
    <div className="text-center max-w-md mx-auto">
      <p className="soft mb-2">{allOut ? "Your wish is flying to Kashmir… ✨🎉" : C.cake.instruction}</p>
      <div className="relative mx-auto max-w-[360px]">
        <svg viewBox="0 0 320 320" className="w-full mx-auto drop-shadow-2xl" role="img" aria-label={`Birthday cake with ${litCount} lit candles`}>
          <defs>
            <radialGradient id="roomGlow" cx=".5" cy=".32" r=".55">
              <stop offset="0" stopColor="#FFD996" stopOpacity={0.38 * (litCount / N)} />
              <stop offset=".55" stopColor="#F49AB8" stopOpacity={0.14 * (litCount / N)} />
              <stop offset="1" stopColor="#FFD996" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fl" cx=".5" cy=".7" r=".6"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".35" stopColor="#FFE680" /><stop offset=".7" stopColor="#FFAE34" /><stop offset="1" stopColor="#FF6B35" /></radialGradient>
            <radialGradient id="halo"><stop offset="0" stopColor="#FFD98A" stopOpacity=".7" /><stop offset=".5" stopColor="#FFB86B" stopOpacity=".22" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
            <linearGradient id="standGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D7C3E0" /><stop offset=".35" stopColor="#FFFDFB" /><stop offset=".7" stopColor="#F5ECF8" /><stop offset="1" stopColor="#CBB2D6" /></linearGradient>
            <linearGradient id="goldRim" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#B8893A" /><stop offset=".35" stopColor="#F8E2A8" /><stop offset=".65" stopColor="#D9AD5B" /><stop offset="1" stopColor="#A6792E" /></linearGradient>
            <linearGradient id="tier1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#E69DB6" /><stop offset=".28" stopColor="#FAD6E2" /><stop offset=".62" stopColor="#F5B8CC" /><stop offset="1" stopColor="#D884A3" /></linearGradient>
            <linearGradient id="tier2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#DECBE8" /><stop offset=".3" stopColor="#FFF8FC" /><stop offset=".65" stopColor="#F3E5F7" /><stop offset="1" stopColor="#C8AFD8" /></linearGradient>
            <linearGradient id="drip1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFDFD" /><stop offset="1" stopColor="#FCE4EC" /></linearGradient>
            <linearGradient id="drip2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF9EC0" /><stop offset="1" stopColor="#E56A96" /></linearGradient>
            <radialGradient id="berry" cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#FF7A96" /><stop offset=".6" stopColor="#D92B4B" /><stop offset="1" stopColor="#8F142B" /></radialGradient>
          </defs>

          {/* ambient candlelight */}
          <rect x="0" y="0" width="320" height="320" fill="url(#roomGlow)" />

          {/* pedestal cake stand */}
          <ellipse cx="160" cy="300" rx="95" ry="11" fill="rgba(18,8,28,.35)" />
          <path d="M138 270 L182 270 L174 294 L146 294Z" fill="url(#standGrad)" />
          <ellipse cx="160" cy="295" rx="56" ry="9" fill="url(#standGrad)" stroke="url(#goldRim)" strokeWidth="1.5" />
          <ellipse cx="160" cy="268" rx="126" ry="18" fill="url(#goldRim)" />
          <ellipse cx="160" cy="264" rx="122" ry="16" fill="url(#standGrad)" />
          <ellipse cx="160" cy="264" rx="108" ry="12" fill="rgba(150,90,130,.12)" />

          {/* bottom tier (3D cylinder) */}
          <path d="M52 186 L52 256 A108 15 0 0 0 268 256 L268 186Z" fill="url(#tier1)" />
          <ellipse cx="160" cy="186" rx="108" ry="15" fill="#FDE8EF" />
          {/* piped pearl border on bottom tier */}
          {Array.from({ length: 17 }, (_, k) => {
            const ang = Math.PI * (0.06 + (0.88 * k) / 16);
            const px = 160 - Math.cos(ang) * 105;
            const py = 256 + Math.sin(ang) * 14;
            return <circle key={k} cx={px} cy={py} r="4.5" fill={k % 2 ? "#FFFDFB" : "#F8D2DF"} stroke="rgba(190,120,145,.25)" strokeWidth=".7" />;
          })}
          {/* glossy cream ganache drips on bottom tier */}
          <path d="M52 186 A108 15 0 0 0 268 186 L268 202 Q260 220 252 204 Q244 228 234 205 Q222 222 212 206 Q198 232 186 207 Q172 224 160 207 Q148 232 134 207 Q120 222 108 206 Q96 228 84 205 Q72 222 62 203 Q55 214 52 200Z" fill="url(#drip1)" />
          {/* script inscription on cake front */}
          <text x="160" y="242" textAnchor="middle" className="script" style={{ fontSize: "17px", fill: "#6D2E4E", opacity: 0.9 }}>
            Happy Birthday {C.herName} ♡
          </text>
          {/* shadow cast by top tier */}
          <ellipse cx="160" cy="184" rx="78" ry="10" fill="rgba(140,60,95,.22)" />

          {/* top tier (3D cylinder) */}
          <path d="M88 122 L88 180 A72 11 0 0 0 232 180 L232 122Z" fill="url(#tier2)" />
          <ellipse cx="160" cy="122" rx="72" ry="11" fill="#FFF7FB" />
          {/* piped pearl border on top tier */}
          {Array.from({ length: 13 }, (_, k) => {
            const ang = Math.PI * (0.06 + (0.88 * k) / 12);
            const px = 160 - Math.cos(ang) * 70;
            const py = 180 + Math.sin(ang) * 10;
            return <circle key={k} cx={px} cy={py} r="3.6" fill={k % 2 ? "#FFFDFB" : "#F3C3D6"} />;
          })}
          {/* glossy berry-pink ganache drips on top tier */}
          <path d="M88 122 A72 11 0 0 0 232 122 L232 136 Q225 150 218 137 Q209 156 200 138 Q190 151 180 139 Q170 158 160 139 Q150 154 140 139 Q130 155 120 138 Q110 150 101 137 Q93 148 88 135Z" fill="url(#drip2)" />

          {/* strawberries & gold pearls on cake */}
          {[70, 250].map((bx, idx) => (
            <g key={idx} transform={`translate(${bx}, 178)`}>
              <path d="M0 -8 C6 -8 8 -1 0 6 C-8 -1 -6 -8 0 -8Z" fill="url(#berry)" />
              <path d="M-4 -8 Q0 -11 4 -8 Q0 -6 -4 -8Z" fill="#5D9E63" />
              <circle cx="-2" cy="-3" r=".7" fill="#FFE8A3" />
              <circle cx="2" cy="-1" r=".7" fill="#FFE8A3" />
            </g>
          ))}
          {[104, 160, 216].map((gx, idx) => (
            <circle key={idx} cx={gx} cy={165} r="2.2" fill="#F4D284" opacity=".9" />
          ))}

          {/* 3D Candles */}
          {xs.map((x, k) => {
            const [cLight, cDark] = candleCols[k % candleCols.length];
            const gid = `cGrad${k}`;
            return (
              <g key={k} onClick={() => blow(k)} style={{ cursor: lit[k] ? "pointer" : "default" }}>
                <defs>
                  <linearGradient id={gid} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor={cLight} />
                    <stop offset=".45" stopColor="#FFFFFF" stopOpacity=".85" />
                    <stop offset="1" stopColor={cDark} />
                  </linearGradient>
                </defs>
                <rect x={x - 13} y={48} width="26" height="76" fill="transparent" />
                {/* candle shadow on frosting */}
                <ellipse cx={x} cy={121} rx="6" ry="2.2" fill="rgba(140,60,95,.25)" />
                {/* candle body */}
                <rect x={x - 4.5} y={84} width="9" height="37" rx="3.5" fill={`url(#${gid})`} />
                <path d={`M${x - 4.5} 93 l9 -5 M${x - 4.5} 103 l9 -5 M${x - 4.5} 113 l9 -5`} stroke="#fff" strokeWidth="1.6" opacity=".55" />
                {/* wax drip */}
                <path d={`M${x - 2} 84 Q${x - 2} 91 ${x - 3.5} 93`} stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" fill="none" opacity=".8" />
                {/* wick */}
                <line x1={x} y1={84} x2={x} y2={78} stroke="#4A3642" strokeWidth="1.5" strokeLinecap="round" />
                {/* glowing flame */}
                {lit[k] && <circle cx={x} cy={68} r="20" fill="url(#halo)" />}
                {lit[k] && (
                  <g className="flame" style={{ animationDelay: `${k * 0.08}s` }}>
                    <path d={`M${x} 53 C${x + 8} 65 ${x + 7} 77 ${x} 78 C${x - 7} 77 ${x - 8} 65 ${x} 53Z`} fill="url(#fl)" />
                    <path d={`M${x} 62 C${x + 3.5} 69 ${x + 3} 76 ${x} 77 C${x - 3} 76 ${x - 3.5} 69 ${x} 62Z`} fill="#FFFDF5" opacity=".9" />
                  </g>
                )}
                {/* rising smoke */}
                {!lit[k] && smoke[k] && (
                  <g key={smoke[k]}>
                    <circle className="smoke" cx={x} cy={74} r="4" fill="#d9d0e0" />
                    <circle className="smoke" style={{ animationDelay: ".18s" }} cx={x + 3} cy={69} r="3.2" fill="#e5deeb" />
                    <circle className="smoke" style={{ animationDelay: ".35s" }} cx={x - 2} cy={64} r="2.6" fill="#eee8f2" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
      <AnimatePresence mode="wait">
        {allOut ? (
          <motion.div key="wish" className="letter-card px-6 py-6 mt-3" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.6 }}>
            <div className="script" style={{ fontSize: "2rem", lineHeight: 1.15 }}>{C.cake.wishTitle}</div>
            <p className="hand mt-3" style={{ fontSize: "1.5rem", lineHeight: 1.3 }}>{C.cake.wish}</p>
            <button className="btn btn-small mt-4" style={{ background: "#F3DDE6", color: "#4A2C52" }} onClick={() => { setLit(Array(N).fill(true)); setSmoke({}); }}>Light the candles again 🕯️</button>
          </motion.div>
        ) : (
          <motion.div key="count" className="mt-2 space-y-2" exit={{ opacity: 0 }}>
            <p className="faint text-sm">{litCount} candle{litCount === 1 ? "" : "s"} still glowing</p>
            <button className="btn btn-small btn-ghost" onClick={blowAll}>Make a wish & blow all 💨</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- Box 7: bucket list ---------- */
function Bucket({ done, toggle }) {
  const cats = ["All", ...Array.from(new Set(C.bucketList.map((b) => b.category)))];
  const [cat, setCat] = useState("All");
  const items = C.bucketList.map((b, i) => ({ ...b, i })).filter((b) => cat === "All" || b.category === cat);
  return (
    <div>
      <p className="soft text-center mb-4">Everything I want to do with you. Tap the heart when we’ve done one together.</p>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 -mx-1 px-1" style={{ scrollbarWidth: "none" }}>
        {cats.map((c) => <button key={c} className={`chip ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <p className="text-sm faint mb-3">{done.length} of {C.bucketList.length} done together</p>
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <AnimatePresence>
          {items.map((b) => {
            const isDone = done.includes(b.i);
            return (
              <motion.div layout key={b.i} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
                <div className="bucket-card glass" style={isDone ? { borderColor: "var(--rose)" } : null}>
                  <div className="bucket-icon">{b.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium" style={{ textDecoration: isDone ? "line-through" : "none", textDecorationColor: "var(--rose)" }}>{b.title}</div>
                    <div className="text-sm soft mt-0.5">{b.note}</div>
                    <div className="text-xs faint mt-1">{b.category}</div>
                  </div>
                  <motion.button className="icon-btn" onClick={() => toggle(b.i)} whileTap={{ scale: 1.3 }} aria-pressed={isDone} aria-label={isDone ? "Mark as not done" : "Mark as done together"}>
                    {isDone ? "💗" : "🤍"}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

/* ---------- Box 8: final surprise ---------- */
function FinalSurprise({ onClose }) {
  useLockScroll(true);
  const F = C.finalLetter;
  const [line, setLine] = useState(0);
  const showLetter = line >= F.introLines.length;
  useEffect(() => {
    if (showLetter) { fireworks(5500); confetti(140); return; }
    const t = setTimeout(() => setLine((l) => l + 1), line === 0 ? 4400 : 4200);
    return () => clearTimeout(t);
  }, [line, showLetter]);
  const stars = useMemo(() => Array.from({ length: 75 }, () => ({ l: Math.random() * 100, t: Math.random() * 100, s: Math.random() * 2.2 + 1, d: 2 + Math.random() * 4, dl: -Math.random() * 4 })), []);
  return (
    <motion.div className="night" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2 }} role="dialog" aria-modal="true" aria-label="The final surprise">
      <div className="fixed inset-0 pointer-events-none" aria-hidden="true">
        {stars.map((s, i) => <span key={i} className="star" style={{ left: s.l + "%", top: s.t + "%", width: s.s, height: s.s, animationDuration: s.d + "s", animationDelay: s.dl + "s" }} />)}
      </div>
      <button className="fixed z-10 right-4 rounded-full px-4 py-2 text-sm" style={{ top: "calc(14px + env(safe-area-inset-top,0px))", background: "rgba(255,255,255,.12)", color: "#F8EAF2", border: "1px solid rgba(255,255,255,.2)" }} onClick={onClose}>Back to my boxes</button>
      {!showLetter ? (
        <div className="min-h-full flex flex-col items-center justify-center px-6 text-center" style={{ minHeight: "100%" }}>
          <AnimatePresence mode="wait">
            <motion.p key={line} className="script" style={{ fontSize: line === F.introLines.length - 1 ? "clamp(2.8rem, 11vw, 4.5rem)" : "clamp(2rem, 8vw, 3.2rem)", lineHeight: 1.15, color: line === F.introLines.length - 1 ? "#E8C57E" : "#F8EAF2", textShadow: "0 0 30px rgba(242,155,184,.5)" }}
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -20, filter: "blur(8px)" }} transition={{ duration: 1 }}>
              {F.introLines[line]}
            </motion.p>
          </AnimatePresence>
          <button className="mt-10 text-sm underline" style={{ color: "rgba(248,234,242,.6)" }} onClick={() => setLine(F.introLines.length)}>Skip to the letter</button>
        </div>
      ) : (
        <div className="relative px-4 pb-16" style={{ paddingTop: "calc(72px + env(safe-area-inset-top,0px))" }}>
          {C.her && C.me && (C.her.avatar || C.me.avatar) && (
            <motion.div className="flex items-center justify-center gap-3 mb-4" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
              {C.her.avatar && <img src={C.her.avatar} alt={C.her.label} className="w-14 h-14 rounded-full object-cover shadow-lg" style={{ border: "2px solid #93C5FD", boxShadow: "0 0 20px rgba(147,197,253,.4)" }} />}
              <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 1.8, repeat: Infinity }} style={{ fontSize: "1.4rem" }}>💗</motion.span>
              {C.me.avatar && <img src={C.me.avatar} alt={C.me.label} className="w-14 h-14 rounded-full object-cover shadow-lg" style={{ border: "2px solid #F49AB8", boxShadow: "0 0 20px rgba(244,154,184,.4)" }} />}
            </motion.div>
          )}
          <motion.h2 className="script text-center" style={{ fontSize: "clamp(2.6rem, 10vw, 4rem)", color: "#E8C57E", lineHeight: 1.1, textShadow: "0 0 28px rgba(232,197,126,.35)" }} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
            Happy Birthday, {C.herName}
          </motion.h2>
          <div className="text-center mt-1"><Nicknames color="#F7B6CB" /></div>
          {F.photo && (
            <motion.div className="max-w-[260px] mx-auto mt-7" initial={{ opacity: 0, y: 30, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: -1.5 }} transition={{ delay: 0.35, duration: 1 }}>
              <div className="polaroid" style={{ padding: "12px 12px 18px", boxShadow: "0 24px 60px rgba(0,0,0,.6), 0 0 36px rgba(242,155,184,.3)" }}>
                <img className="ph" src={F.photo} alt="Us" style={{ aspectRatio: "4/5", objectPosition: "center top" }} />
                <div className="cap" style={{ fontSize: "1.35rem", marginTop: "10px" }}>{F.photoCaption || "Us ♡"}</div>
              </div>
            </motion.div>
          )}
          <motion.div className="night-letter max-w-xl mx-auto mt-8 px-6 sm:px-10 pt-9 pb-8" initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}>
            <p className="script" style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "2rem" }}>{F.title}</p>
            {F.paragraphs.map((p, i) => (
              <motion.p key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.9 }}>{p}</motion.p>
            ))}
            <div className="flex items-end justify-between mt-6">
              <div className="w-11 h-11 rounded-full flex items-center justify-center shadow-inner" style={{ background: "radial-gradient(circle at 35% 30%, #F49AB8, #B83B68)", color: "#FFFDFB", fontSize: "1.1rem", border: "2px solid rgba(232,197,126,.65)" }} aria-hidden="true">💗</div>
              <p style={{ textAlign: "right", margin: 0 }}>{F.signature},<br />{C.yourName} ♡</p>
            </div>
          </motion.div>
          <motion.p className="script text-center max-w-xl mx-auto mt-12" style={{ fontSize: "clamp(2rem, 8vw, 3rem)", lineHeight: 1.25, textShadow: "0 0 24px rgba(242,155,184,.55)" }}
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.4 }}>
            {F.closing}
          </motion.p>
          <div className="text-center mt-10 flex flex-wrap gap-3 justify-center">
            <button className="btn btn-primary" onClick={() => { fireworks(5500); confetti(220); }}>Celebrate with fireworks 🎆</button>
            <button className="btn" style={{ background: "rgba(255,255,255,.12)", color: "#F8EAF2", border: "1px solid rgba(255,255,255,.25)" }} onClick={onClose}>Back to my boxes</button>
          </div>
        </div>
      )}
    </motion.div>
  );
}

/* ---------- main ---------- */
function daysLine() {
  // counted in HER time zone, so midnight in Riyadh is the moment it becomes her day
  const tz = (C.her && C.her.timeZone) || Intl.DateTimeFormat().resolvedOptions().timeZone;
  const p = partsIn(tz);
  const diff = dayNumber(p.year, C.birthdayMonth, C.birthdayDay) - dayNumber(p.year, p.month, p.day);
  if (diff === 0) return "It’s your day today 🎉";
  if (diff > 0 && diff <= 30) return diff === 1 ? "Just 1 more sleep until your day 🌙" : `${diff} days until your day`;
  return `${C.birthdayDay} ${new Date(2000, C.birthdayMonth - 1, 1).toLocaleString("en", { month: "long" })}, your day`;
}

function PasscodeGate({ onUnlock }) {
  const P = C.passcode;
  const [val, setVal] = useState("");
  const [show, setShow] = useState(false);
  const [err, setErr] = useState(false);
  const [tries, setTries] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (val.trim().toLowerCase() === String(P.code).trim().toLowerCase()) {
      confetti(80);
      onUnlock();
    } else {
      setErr(true);
      setTries((t) => t + 1);
      setTimeout(() => setErr(false), 600);
    }
  };
  return (
    <motion.section className="relative z-10 full-h flex items-center justify-center px-4 py-10" exit={{ opacity: 0, scale: 1.05, filter: "blur(8px)" }} transition={{ duration: 0.7 }}>
      <motion.form onSubmit={submit} className="glass rounded-3xl max-w-md w-full px-6 sm:px-8 py-8 text-center"
        animate={err ? { x: [-10, 10, -8, 8, -4, 4, 0] } : { opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }} transition={{ duration: err ? 0.45 : 0.8 }}>
        <motion.div style={{ fontSize: "3rem" }} animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2.4, repeat: Infinity }}>🔐</motion.div>
        <h1 className="script mt-2" style={{ fontSize: "clamp(2rem, 8vw, 2.8rem)", lineHeight: 1.15 }}>{P.title}</h1>
        <p className="soft mt-2">{P.subtitle}</p>
        <div className="relative mt-6">
          <input type={show ? "text" : "password"} value={val} onChange={(e) => { setVal(e.target.value); if (err) setErr(false); }}
            placeholder={P.placeholder} autoFocus aria-label="Secret password"
            className="w-full rounded-2xl px-4 py-3.5 pr-12 text-center text-base outline-none"
            style={{ background: "var(--surface-solid)", color: "var(--ink)", border: `1.5px solid ${err ? "var(--rose-deep)" : "var(--line)"}` }} />
          <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-lg opacity-70 hover:opacity-100" style={{ background: "none", border: 0, cursor: "pointer" }}>
            {show ? "🙈" : "👁️"}
          </button>
        </div>
        {err && <p className="text-sm mt-2" style={{ color: "var(--rose-deep)" }}>{P.wrong}</p>}
        {tries >= 3 && <p className="text-xs mt-2 soft">Psst… password looks like: <span style={{ color: "var(--gold)", letterSpacing: ".06em" }}>p*******wandith</span></p>}
        <button type="submit" className="btn btn-primary w-full mt-4">{P.button}</button>
        {P.hint && (
          <div className="mt-4">
            {showHint ? <p className="text-xs soft">{P.hint}</p> : <button type="button" className="linkish text-xs" onClick={() => setShowHint(true)}>Need a hint?</button>}
          </div>
        )}
      </motion.form>
    </motion.section>
  );
}

function App() {
  const hasLock = !!(C.passcode && C.passcode.code);
  const [store, setStore] = useState(() => ({ opened: [], bucket: [], entered: false, hugs: 0, unlocked: false, unlockedAt: 0, ...loadStore() }));
  useEffect(() => saveStore(store), [store]);
  const [stage, setStage] = useState(() => (hasLock && !store.unlocked ? "lock" : countdownActive() ? "countdown" : "intro"));
  const [active, setActive] = useState(null);
  const [final, setFinal] = useState(false);
  const [secret, setSecret] = useState(false);
  const [toast, setToast] = useState(null);
  const [musicOn, toggleMusic] = useMusic();

  useEffect(() => {
    if (!hasLock || !store.unlocked) return;
    const ms = Math.max(0, (store.unlockedAt || 0) + LOCK_TTL - Date.now());
    const t = setTimeout(() => {
      try { localStorage.removeItem(STORE); } catch (e) { }
      setStore({ opened: [], bucket: [], entered: false, hugs: 0, unlocked: false, unlockedAt: 0 });
      setActive(null);
      setFinal(false);
      setStage("lock");
    }, ms);
    return () => clearTimeout(t);
  }, [hasLock, store.unlocked, store.unlockedAt]);
  const regular = BOX_ORDER.filter((b) => b !== "final");
  const openedRegular = regular.filter((b) => store.opened.includes(b)).length;
  const allOpen = openedRegular === regular.length;
  const prevAll = useRef(allOpen);

  const showToast = (msg) => { setToast(msg); clearTimeout(showToast.t); showToast.t = setTimeout(() => setToast(null), 3000); };

  useEffect(() => {
    if (allOpen && !prevAll.current && active === null) { showToast("Something just unlocked… 💍"); confetti(120); prevAll.current = true; }
  }, [allOpen, active]);

  const unlock = () => { setStore((s) => ({ ...s, unlocked: true, unlockedAt: Date.now() })); setStage(countdownActive() ? "countdown" : "intro"); };
  const enter = () => { setStage("main"); setStore((s) => ({ ...s, entered: true })); };
  const onOpen = (id, lockedTap) => {
    if (lockedTap) { showToast(`Open the other ${regular.length - openedRegular} box${regular.length - openedRegular === 1 ? "" : "es"} first 🔒`); return; }
    setStore((s) => (s.opened.includes(id) ? s : { ...s, opened: [...s.opened, id] }));
    if (id === "final") setFinal(true); else setActive(id);
  };
  const sendHug = () => {
    setStore((s) => ({ ...s, hugs: (s.hugs || 0) + 1 }));
    confetti(90);
    try { navigator.vibrate && navigator.vibrate([60, 40, 120]); } catch (e) { }
    showToast(C.distance.hugSent.replace("{km}", KM_TXT));
  };
  const toggleBucket = (i) => setStore((s) => ({ ...s, bucket: s.bucket.includes(i) ? s.bucket.filter((x) => x !== i) : [...s.bucket, i] }));
  const reset = () => { if (confirm("Reset all opened boxes and start the surprise again?")) { setStore((s) => ({ opened: [], bucket: [], entered: false, hugs: s.hugs || 0, unlocked: false })); prevAll.current = false; setStage(hasLock ? "lock" : countdownActive() ? "countdown" : "intro"); } };

  const content = { gallery: <Gallery />, timeline: <Timeline />, letters: <Letters />, quiz: <Quiz />, reasons: <Reasons />, cake: <Cake />, bucket: <Bucket done={store.bucket} toggle={toggleBucket} /> };

  return (
    <>
      <Ambient />
      <AnimatePresence mode="wait">
        {stage === "lock" ? (
          <PasscodeGate key="lock" onUnlock={unlock} />
        ) : stage === "countdown" ? (
          <Countdown key="countdown" onDone={() => setStage("intro")} />
        ) : stage === "intro" ? (
          <Intro key="intro" onEnter={enter} returning={store.entered} />
        ) : (
          <motion.main key="main" className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-28" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9 }}>
            <header className="text-center">
              <motion.h1 className="script" style={{ fontSize: "clamp(2.6rem, 11vw, 5rem)", lineHeight: 1.05 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.9 }}>
                Happy Birthday, {C.herName}
              </motion.h1>
              <Nicknames />
              <p className="soft mt-1">{daysLine()}</p>
            </header>

            <DistanceCard hugs={store.hugs || 0} onHug={sendHug} />

            <section className="mt-10 sm:mt-14" aria-labelledby="boxes-title">
              <h2 id="boxes-title" className="text-center text-2xl sm:text-3xl font-medium" style={{ letterSpacing: "-.01em" }}>Your Little Boxes of Happiness 🎁</h2>
              <div className="glass rounded-3xl max-w-md mx-auto mt-5 px-5 py-4">
                <div className="flex justify-between items-baseline text-sm mb-2">
                  <span className="font-medium">{openedRegular} of {regular.length} boxes opened</span>
                  <span className="faint">{allOpen ? "Final surprise unlocked 💍" : "Final surprise locked"}</span>
                </div>
                <div className="prog-track"><motion.div className="prog-fill" initial={{ width: 0 }} animate={{ width: `${(openedRegular / regular.length) * 100}%` }} transition={{ duration: 0.8 }} /></div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-9 sm:gap-x-8 mt-12">
                {BOX_ORDER.map((id, idx) => (
                  <GiftBox key={id} id={id} index={idx} opened={store.opened.includes(id)} locked={id === "final" && !allOpen} onOpen={onOpen} />
                ))}
              </div>
            </section>

            <footer className="text-center mt-16 soft text-sm space-y-1">
              <p className="script" style={{ fontSize: "1.6rem", color: "var(--ink)" }}>Made with all my love, {C.yourName}</p>
              <button className="linkish" onClick={reset}>Start the surprise over</button>
            </footer>
          </motion.main>
        )}
      </AnimatePresence>

      <AnimatePresence>{active && <Modal key={active} id={active} onClose={() => setActive(null)}>{content[active]}</Modal>}</AnimatePresence>
      <AnimatePresence>{final && <FinalSurprise onClose={() => setFinal(false)} />}</AnimatePresence>

      {/* secret button */}
      {!final && (
        <motion.button className="fab glass" style={{ left: 16 }} onClick={() => setSecret(true)} aria-label="A secret" title="psst…" animate={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 6 }}>🗝️</motion.button>
      )}
      <button className="fab glass" style={{ right: 16, zIndex: 85 }} onClick={toggleMusic} aria-label={musicOn ? "Pause music" : "Play music"} aria-pressed={musicOn}>
        {musicOn ? <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 0.9, repeat: Infinity }}>🎵</motion.span> : <span style={{ opacity: 0.7 }}>🔇</span>}
      </button>

      <AnimatePresence>
        {secret && (
          <motion.div className="overlay z-[70]" style={{ background: "rgba(30,12,36,.6)" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSecret(false)}>
            <motion.div className="letter-card max-w-sm w-full px-7 py-8 text-center" initial={{ scale: 0.5, rotate: -10 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.5, opacity: 0 }} transition={{ type: "spring", stiffness: 160, damping: 14 }} onClick={(e) => e.stopPropagation()}>
              <div style={{ fontSize: "2.4rem" }}>🤫</div>
              <div className="script mt-1" style={{ fontSize: "2rem" }}>Just between us</div>
              <p className="hand mt-3" style={{ fontSize: "1.5rem", lineHeight: 1.3 }}>{C.secretMessage}</p>
              <button className="btn btn-small mt-5" style={{ background: "#F3DDE6", color: "#4A2C52" }} onClick={() => setSecret(false)}>Keep it secret</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && <motion.div className="toast glass" initial={{ opacity: 0, y: 20, x: "-50%" }} animate={{ opacity: 1, y: 0, x: "-50%" }} exit={{ opacity: 0, y: 20, x: "-50%" }}>{toast}</motion.div>}
      </AnimatePresence>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
