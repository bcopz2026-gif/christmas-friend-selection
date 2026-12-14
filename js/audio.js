/**
 * Pure Web Audio API Festive Sound & Music Box Engine
 */
window.FestiveAudio = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let musicPlaying = false;
  let musicTimer = null;
  let noteIndex = 0;

  // "We Wish You a Merry Christmas" (frequency Hz, duration in beats)
  const MELODY = [
    [392.0, 1], [523.25, 1], [523.25, 0.5], [587.33, 0.5], [523.25, 0.5], [493.88, 0.5],
    [440.0, 1], [440.0, 1], [440.0, 1],
    [587.33, 1], [587.33, 0.5], [659.25, 0.5], [587.33, 0.5], [523.25, 0.5],
    [493.88, 1], [392.0, 1], [392.0, 1],
    [659.25, 1], [659.25, 0.5], [698.46, 0.5], [659.25, 0.5], [587.33, 0.5],
    [523.25, 1], [440.0, 1], [392.0, 0.5], [392.0, 0.5],
    [440.0, 1], [587.33, 1], [493.88, 1], [523.25, 2]
  ];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playBellNote(freq, delay, duration, vol = 0.08, type = "sine") {
    const ac = ensureContext();
    if (!ac) return;
    const now = ac.currentTime + delay;

    const osc = ac.createOscillator();
    const osc2 = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const g2 = ac.createGain();
    g2.gain.value = 0.25;

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(ac.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function playRevealChime() {
    if (!sfxEnabled) return;
    // Sparkling festive arpeggio (C5 - E5 - G5 - B5 - C6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((n, idx) => {
      playBellNote(n, idx * 0.07, 0.85, 0.075);
    });
  }

  function playHoverTick() {
    if (!sfxEnabled) return;
    playBellNote(1174.66, 0, 0.14, 0.025);
  }

  function playTreeSparkle() {
    if (!sfxEnabled) return;
    [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((n, idx) => {
      playBellNote(n, idx * 0.055, 0.65, 0.06);
    });
  }

  function playChurchBells() {
    if (!sfxEnabled) return;
    [392.0, 493.88, 587.33, 392.0].forEach((n, idx) => {
      playBellNote(n, idx * 0.22, 1.35, 0.08, "triangle");
    });
  }

  function playSnowmanPop() {
    if (!sfxEnabled) return;
    playBellNote(659.25, 0, 0.22, 0.055);
    playBellNote(987.77, 0.08, 0.3, 0.06);
  }

  function playShootingStar() {
    if (!sfxEnabled) return;
    [1318.5, 1174.66, 987.77, 783.99].forEach((n, idx) => {
      playBellNote(n, idx * 0.05, 0.45, 0.045);
    });
  }

  function toggleMusic() {
    if (musicPlaying) {
      stopMusic();
      return false;
    } else {
      startMusic();
      return true;
    }
  }

  function startMusic() {
    ensureContext();
    if (musicPlaying) return;
    musicPlaying = true;
    noteIndex = 0;

    const step = () => {
      if (!musicPlaying) return;
      const [freq, beats] = MELODY[noteIndex % MELODY.length];
      playBellNote(freq, 0, beats * 0.45, 0.045, "sine");
      noteIndex++;
      musicTimer = setTimeout(step, beats * 380);
    };
    step();
  }

  function stopMusic() {
    musicPlaying = false;
    if (musicTimer) {
      clearTimeout(musicTimer);
      musicTimer = null;
    }
  }

  function setSfxEnabled(val) {
    sfxEnabled = !!val;
  }

  return {
    playRevealChime,
    playHoverTick,
    playTreeSparkle,
    playChurchBells,
    playSnowmanPop,
    playShootingStar,
    toggleMusic,
    startMusic,
    stopMusic,
    setSfxEnabled,
    isMusicPlaying: () => musicPlaying
  };
})();
