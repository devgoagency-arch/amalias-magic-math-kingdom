/* Amalia's Magic Math Kingdom — Web Audio SFX & Natural English Speech Synthesis */
(function (global) {
  "use strict";

  let audioCtx = null;
  let cachedVoice = null;

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function tone(freq, dur, type, vol, delay) {
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const now = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol || 0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (e) {}
  }

  function playSfx(name, enabled) {
    if (!enabled) return;
    switch (name) {
      case "correct":
      case "sparkle":
        tone(523.25, 0.12, "triangle", 0.16, 0);
        tone(659.25, 0.14, "triangle", 0.16, 0.09);
        tone(783.99, 0.22, "sine", 0.18, 0.18);
        break;
      case "crystal":
        tone(880, 0.08, "sine", 0.15, 0);
        tone(1174.66, 0.11, "triangle", 0.14, 0.06);
        tone(1567.98, 0.18, "sine", 0.12, 0.12);
        break;
      case "bundle":
        tone(440, 0.09, "triangle", 0.16, 0);
        tone(554.37, 0.1, "triangle", 0.16, 0.08);
        tone(659.25, 0.12, "triangle", 0.16, 0.16);
        tone(880, 0.22, "sine", 0.18, 0.24);
        break;
      case "unbundle":
        tone(783.99, 0.08, "triangle", 0.15, 0);
        tone(622.25, 0.09, "triangle", 0.15, 0.07);
        tone(493.88, 0.14, "sine", 0.14, 0.14);
        break;
      case "snap":
        tone(620, 0.06, "triangle", 0.16, 0);
        tone(930, 0.08, "sine", 0.13, 0.04);
        break;
      case "pour":
        tone(340, 0.09, "sine", 0.1, 0);
        tone(410, 0.09, "sine", 0.1, 0.07);
        break;
      case "pop":
        tone(680, 0.07, "sine", 0.18, 0);
        tone(1040, 0.09, "triangle", 0.12, 0.04);
        break;
      case "hop":
        tone(420, 0.08, "sine", 0.12, 0);
        tone(560, 0.08, "sine", 0.12, 0.05);
        break;
      case "coin":
        tone(987.77, 0.08, "sine", 0.14, 0);
        tone(1318.5, 0.18, "sine", 0.15, 0.07);
        break;
      case "cut":
        tone(320, 0.06, "triangle", 0.12, 0);
        tone(480, 0.09, "sine", 0.1, 0.05);
        break;
      case "wrong":
      case "soft":
        tone(300, 0.14, "sine", 0.1, 0);
        tone(260, 0.16, "sine", 0.09, 0.1);
        break;
      case "chest":
        tone(380, 0.1, "triangle", 0.16, 0);
        tone(520, 0.12, "triangle", 0.16, 0.07);
        break;
      case "fanfare":
      case "boss":
        tone(523.25, 0.13, "triangle", 0.18, 0);
        tone(659.25, 0.13, "triangle", 0.18, 0.11);
        tone(783.99, 0.15, "triangle", 0.18, 0.22);
        tone(1046.5, 0.35, "sine", 0.2, 0.34);
        break;
      default:
        tone(587.33, 0.09, "sine", 0.12, 0);
    }
  }

  function pickEnglishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const preferred = [
      (v) => /en[-_]US/i.test(v.lang) && /(Natural|Neural|Samantha|Google US English|Aria|Jenny|Ava|Zira)/i.test(v.name),
      (v) => /en[-_]GB/i.test(v.lang) && /(Natural|Neural|Google UK English Female|Libby|Sonia|Martha)/i.test(v.name),
      (v) => /en[-_]US/i.test(v.lang),
      (v) => /^en/i.test(v.lang)
    ];
    for (const fn of preferred) {
      const hit = voices.find(fn);
      if (hit) return hit;
    }
    return null;
  }

  if ("speechSynthesis" in window) {
    try {
      window.speechSynthesis.onvoiceschanged = () => { cachedVoice = pickEnglishVoice(); };
    } catch (e) {}
  }

  function cleanForSpeech(text) {
    return String(text || "")
      .replace(/[✨🎉🌟🦉🦄🐰🦊🐉💡⭐🍓🐾👑🏆🎁✏️🔊🔇🗣️🤫⛶🔐🗺️⚖️🚂💎🍰🌸⏰🛒📏🧩🪙]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function stopSpeak() {
    if (!("speechSynthesis" in window)) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }

  function speak(text, enabled, opts) {
    if (enabled === false || !text || !("speechSynthesis" in window)) return;
    const clean = cleanForSpeech(text);
    if (!clean) return;
    try {
      if (!opts || !opts.queue) window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      if (!cachedVoice) cachedVoice = pickEnglishVoice();
      if (cachedVoice) u.voice = cachedVoice;
      u.lang = (cachedVoice && cachedVoice.lang) || "en-US";
      u.rate = (opts && opts.rate) || 0.95;
      u.pitch = (opts && opts.pitch) || 1.06;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speakQueued(text, enabled) {
    speak(text, enabled, { queue: true });
  }

  function fireConfetti(big) {
    try {
      if (typeof window.confetti === "function") {
        window.confetti({
          particleCount: big ? 95 : 42,
          spread: big ? 80 : 58,
          origin: { y: 0.65 }
        });
      }
    } catch (e) {}
  }

  global.AMALIA_AUDIO = {
    playSfx,
    speak,
    speakQueued,
    stopSpeak,
    fireConfetti,
    getBestVoice: pickEnglishVoice
  };
})(window);
