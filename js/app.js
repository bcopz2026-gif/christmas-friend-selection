/**
 * Main Application Controller
 * Connects the 65-Santa Virtual World, Reveal Modal, Audio, Storage, and Bulk Manager.
 */
(async function () {
  const cfg = window.BCOPZ_CONFIG || {};
  const defaultList = (window.BCOPZ_PARTICIPANTS || []).map((p) => ({ ...p }));

  // Load cached local state immediately so the 3D scene and UI appear without waiting on remote network calls
  const getLocal = window.BcopzStorage.getLocal || window.BcopzStorage.get;
  const [savedParticipants, savedStateRaw] = await Promise.all([
    getLocal("participants"),
    getLocal("event_state")
  ]);
  const savedState = savedStateRaw || {};

  let participants = Array.isArray(savedParticipants) && savedParticipants.length > 0
    ? savedParticipants
    : defaultList;

  let revealedIds = new Set(Array.isArray(savedState.revealedIds) ? savedState.revealedIds : []);
  let shuffleOrder = Array.isArray(savedState.shuffleOrder) && savedState.shuffleOrder.length === participants.length
    ? savedState.shuffleOrder
    : participants.map((p) => p.id);

  // Selected Santas disappear from the courtyard by default so only remaining ones stay visible
  let hideRevealed = savedState.hideRevealed !== undefined ? Boolean(savedState.hideRevealed) : true;
  let showNameTags = savedState.showNameTags !== undefined ? Boolean(savedState.showNameTags) : true;
  let themeLocked = Boolean(savedState.themeLocked);
  let activeTheme = themeLocked && savedState.themeId ? savedState.themeId : "frost";
  let activeRevealSanta = null;

  try { document.fonts.load("700 40px Playfair"); } catch {}

  // Apply config text to UI
  document.getElementById("deptPill").innerHTML =
    `${cfg.department || "DEPARTMENT OF COMMERCE"} • ${cfg.course || "B.COM BANKING AND INSURANCE"} • <span class="bcopz-badge">${cfg.batchName || "BCOPZ"}</span>`;
  const bottomBrandName = document.getElementById("bottomBrandName");
  if (bottomBrandName) bottomBrandName.textContent = cfg.batchName || "BCOPZ";
  const brandDeptSub = document.getElementById("brandDeptSub");
  const brandCourseSub = document.getElementById("brandCourseSub");
  if (brandDeptSub && cfg.department) brandDeptSub.textContent = cfg.department.replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase());
  if (brandCourseSub && cfg.course) brandCourseSub.textContent = cfg.course.replace(/\b\w+/g, (w) => w[0] + w.slice(1).toLowerCase());
  document.getElementById("cornerNote").textContent =
    cfg.cornerNote || "Let's make this Christmas more special together ♡";
  document.getElementById("heroTagline").textContent =
    "Find your perfect Christmas friend!";

  // DOM Elements
  const canvas = document.getElementById("worldCanvas");
  const remainingCountEl = document.getElementById("remainingCount");
  const totalCountEl = document.getElementById("totalCount");
  const targetCountInput = document.getElementById("targetCountInput");
  const revealModal = document.getElementById("revealModal");
  const rosterModal = document.getElementById("rosterModal");
  const manageModal = document.getElementById("manageModal");
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2800);
  }

  function getPhotoUrl(person) {
    if (person.photo && person.photo.trim()) {
      return person.photo.trim();
    }
    return window.AvatarGenerator.createSampleAvatar(person.id, person.name);
  }

  let hasLocalMutation = false;
  let saveParticipantsTimer = null;

  async function saveEventState() {
    hasLocalMutation = true;
    await window.BcopzStorage.set("event_state", {
      revealedIds: Array.from(revealedIds),
      shuffleOrder,
      hideRevealed,
      showNameTags,
      themeId: activeTheme,
      themeLocked
    });
  }

  async function saveParticipants() {
    hasLocalMutation = true;
    if (saveParticipantsTimer) {
      clearTimeout(saveParticipantsTimer);
      saveParticipantsTimer = null;
    }
    await window.BcopzStorage.set("participants", participants);
  }

  function scheduleSaveParticipants() {
    hasLocalMutation = true;
    clearTimeout(saveParticipantsTimer);
    saveParticipantsTimer = setTimeout(() => {
      saveParticipantsTimer = null;
      window.BcopzStorage.set("participants", participants);
    }, 450);
  }

  function updateCounters() {
    const total = participants.length;
    const validRevealed = Array.from(revealedIds).filter((id) => participants.some((p) => p.id === id));
    const remaining = Math.max(0, total - validRevealed.length);

    remainingCountEl.textContent = remaining;
    totalCountEl.textContent = total;
    document.getElementById("manageBtnLabel").textContent = `Manage (${total})`;
    document.getElementById("manageCountHeading").textContent = total;
    document.getElementById("manageTabCount").textContent = total;
    document.getElementById("rosterTitle").textContent = `BCOPZ Christmas Roster (${total} Santas)`;
    document.getElementById("resetTotalNum").textContent = total;
    document.getElementById("resetTotalNum2").textContent = total;
    document.getElementById("resetBtnTotal").textContent = total;
    document.getElementById("resetProgressBtn").textContent = `Reset All Revealed (${validRevealed.length}/${total})`;
    if (targetCountInput) targetCountInput.value = total;
  }

  // Initialize World Engine
  const proximityPrompt = document.getElementById("proximityPrompt");
  const proxLabel = document.getElementById("proxLabel");
  const proxHint = document.getElementById("proxHint");
  let lastHoveredId = null;
  const world = new window.ChristmasWorld.WorldEngine(canvas, {
    onHoverSanta: (santa) => {
      if (santa && santa.santaIndex !== lastHoveredId) {
        lastHoveredId = santa.santaIndex;
        window.FestiveAudio.playHoverTick();
      } else if (!santa) {
        lastHoveredId = null;
      }
    },
    onSelectSanta: (santa) => {
      openRevealForSanta(santa);
    },
    onProximityChange: (info) => {
      if (!proximityPrompt) return;
      if (info) {
        proxLabel.textContent = info.label;
        proxHint.textContent = info.hint;
        proximityPrompt.classList.remove("hidden");
      } else {
        proximityPrompt.classList.add("hidden");
      }
    },
    onPropInteract: (propId) => {
      if (propId === "citadel") {
        window.FestiveAudio.playTreeSparkle();
        showToast("🎄 The Grand Christmas Tree illuminates Friendship Plaza!");
      } else if (propId === "workshop") {
        window.FestiveAudio.playChurchBells();
        showToast("🎅 Santa's Workshop is bustling with festive magic!");
      } else if (propId === "lake") {
        window.FestiveAudio.playTreeSparkle();
        showToast("❄️ Starlight shimmers across the Frozen Crystal Lake!");
      } else if (propId === "pavilion") {
        window.FestiveAudio.playChurchBells();
        showToast("🏛 Welcome to the BCOPZ Santa Town Pavilion!");
      } else if (propId === "garden") {
        window.FestiveAudio.playSnowmanPop();
        showToast("🌸 Sky Garden blossoms shimmer in the twilight!");
      } else if (propId === "islands" || propId === "sky") {
        window.FestiveAudio.playShootingStar();
        if (propId === "islands") showToast("✨ Wishes launch across the Magic Islands!");
      } else if (propId === "board") {
        window.FestiveAudio.playTreeSparkle();
        showToast(`🎄 ${cfg.batchName || "BCOPZ"} wishes you a Merry Christmas!`);
      } else if (propId === "land-train") {
        window.FestiveAudio.playChurchBells();
        showToast("🚂 Choo-choo! Santa's Plaza Express hit turbo speed!");
      } else if (propId.startsWith("land-penguin")) {
        window.FestiveAudio.playSnowmanPop();
        showToast("🐧 *Squawk!* Penguin did a frosty belly-flop backflip!");
      } else if (propId.startsWith("land-reindeer")) {
        window.FestiveAudio.playTreeSparkle();
        showToast("🦌 Rudolph leaped sky-high with golden hoof sparkles!");
      } else if (propId.startsWith("land-gift")) {
        window.FestiveAudio.playRevealChime();
        showToast("🎁 Hey! That cheeky runaway gift box refuses to be opened!");
      } else if (propId.startsWith("land-nutcracker")) {
        window.FestiveAudio.playChurchBells();
        showToast("💂 *Click-clack!* Toy Nutcracker wound up to turbo march!");
      } else if (propId.startsWith("land-bauble")) {
        window.FestiveAudio.playSnowmanPop();
        showToast("🔮 Boing! Giant Christmas bauble bounced sky-high!");
      } else if (propId.startsWith("land-bunny")) {
        window.FestiveAudio.playSnowmanPop();
        showToast("🐰 Hop! Snow-Bunny leaped through the frost!");
      } else if (propId.startsWith("land-pinwheel")) {
        window.FestiveAudio.playTreeSparkle();
        showToast("🎡 Wheee! Holiday star pinwheel is spinning fast!");
      }
    }
  });

  function applyTheme(themeId) {
    activeTheme = themeId;
    document.body.dataset.theme = themeId;
    world.setTheme(themeId);
    document.querySelectorAll(".theme-option").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.theme === themeId);
    });
  }

  world.setParticipants(participants, shuffleOrder);
  world.setRevealedIds(revealedIds);
  world.setOptions({ hideRevealed, showNameTags });
  applyTheme(activeTheme);
  world.start();
  updateCounters();

  // =========================================================
  // REVEAL MODAL LOGIC
  // =========================================================
  function spawnModalConfetti() {
    const layer = document.getElementById("confettiLayer");
    layer.innerHTML = "";
    const colors = ["#ffd166", "#ff6b6b", "#4ade80", "#ffffff", "#f4a261", "#93c5fd"];
    for (let i = 0; i < 36; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = `${-10 - Math.random() * 30}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      layer.appendChild(piece);
    }
  }

  let revealPending = false;
  function openRevealForSanta(santa) {
    if (revealPending) return;
    const person = participants.find((p) => p.id === santa.participantId);
    if (!person) return;

    activeRevealSanta = santa;
    revealedIds.add(person.id);
    world.setRevealedIds(revealedIds);
    world.startSantaVanish(santa);
    updateCounters();
    saveEventState();

    window.FestiveAudio.playRevealChime();

    const img = document.getElementById("revealPhoto");
    img.onerror = () => {
      img.onerror = null;
      img.src = window.AvatarGenerator.createSampleAvatar(person.id, person.name);
    };
    img.src = getPhotoUrl(person);

    document.getElementById("revealBatch").textContent =
      `${cfg.batchName || "BCOPZ"} • Christmas Friendship Plaza`;
    document.getElementById("revealSantaNo").textContent =
      `🎅 Santa #${String(santa.santaIndex).padStart(2, "0")} of ${participants.length}`;
    document.getElementById("revealName").textContent = person.name;
    document.getElementById("revealSubtitle").textContent =
      person.subtitle || "B.Com Banking & Insurance • BCOPZ";
    document.getElementById("revealMessage").textContent =
      `"${person.message || cfg.posterQuote}"`;

    setTimeout(() => {
      revealModal.classList.remove("hidden");
      revealCard.classList.remove("is-entered");
      void revealCard.offsetWidth;
      revealCard.classList.add("is-entered");
      spawnModalConfetti();
      revealPending = false;
    }, santa.vanishing ? 1000 : 260);
    revealPending = true;
  }

  function closeRevealModal() {
    revealModal.classList.add("hidden");
    revealCard.style.transform = "";
    revealCard.classList.remove("is-entered");
    world.highlightedSantaId = null;
    activeRevealSanta = null;
  }

  // Interactive 3D tilt, dynamic sheen & portrait celebrate animation
  const revealCard = document.getElementById("revealCard");
  const revealPhotoWrap = document.getElementById("revealPhotoWrap");
  if (revealCard) {
    revealCard.addEventListener("mousemove", (e) => {
      const rect = revealCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const tiltY = (x - 0.5) * 7;
      const tiltX = (0.5 - y) * 7;
      revealCard.style.setProperty("--sheen-x", `${(x * 100).toFixed(1)}%`);
      revealCard.style.setProperty("--sheen-y", `${(y * 100).toFixed(1)}%`);
      revealCard.style.transform = `perspective(1000px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
    });
    revealCard.addEventListener("mouseleave", () => {
      revealCard.style.transform = "";
    });
  }
  if (revealPhotoWrap) {
    revealPhotoWrap.addEventListener("click", () => {
      revealPhotoWrap.classList.remove("is-celebrating");
      void revealPhotoWrap.offsetWidth;
      revealPhotoWrap.classList.add("is-celebrating");
      spawnModalConfetti();
      window.FestiveAudio.playRevealChime();
    });
  }

  document.getElementById("closeRevealBtn").addEventListener("click", closeRevealModal);
  document.getElementById("continueBtn").addEventListener("click", closeRevealModal);
  document.getElementById("unrevealBtn").addEventListener("click", async () => {
    if (!activeRevealSanta) return;
    activeRevealSanta.vanishing = false;
    activeRevealSanta.vanishTimer = 0;
    revealedIds.delete(activeRevealSanta.participantId);
    world.setRevealedIds(revealedIds);
    world.restoreSanta(activeRevealSanta);
    updateCounters();
    await saveEventState();
    showToast(`Santa #${activeRevealSanta.santaIndex} returned to the village.`);
    closeRevealModal();
  });

  revealModal.addEventListener("click", (e) => {
    if (e.target === revealModal) closeRevealModal();
  });

  // =========================================================
  // TOP HUD & CAMERA CONTROLS
  // =========================================================
  document.getElementById("zoomInBtn").addEventListener("click", () => world.adjustZoom(0.28));
  document.getElementById("zoomOutBtn").addEventListener("click", () => world.adjustZoom(-0.28));
  document.getElementById("resetCamBtn").addEventListener("click", () => {
    document.querySelectorAll(".landmark-btn").forEach((b) => b.classList.toggle("active", b.dataset.landmark === "plaza"));
    world.resetCamera();
  });

  const musicBtn = document.getElementById("musicBtn");
  musicBtn.addEventListener("click", () => {
    const playing = window.FestiveAudio.toggleMusic();
    musicBtn.classList.toggle("is-playing", playing);
    showToast(playing ? "Festive music box playing" : "Music paused");
  });

  const sfxBtn = document.getElementById("sfxBtn");
  let sfxOn = true;
  if (sfxBtn) {
    sfxBtn.addEventListener("click", () => {
      sfxOn = !sfxOn;
      window.FestiveAudio.setSfxEnabled(sfxOn);
      sfxBtn.classList.toggle("is-sfx-on", sfxOn);
      sfxBtn.classList.toggle("is-muted", !sfxOn);
      showToast(sfxOn ? "Sound effects enabled" : "Sound effects muted");
    });
  }

  if (proximityPrompt) {
    proximityPrompt.addEventListener("click", () => world.interactNearest());
  }

  document.querySelectorAll(".touch-pad-btn").forEach((btn) => {
    const [dx, dz] = (btn.dataset.move || "0,0").split(",").map(Number);
    const startMove = (e) => {
      e.preventDefault();
      btn.classList.add("active");
      world.setMoveInput(dx, dz);
    };
    const stopMove = () => {
      btn.classList.remove("active");
      world.setMoveInput(0, 0);
    };
    btn.addEventListener("pointerdown", startMove);
    btn.addEventListener("pointerup", stopMove);
    btn.addEventListener("pointercancel", stopMove);
    btn.addEventListener("pointerleave", stopMove);
  });

  document.querySelectorAll(".landmark-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".landmark-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      world.flyToLandmark(btn.dataset.landmark);
    });
  });

  document.getElementById("randomPickBtn").addEventListener("click", () => {
    const unrevealedSantas = world.santas.filter((s) => !revealedIds.has(s.participantId));
    if (unrevealedSantas.length === 0) {
      showToast("All Santas have been revealed! Click Reset to start again.");
      return;
    }
    const chosen = unrevealedSantas[Math.floor(Math.random() * unrevealedSantas.length)];
    world.highlightSanta(chosen.santaIndex);
    setTimeout(() => openRevealForSanta(chosen), 420);
  });

  // Theme Switcher Popover
  const themeBtn = document.getElementById("themeBtn");
  const themePopover = document.getElementById("themePopover");
  themeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    themePopover.classList.toggle("hidden");
  });
  document.querySelectorAll(".theme-option").forEach((btn) => {
    btn.addEventListener("click", async () => {
      themeLocked = true;
      applyTheme(btn.dataset.theme);
      themePopover.classList.add("hidden");
      await saveEventState();
      showToast(`Theme switched to ${btn.textContent.trim()}`);
    });
  });
  document.addEventListener("click", (e) => {
    if (!themePopover.contains(e.target) && e.target !== themeBtn) {
      themePopover.classList.add("hidden");
    }
  });

  // =========================================================
  // RESET FROM START MODAL
  // =========================================================
  const resetModal = document.getElementById("resetModal");
  async function resetFromStart(alsoShuffle) {
    revealedIds.clear();
    world.highlightedSantaId = null;
    world.santas.forEach((s) => {
      s.vanishing = false;
      s.vanishTimer = 0;
    });
    if (alsoShuffle) {
      const arr = participants.map((p) => p.id);
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      shuffleOrder = arr;
      world.setParticipants(participants, shuffleOrder);
    }
    world.setRevealedIds(revealedIds);
    world.resetCamera();
    updateCounters();
    await saveEventState();
    resetModal.classList.add("hidden");
    const total = participants.length;
    showToast(alsoShuffle ? `Reset to 0/${total} & shuffled all Santas!` : `Started fresh from 0 / ${total}!`);
  }

  document.getElementById("resetStartBtn").addEventListener("click", () => {
    resetModal.classList.remove("hidden");
  });
  document.getElementById("closeResetBtn").addEventListener("click", () => resetModal.classList.add("hidden"));
  document.getElementById("cancelResetBtn").addEventListener("click", () => resetModal.classList.add("hidden"));
  document.getElementById("confirmResetBtn").addEventListener("click", () => resetFromStart(false));
  document.getElementById("confirmResetShuffleBtn").addEventListener("click", () => resetFromStart(true));
  resetModal.addEventListener("click", (e) => {
    if (e.target === resetModal) resetModal.classList.add("hidden");
  });

  // =========================================================
  // ROSTER DRAWER
  // =========================================================
  const rosterGrid = document.getElementById("rosterGrid");
  const rosterSearch = document.getElementById("rosterSearch");
  const toggleHideRevealed = document.getElementById("toggleHideRevealed");
  const toggleShowTags = document.getElementById("toggleShowTags");

  toggleHideRevealed.checked = hideRevealed;
  toggleShowTags.checked = showNameTags;

  toggleHideRevealed.addEventListener("change", async () => {
    hideRevealed = toggleHideRevealed.checked;
    world.setOptions({ hideRevealed });
    await saveEventState();
  });

  toggleShowTags.addEventListener("change", async () => {
    showNameTags = toggleShowTags.checked;
    world.setOptions({ showNameTags });
    await saveEventState();
  });

  function renderRoster() {
    const q = (rosterSearch.value || "").trim().toLowerCase();
    rosterGrid.innerHTML = "";

    world.santas.forEach((santa) => {
      const p = participants.find((item) => item.id === santa.participantId);
      if (!p) return;
      const isRevealed = revealedIds.has(p.id);
      const displayLabel = isRevealed ? p.name : `Mystery Santa #${santa.santaIndex}`;

      if (q) {
        const matchSanta = `santa #${santa.santaIndex}`.includes(q) || `gift #${santa.santaIndex}`.includes(q) || `gift box #${santa.santaIndex}`.includes(q) || String(santa.santaIndex) === q;
        const matchName = isRevealed && p.name.toLowerCase().includes(q);
        if (!matchSanta && !matchName) return;
      }

      const card = document.createElement("div");
      card.className = `roster-item ${isRevealed ? "is-revealed" : ""}`;

      const img = document.createElement("img");
      img.className = "roster-thumb";
      img.loading = "lazy";
      img.decoding = "async";
      img.alt = displayLabel;
      if (isRevealed) {
        img.src = getPhotoUrl(p);
        img.onerror = () => {
          img.onerror = null;
          img.src = window.AvatarGenerator.createSampleAvatar(p.id, p.name);
        };
      } else {
        img.src =
          "data:image/svg+xml;utf8," +
          encodeURIComponent(
            `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 60'><rect width='60' height='60' fill='#132552'/><text x='30' y='38' font-size='28' text-anchor='middle'>🎅</text></svg>`
          );
      }

      const meta = document.createElement("div");
      meta.className = "roster-meta";
      meta.innerHTML = `
        <div class="roster-name"></div>
        <div class="roster-status">${isRevealed ? `✓ Revealed • Santa #${santa.santaIndex}` : "Tap to locate & reveal"}</div>
      `;

      meta.querySelector(".roster-name").textContent = displayLabel;
      card.appendChild(img);
      card.appendChild(meta);
      card.addEventListener("click", () => {
        rosterModal.classList.add("hidden");
        world.highlightSanta(santa.santaIndex);
        setTimeout(() => openRevealForSanta(santa), 380);
      });

      rosterGrid.appendChild(card);
    });
  }

  document.getElementById("rosterBtn").addEventListener("click", () => {
    renderRoster();
    rosterModal.classList.remove("hidden");
  });
  document.getElementById("closeRosterBtn").addEventListener("click", () => {
    rosterModal.classList.add("hidden");
  });
  rosterSearch.addEventListener("input", renderRoster);
  rosterModal.addEventListener("click", (e) => {
    if (e.target === rosterModal) rosterModal.classList.add("hidden");
  });

  // =========================================================
  // MANAGE 65 PARTICIPANTS & BULK UPLOAD MODAL
  // =========================================================
  const manageList = document.getElementById("manageList");
  const manageSearch = document.getElementById("manageSearch");
  const bulkNamesTextarea = document.getElementById("bulkNamesTextarea");
  const bulkPhotoStatus = document.getElementById("bulkPhotoStatus");

  // Tabs
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
      if (btn.dataset.tab === "tab-bulk") {
        bulkNamesTextarea.value = participants.map((m) => m.name).join("\n");
      }
    });
  });

  function resizeImageFile(file, maxSize = (navigator.deviceMemory && navigator.deviceMemory <= 4 ? 256 : 360)) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvasTmp = document.createElement("canvas");
          let w = img.width;
          let h = img.height;
          if (w > maxSize || h > maxSize) {
            if (w > h) {
              h = Math.round((h * maxSize) / w);
              w = maxSize;
            } else {
              w = Math.round((w * maxSize) / h);
              h = maxSize;
            }
          }
          canvasTmp.width = w;
          canvasTmp.height = h;
          const ctxTmp = canvasTmp.getContext("2d");
          ctxTmp.drawImage(img, 0, 0, w, h);
          resolve(canvasTmp.toDataURL("image/jpeg", 0.8));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function renderManageList() {
    const q = (manageSearch.value || "").trim().toLowerCase();
    const qNum = q.replace(/^#/, "");
    manageList.innerHTML = "";

    participants.forEach((p, idx) => {
      if (q && !p.name.toLowerCase().includes(q) && String(p.id) !== qNum) return;

      const row = document.createElement("div");
      row.className = "manage-row";

      const slot = document.createElement("div");
      slot.className = "manage-slot";
      slot.textContent = `#${p.id}`;

      const avatar = document.createElement("img");
      avatar.className = "manage-avatar";
      avatar.loading = "lazy";
      avatar.decoding = "async";
      avatar.src = getPhotoUrl(p);
      avatar.onerror = () => {
        avatar.onerror = null;
        avatar.src = window.AvatarGenerator.createSampleAvatar(p.id, p.name);
      };

      const nameIn = document.createElement("input");
      nameIn.className = "text-input";
      nameIn.type = "text";
      nameIn.autocomplete = "off";
      nameIn.autocapitalize = "words";
      nameIn.spellcheck = false;
      nameIn.value = p.name;
      nameIn.placeholder = "Full Name";
      let nameDirty = false;
      const commitName = (flush) => {
        p.name = nameIn.value;
        if (typeof world.updateParticipant === "function") world.updateParticipant(p);
        else world.setParticipants(participants, shuffleOrder);
        if (flush) {
          if (!nameDirty && saveParticipantsTimer === null) return;
          nameDirty = false;
          bulkNamesTextarea.value = participants.map((m) => m.name).join("\n");
          saveParticipants();
        } else {
          nameDirty = true;
          scheduleSaveParticipants();
        }
      };
      nameIn.addEventListener("input", () => commitName(false));
      nameIn.addEventListener("change", () => commitName(true));
      nameIn.addEventListener("blur", () => commitName(true));

      const subIn = document.createElement("input");
      subIn.className = "text-input";
      subIn.type = "text";
      subIn.value = p.subtitle || "";
      subIn.placeholder = "Class / Roll No";
      let subDirty = false;
      subIn.addEventListener("input", () => {
        p.subtitle = subIn.value;
        subDirty = true;
        scheduleSaveParticipants();
      });
      const flushSub = () => {
        p.subtitle = subIn.value;
        if (subDirty || saveParticipantsTimer !== null) {
          subDirty = false;
          saveParticipants();
        }
      };
      subIn.addEventListener("change", flushSub);
      subIn.addEventListener("blur", flushSub);

      const msgIn = document.createElement("input");
      msgIn.className = "text-input";
      msgIn.type = "text";
      msgIn.value = p.message || "";
      msgIn.placeholder = "Christmas wish message";
      let msgDirty = false;
      msgIn.addEventListener("input", () => {
        p.message = msgIn.value;
        msgDirty = true;
        scheduleSaveParticipants();
      });
      const flushMsg = () => {
        p.message = msgIn.value;
        if (msgDirty || saveParticipantsTimer !== null) {
          msgDirty = false;
          saveParticipants();
        }
      };
      msgIn.addEventListener("change", flushMsg);
      msgIn.addEventListener("blur", flushMsg);

      const rowActions = document.createElement("div");
      rowActions.className = "row-actions-group";

      const uploadLabel = document.createElement("label");
      uploadLabel.className = "upload-mini-btn";
      uploadLabel.textContent = p.photo ? "Change Photo" : "Upload Photo";
      const fileIn = document.createElement("input");
      fileIn.type = "file";
      fileIn.accept = "image/*";
      fileIn.hidden = true;
      fileIn.addEventListener("change", async () => {
        const file = fileIn.files && fileIn.files[0];
        fileIn.value = "";
        if (!file) return;
        try {
          const dataUrl = await resizeImageFile(file);
          p.photo = dataUrl;
          avatar.src = dataUrl;
          uploadLabel.textContent = "Change Photo";
          if (typeof world.updateParticipant === "function") world.updateParticipant(p);
          else world.setParticipants(participants, shuffleOrder);
          await saveParticipants();
          showToast(`Photo updated for ${p.name}`);
        } catch {
          showToast("Could not read that image file. Please try another.");
        }
      });
      uploadLabel.appendChild(fileIn);

      const removeBtn = document.createElement("button");
      removeBtn.className = "remove-mini-btn";
      removeBtn.title = "Remove this member";
      removeBtn.textContent = "×";
      removeBtn.addEventListener("click", async () => {
        if (participants.length <= 1) {
          showToast("At least 1 Santa must remain in the village.");
          return;
        }
        const curIdx = participants.indexOf(p);
        if (curIdx === -1) return;
        const removed = participants.splice(curIdx, 1)[0];
        shuffleOrder = shuffleOrder.filter((id) => id !== removed.id);
        revealedIds.delete(removed.id);
        world.setParticipants(participants, shuffleOrder);
        world.setRevealedIds(revealedIds);
        updateCounters();
        renderManageList();
        bulkNamesTextarea.value = participants.map((m) => m.name).join("\n");
        await saveParticipants();
        await saveEventState();
        showToast(`Removed ${removed.name} (Total: ${participants.length})`);
      });

      rowActions.appendChild(uploadLabel);
      rowActions.appendChild(removeBtn);

      row.appendChild(slot);
      row.appendChild(avatar);
      row.appendChild(nameIn);
      row.appendChild(subIn);
      row.appendChild(msgIn);
      row.appendChild(rowActions);
      manageList.appendChild(row);
    });
  }

  function createSampleMember(nextId) {
    return {
      id: nextId,
      name: `Christmas Friend #${nextId}`,
      subtitle: "B.Com B&I • BCOPZ",
      photo: "",
      message: "May the spirit of Christmas fill your heart with joy, peace and hope!"
    };
  }

  async function setMemberCount(newCount) {
    const clamped = Math.max(1, Math.min(200, Math.round(newCount || 65)));
    if (clamped > participants.length) {
      let maxId = participants.reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
      while (participants.length < clamped) {
        maxId++;
        const member = createSampleMember(maxId);
        participants.push(member);
        shuffleOrder.push(member.id);
      }
    } else if (clamped < participants.length) {
      const removed = participants.splice(clamped);
      const removedSet = new Set(removed.map((p) => p.id));
      shuffleOrder = shuffleOrder.filter((id) => !removedSet.has(id));
      removed.forEach((p) => revealedIds.delete(p.id));
    }
    world.setParticipants(participants, shuffleOrder);
    world.setRevealedIds(revealedIds);
    updateCounters();
    renderManageList();
    bulkNamesTextarea.value = participants.map((p) => p.name).join("\n");
    await saveParticipants();
    await saveEventState();
    showToast(`Total Santas adjusted to ${participants.length}`);
  }

  document.getElementById("addMemberBtn").addEventListener("click", () => {
    setMemberCount(participants.length + 1);
  });

  document.getElementById("applyCountBtn").addEventListener("click", () => {
    const val = parseInt(targetCountInput.value, 10);
    if (!Number.isFinite(val) || val < 1 || val > 200) {
      showToast("Enter a member count between 1 and 200.");
      return;
    }
    setMemberCount(val);
  });

  function closeManageModal() {
    manageModal.classList.add("hidden");
    bulkNamesTextarea.value = participants.map((m) => m.name).join("\n");
    if (saveParticipantsTimer) saveParticipants();
  }

  document.getElementById("manageBtn").addEventListener("click", () => {
    renderManageList();
    bulkNamesTextarea.value = participants.map((p) => p.name).join("\n");
    manageModal.classList.remove("hidden");
  });
  document.getElementById("closeManageBtn").addEventListener("click", closeManageModal);
  manageSearch.addEventListener("input", renderManageList);
  manageModal.addEventListener("click", (e) => {
    if (e.target === manageModal) closeManageModal();
  });

  // Bulk Photo Dropzone
  const photoDropzone = document.getElementById("photoDropzone");
  const bulkPhotoInput = document.getElementById("bulkPhotoInput");

  async function handleBulkFiles(fileList) {
    const files = Array.from(fileList).filter((f) => f.type.startsWith("image/"));
    if (!files.length) {
      showToast("Please select image files (JPG, PNG, WebP).");
      return;
    }

    files.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    let nextSequentialIdx = 0;
    let updatedCount = 0;
    let failedCount = 0;
    const usedIndices = new Set();

    for (const file of files) {
      if (updatedCount >= participants.length) break;
      const base = file.name.replace(/\.[^/.]+$/, "");
      const numMatch = base.match(/^(\d{1,3})[\s_.-]*(.*)$/);

      let targetIdx = -1;
      let parsedName = "";

      if (numMatch) {
        const n = parseInt(numMatch[1], 10);
        if (n >= 1 && n <= participants.length) {
          targetIdx = n - 1;
        }
        parsedName = numMatch[2].replace(/[_-]+/g, " ").trim();
      } else {
        parsedName = base.replace(/[_-]+/g, " ").trim();
      }

      if (targetIdx === -1) {
        while (usedIndices.has(nextSequentialIdx) && nextSequentialIdx < participants.length) {
          nextSequentialIdx++;
        }
        targetIdx = nextSequentialIdx++;
      }
      if (targetIdx >= participants.length) continue;

      try {
        const dataUrl = await resizeImageFile(file);
        usedIndices.add(targetIdx);
        participants[targetIdx].photo = dataUrl;
        if (parsedName && parsedName.length >= 2) {
          participants[targetIdx].name = parsedName;
        }
        updatedCount++;
      } catch {
        failedCount++;
      }
    }

    bulkPhotoInput.value = "";
    world.setParticipants(participants, shuffleOrder);
    await saveParticipants();
    renderManageList();
    bulkNamesTextarea.value = participants.map((p) => p.name).join("\n");

    bulkPhotoStatus.textContent = `Successfully imported ${updatedCount} photo(s) into the ${participants.length}-person roster${failedCount ? ` (${failedCount} skipped)` : ""}!`;
    bulkPhotoStatus.classList.remove("hidden");
    showToast(`Imported ${updatedCount} photo(s)!`);
  }

  bulkPhotoInput.addEventListener("change", () => handleBulkFiles(bulkPhotoInput.files));
  photoDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    photoDropzone.classList.add("dragover");
  });
  photoDropzone.addEventListener("dragleave", () => photoDropzone.classList.remove("dragover"));
  photoDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    photoDropzone.classList.remove("dragover");
    handleBulkFiles(e.dataTransfer.files);
  });

  // Bulk Paste 65 Names
  document.getElementById("applyBulkNamesBtn").addEventListener("click", async () => {
    const lines = bulkNamesTextarea.value
      .split(/\r?\n/)
      .map((l) => l.replace(/^\d+[\s.):-]+/, "").trim())
      .filter(Boolean);

    if (!lines.length) {
      showToast("Paste at least one name first.");
      return;
    }

    lines.slice(0, participants.length).forEach((name, idx) => {
      participants[idx].name = name;
    });

    world.setParticipants(participants, shuffleOrder);
    await saveParticipants();
    renderManageList();
    showToast(`Updated ${Math.min(lines.length, participants.length)} names!`);
  });

  // Shuffle Santas
  document.getElementById("shuffleBtn").addEventListener("click", async () => {
    const arr = participants.map((p) => p.id);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    shuffleOrder = arr;
    world.setParticipants(participants, shuffleOrder);
    await saveEventState();
    showToast(`All ${participants.length} Santas shuffled randomly!`);
  });

  // Reset Revealed Progress
  document.getElementById("resetProgressBtn").addEventListener("click", async () => {
    revealedIds.clear();
    world.setRevealedIds(revealedIds);
    updateCounters();
    await saveEventState();
    showToast(`All ${participants.length} Santas reset to unrevealed!`);
  });

  // Export participants.js
  document.getElementById("exportJsBtn").addEventListener("click", () => {
    if (saveParticipantsTimer) saveParticipants();
    const content = `window.BCOPZ_CONFIG = ${JSON.stringify(cfg, null, 2)};\n\nwindow.BCOPZ_PARTICIPANTS = ${JSON.stringify(participants, null, 2)};\n`;
    const blob = new Blob([content], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "participants.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("Downloaded participants.js!");
  });

  // Restore Default Sample 65
  document.getElementById("restoreDefaultBtn").addEventListener("click", async () => {
    if (saveParticipantsTimer) {
      clearTimeout(saveParticipantsTimer);
      saveParticipantsTimer = null;
    }
    revealPending = false;
    world.highlightedSantaId = null;
    participants = defaultList.map((p) => ({ ...p }));
    shuffleOrder = participants.map((p) => p.id);
    revealedIds.clear();
    await window.BcopzStorage.remove("participants");
    await saveEventState();
    world.setParticipants(participants, shuffleOrder);
    world.setRevealedIds(revealedIds);
    updateCounters();
    renderManageList();
    bulkNamesTextarea.value = participants.map((p) => p.name).join("\n");
    showToast(`Restored ${participants.length} sample participants!`);
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeRevealModal();
      rosterModal.classList.add("hidden");
      closeManageModal();
      resetModal.classList.add("hidden");
      themePopover.classList.add("hidden");
    }
  });

  function applyRemoteState(key, val) {
    if (key === "participants" && Array.isArray(val) && val.length > 0) {
      const isEditingManage =
        saveParticipantsTimer !== null ||
        (!manageModal.classList.contains("hidden") &&
          (manageModal.contains(document.activeElement) ||
            document.activeElement === bulkNamesTextarea ||
            manageList.contains(document.activeElement)));
      if (isEditingManage) return;
      participants = val;
      const validIds = new Set(participants.map((p) => p.id));
      shuffleOrder = shuffleOrder.filter((id) => validIds.has(id));
      participants.forEach((p) => {
        if (!shuffleOrder.includes(p.id)) shuffleOrder.push(p.id);
      });
      world.setParticipants(participants, shuffleOrder);
      updateCounters();
      if (!manageModal.classList.contains("hidden")) {
        renderManageList();
        bulkNamesTextarea.value = participants.map((p) => p.name).join("\n");
      }
      if (!rosterModal.classList.contains("hidden")) renderRoster();
    } else if (key === "event_state" && val && typeof val === "object") {
      if (Array.isArray(val.revealedIds)) {
        revealedIds = new Set(val.revealedIds);
        world.setRevealedIds(revealedIds);
      }
      if (Array.isArray(val.shuffleOrder)) {
        shuffleOrder = val.shuffleOrder;
        world.setParticipants(participants, shuffleOrder);
      }
      if (typeof val.hideRevealed === "boolean") {
        hideRevealed = val.hideRevealed;
        toggleHideRevealed.checked = hideRevealed;
        world.setOptions({ hideRevealed });
      }
      if (typeof val.showNameTags === "boolean") {
        showNameTags = val.showNameTags;
        toggleShowTags.checked = showNameTags;
        world.setOptions({ showNameTags });
      }
      if (val.themeLocked && val.themeId && val.themeId !== activeTheme) {
        themeLocked = true;
        applyTheme(val.themeId);
      }
      updateCounters();
      if (!rosterModal.classList.contains("hidden")) renderRoster();
    }
  }

  // Hydrate latest remote state in the background without delaying initial render
  Promise.all([
    window.BcopzStorage.get("participants"),
    window.BcopzStorage.get("event_state")
  ]).then(([remoteParticipants, remoteState]) => {
    if (hasLocalMutation) return;
    if (remoteParticipants) applyRemoteState("participants", remoteParticipants);
    if (remoteState) applyRemoteState("event_state", remoteState);
  }).catch(() => {});

  window.addEventListener("pagehide", () => {
    if (saveParticipantsTimer) saveParticipants();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden" && saveParticipantsTimer) saveParticipants();
  });

  // Live cross-device sync from Supabase
  if (typeof window.BcopzStorage.startSync === "function") {
    window.BcopzStorage.startSync(applyRemoteState, 5000);
  }
})();
