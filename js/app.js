/**
 * TPSLAY 2026 — Основная логика голосования
 * Группа ТПС-3-108 | Партнёр: ОАО «РЖД»
 */

document.addEventListener("DOMContentLoaded", () => {
  // ================= МИНИМАЛИСТИЧНЫЕ МОНОХРОМНЫЕ SVG-ИКОНКИ =================
  const MINIMAL_ICONS = {
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    utensils: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2"/><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"/><path d="M3 4h8"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/>',
    glasses: '<circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/><path d="M14 15a2 2 0 0 0-4 0"/><path d="M2.5 13 5 7c.7-1.3 1.4-2 3-2"/><path d="M21.5 13 19 7c-.7-1.3-1.5-2-3-2"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    masks: '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    crown: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    alert: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
    loader: '<path d="M21 12a9 9 0 1 1-6.219-8.56"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    ghost: '<path d="M9 10h.01"/><path d="M15 10h.01"/><path d="M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/>',
    skull: '<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>',
    alertTriangle: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
  };

  function renderIcon(name, extraClass = "") {
    const path = MINIMAL_ICONS[name] || MINIMAL_ICONS.sparkles;
    return `<svg class="ui-icon ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  // ================= СОСТОЯНИЕ ПРИЛОЖЕНИЯ =================
  const state = {
    pin: "",
    voterName: "",
    currentStep: 0, // Индекс текущей номинации (0..14)
    votes: {},      // { nominationId: { id, name } }
    isSubmitting: false,
    hasSubmitted: false
  };

  // ================= ЭЛЕМЕНТЫ DOM =================
  const screens = {
    auth: document.getElementById("screen-auth"),
    voting: document.getElementById("screen-voting"),
    review: document.getElementById("screen-review"),
    success: document.getElementById("screen-success")
  };

  // Прогресс-бар и шапка
  const progressWrapper = document.getElementById("progress-wrapper");
  const currentStepNum = document.getElementById("current-step-num");
  const trainProgressLine = document.getElementById("train-progress-line");
  const trainIndicator = document.getElementById("train-indicator");

  // Авторизация
  const pinInput = document.getElementById("pin-input");
  const btnRevealPin = document.getElementById("btn-reveal-pin");
  const pinFeedback = document.getElementById("pin-feedback");
  const btnStartVoting = document.getElementById("btn-start-voting");

  // Экран голосования
  const nomCategoryBadge = document.getElementById("nom-category-badge");
  const nomTitle = document.getElementById("nom-title");
  const nomDesc = document.getElementById("nom-desc");
  const nomineesContainer = document.getElementById("nominees-container");

  // 3D Coverflow Карусель
  const coverflowSection = document.getElementById("coverflow-section");
  const coverflowCounter = document.getElementById("coverflow-counter");
  const coverflowStage = document.getElementById("coverflow-stage");
  const coverflowTrack = document.getElementById("coverflow-track");
  const cfBtnPrev = document.getElementById("cf-btn-prev");
  const cfBtnNext = document.getElementById("cf-btn-next");
  const cfSlideTitle = document.getElementById("cf-slide-title");
  const cfSlideAuthor = document.getElementById("cf-slide-author");
  const cfSlideSubtitle = document.getElementById("cf-slide-subtitle");
  const cfBtnVoteAuthor = document.getElementById("cf-btn-vote-author");
  const cfMetaRow = document.getElementById("cf-meta-row");
  const coverflowPagination = document.getElementById("coverflow-pagination");

  // Лайтбокс фото
  const photoLightboxModal = document.getElementById("photo-lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxAuthor = document.getElementById("lightbox-author");
  const btnCloseLightbox = document.getElementById("btn-close-lightbox");

  // Состояние Coverflow
  const cfState = {
    slides: [],
    activeIndex: 0,
    virtualIndex: 0,
    lastCaptionIndex: -1,
    nomination: null,
    slideEls: []
  };

  // Нижняя навигация
  const votingNavBar = document.getElementById("voting-nav-bar");
  const btnNavPrev = document.getElementById("btn-nav-prev");
  const btnNavNext = document.getElementById("btn-nav-next");
  const btnNextLabel = document.getElementById("btn-next-label");
  const navStatusText = document.getElementById("nav-status-text");

  // Экран проверки
  const reviewList = document.getElementById("review-list");
  const btnSubmitVote = document.getElementById("btn-submit-vote");
  const btnBackToQuiz = document.getElementById("btn-back-to-quiz");

  // Финальный экран
  const successVoterMsg = document.getElementById("success-voter-msg");
  const shareVoterName = document.getElementById("share-voter-name");
  const shareSummaryItems = document.getElementById("share-summary-items");
  const btnDownloadStory = document.getElementById("btn-download-story");
  const btnViewSummary = document.getElementById("btn-view-summary");
  const resetDevRow = document.getElementById("reset-dev-row");
  const btnResetVote = document.getElementById("btn-reset-vote");

  // Модальные окна
  const videoModal = document.getElementById("video-modal");
  const modalVideoTitle = document.getElementById("modal-video-title");
  const modalVideoPlayer = document.getElementById("modal-video-player");
  const modalVideoAmbience = document.getElementById("modal-video-ambience");
  const videoPlaceholderNotice = document.getElementById("video-placeholder-notice");
  const btnCloseModal = document.getElementById("btn-close-modal");
  const loadingOverlay = document.getElementById("loading-overlay");

  // Прелоадер ассетов (21st.dev Kokonut UI Loader)
  const assetPreloader = document.getElementById("asset-preloader");
  const kLoaderBar = document.getElementById("k-loader-bar");
  const preloaderMorphText = document.getElementById("preloader-morph-text");
  const preloaderPercent = document.getElementById("preloader-percent");
  const preloaderCount = document.getElementById("preloader-count");
  const btnSkipPreload = document.getElementById("btn-skip-preload");
  const preloadedImagesCache = [];

  let ambienceTimer = null;

  function isTestPin(code) {
    const s = String(code || "").trim();
    return s === "148877" || Boolean(CONFIG.TEST_PINS && CONFIG.TEST_PINS.includes(s));
  }

  // ================= ПРЕДЗАГРУЗКА ВСЕХ ФОТОГРАФИЙ =================
  function collectAllImageUrls() {
    const urls = new Set([
      "assets/rzd.png",
      "assets/train-icon.svg"
    ]);

    NOMINATIONS.forEach((nom) => {
      if (Array.isArray(nom.nominees)) {
        nom.nominees.forEach((m) => {
          if (m && m.photo && !/\/nom\d+_\d+\.jpg$/.test(m.photo)) {
            urls.add(m.photo);
          }
        });
      }
      const gallery = nom.gallery || nom.slides;
      if (Array.isArray(gallery)) {
        gallery.forEach((g) => {
          if (g && g.src) {
            urls.add(g.src);
          }
        });
      }
    });

    return Array.from(urls);
  }

  function startAssetPreload() {
    if (!assetPreloader) return;

    const urls = collectAllImageUrls();
    const total = urls.length;
    if (total === 0) {
      finishAssetPreload();
      return;
    }

    let settled = 0;
    let finished = false;
    let skipTimer = null;
    let safetyTimer = null;
    let lastStageLabel = "";

    function setMorphLabel(nextText) {
      if (!preloaderMorphText || nextText === lastStageLabel) return;
      lastStageLabel = nextText;
      preloaderMorphText.classList.add("is-morphing");
      setTimeout(() => {
        preloaderMorphText.textContent = nextText;
        preloaderMorphText.classList.remove("is-morphing");
      }, 150);
    }

    function updateBar() {
      const pct = Math.min(100, Math.round((settled / total) * 100));
      if (kLoaderBar) kLoaderBar.style.width = `${pct}%`;
      if (preloaderPercent) preloaderPercent.textContent = `${pct}%`;
      if (preloaderCount) preloaderCount.textContent = `${settled} / ${total}`;

      if (pct >= 100) {
        setMorphLabel("Всё готово!");
      } else if (pct >= 70) {
        setMorphLabel("Прогружаем галерею...");
      } else if (pct >= 30) {
        setMorphLabel("Загружаем фотографии...");
      } else {
        setMorphLabel("Подготовка TPSLAY 2026...");
      }
    }

    function finishAssetPreload() {
      if (finished) return;
      finished = true;
      if (skipTimer) clearTimeout(skipTimer);
      if (safetyTimer) clearTimeout(safetyTimer);
      settled = total;
      updateBar();
      setTimeout(() => {
        assetPreloader.classList.add("is-done");
      }, 320);
    }

    if (btnSkipPreload) {
      btnSkipPreload.addEventListener("click", finishAssetPreload);
      skipTimer = setTimeout(() => {
        if (!finished) btnSkipPreload.classList.remove("hidden");
      }, 5000);
    }

    // Жёсткий таймаут на случай обрыва сети
    safetyTimer = setTimeout(finishAssetPreload, 25000);

    updateBar();

    urls.forEach((url) => {
      const img = new Image();
      img.decoding = "async";

      let done = false;
      const onDone = () => {
        if (done) return;
        done = true;
        settled++;
        updateBar();
        if (settled >= total) {
          finishAssetPreload();
        }
      };

      img.onload = () => {
        preloadedImagesCache.push(img);
        if (typeof img.decode === "function") {
          img.decode().catch(() => {}).finally(onDone);
        } else {
          onDone();
        }
      };
      img.onerror = onDone;
      img.src = url;
    });
  }

  // ================= ИНИЦИАЛИЗАЦИЯ =================
  function init() {
    startAssetPreload();
    if (!CONFIG.DEBUG_MODE && resetDevRow) {
      resetDevRow.classList.add("hidden");
    }

    // Проверяем, голосовал ли пользователь ранее на этом устройстве
    const savedVote = getSavedVote();
    if (savedVote && savedVote.pin && savedVote.votes) {
      if (isTestPin(savedVote.pin)) {
        // Если предыдущий вход был тестовым, сбрасываем, чтобы тест можно было проходить бесконечно
        localStorage.removeItem(CONFIG.STORAGE_KEY_VOTED);
      } else {
        state.pin = savedVote.pin;
        state.votes = savedVote.votes;
        state.hasSubmitted = true;
        showSuccessScreen(false);
        return;
      }
    }

    bindEvents();
  }

  function bindEvents() {
    // Ввод PIN-кода
    pinInput.addEventListener("input", handlePinInput);
    pinInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !btnStartVoting.disabled) {
        startVoting();
      }
    });

    btnRevealPin.addEventListener("click", () => {
      const isPassword = pinInput.type === "password";
      pinInput.type = isPassword ? "text" : "password";
      btnRevealPin.innerHTML = renderIcon(isPassword ? "eyeOff" : "eye");
    });

    btnStartVoting.addEventListener("click", startVoting);

    // Навигация по номинациям
    btnNavPrev.addEventListener("click", () => goToStep(state.currentStep - 1, "prev"));
    btnNavNext.addEventListener("click", handleNextStep);

    // Экран проверки
    btnBackToQuiz.addEventListener("click", () => {
      showScreen("voting");
      renderNomination(state.currentStep);
    });
    btnSubmitVote.addEventListener("click", submitVotes);

    // Финальный экран
    btnDownloadStory.addEventListener("click", downloadStoryImage);
    btnViewSummary.addEventListener("click", () => {
      renderReviewScreen(true);
      showScreen("review");
    });

    if (btnResetVote) {
      btnResetVote.addEventListener("click", () => {
        if (confirm("Сбросить сохранённый голос на этом устройстве?")) {
          localStorage.removeItem(CONFIG.STORAGE_KEY_VOTED);
          location.reload();
        }
      });
    }

    // Видео-модалка и Лайтбокс фото
    btnCloseModal.addEventListener("click", closeVideoModal);
    videoModal.addEventListener("click", (e) => {
      if (e.target === videoModal) closeVideoModal();
    });

    if (btnCloseLightbox) {
      btnCloseLightbox.addEventListener("click", closePhotoLightbox);
    }
    if (photoLightboxModal) {
      photoLightboxModal.addEventListener("click", (e) => {
        if (e.target === photoLightboxModal) closePhotoLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!videoModal.classList.contains("hidden")) closeVideoModal();
        if (photoLightboxModal && !photoLightboxModal.classList.contains("hidden")) closePhotoLightbox();
        return;
      }
      if (coverflowSection && !coverflowSection.classList.contains("hidden") && photoLightboxModal.classList.contains("hidden")) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepCoverflow(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepCoverflow(1);
        }
      }
    });

    bindCoverflowEvents();
  }

  // ================= 1. АВТОРИЗАЦИЯ ПО PIN =================
  let pinCheckTimeout = null;

  function isValidPin(code) {
    if (isTestPin(code)) return true;
    if (Array.isArray(CONFIG.VALID_PINS)) {
      return CONFIG.VALID_PINS.includes(code);
    }
    return Boolean(CONFIG.VALID_PINS && Object.prototype.hasOwnProperty.call(CONFIG.VALID_PINS, code));
  }

  function handlePinInput() {
    // Оставляем только цифры (6 цифр)
    const raw = pinInput.value.replace(/\D/g, "").slice(0, 6);
    pinInput.value = raw;

    pinInput.classList.remove("valid", "error");
    btnStartVoting.disabled = true;

    if (raw.length < 6) {
      setFeedback("Введите 6 цифр вашего кода доступа", "info");
      return;
    }

    if (!isValidPin(raw)) {
      pinInput.classList.add("error");
      setFeedback("PIN-код не найден в списке группы ТПС-108", "error", "x");
      return;
    }

    state.pin = raw;

    // Бесконечный тестовый PIN-код: не проверяет сервер и не блокируется
    if (isTestPin(raw)) {
      pinInput.classList.add("valid");
      setFeedback("Тестовый режим (без отправки в таблицу)", "success", "check");
      btnStartVoting.disabled = false;
      return;
    }

    // Если подключён Google Apps Script — проверяем, не голосовал ли PIN на сервере
    if (CONFIG.GOOGLE_SCRIPT_URL) {
      setFeedback("Проверяем статус PIN-кода в системе...", "info", "loader");
      clearTimeout(pinCheckTimeout);
      pinCheckTimeout = setTimeout(() => checkRemotePinStatus(raw), 250);
    } else {
      pinInput.classList.add("valid");
      setFeedback("PIN-код принят", "success", "check");
      btnStartVoting.disabled = false;
    }
  }

  async function checkRemotePinStatus(pin) {
    try {
      const url = `${CONFIG.GOOGLE_SCRIPT_URL}?action=checkPin&pin=${encodeURIComponent(pin)}`;
      const res = await fetch(url);
      const data = await res.json();

      if (pinInput.value !== pin) return; // Пользователь уже изменил ввод

      if (data.status === "success" && data.hasVoted) {
        pinInput.classList.add("error");
        setFeedback("Этот PIN-код уже проголосовал ранее", "error", "alert");
        btnStartVoting.disabled = true;
      } else {
        pinInput.classList.add("valid");
        setFeedback("PIN-код принят", "success", "check");
        btnStartVoting.disabled = false;
      }
    } catch (err) {
      console.warn("Не удалось проверить PIN на сервере, разрешаем вход локально:", err);
      if (pinInput.value !== pin) return;
      pinInput.classList.add("valid");
      setFeedback("PIN-код принят", "success", "check");
      btnStartVoting.disabled = false;
    }
  }

  function setFeedback(text, type, iconName = null) {
    const iconHtml = iconName ? renderIcon(iconName, iconName === "loader" ? "ui-spin" : "") : "";
    pinFeedback.innerHTML = `<span class="icon-inline">${iconHtml}<span>${text}</span></span>`;
    pinFeedback.className = `pin-feedback ${type || ""}`;
  }

  function startVoting() {
    if (!state.pin) return;
    state.currentStep = 0;
    showScreen("voting");
    renderNomination(0);
  }

  // ================= 2. ПОШАГОВОЕ ГОЛОСОВАНИЕ =================
  function renderNomination(stepIndex, direction = null) {
    const nom = NOMINATIONS[stepIndex];
    if (!nom) return;

    const applyContent = () => {
      nomCategoryBadge.innerHTML = `<span class="icon-inline">${renderIcon(nom.icon)}<span>Номинация #${nom.id} • ${nom.badge}</span></span>`;
      if (typeof TPSFX !== "undefined" && TPSFX.scrambleText) {
        TPSFX.scrambleText(nomTitle, nom.title, 360);
      } else {
        nomTitle.textContent = nom.title;
      }
      nomDesc.textContent = nom.description;

      nomineesContainer.innerHTML = "";
      const selected = state.votes[nom.id];

      setupCoverflow(nom);

      nom.nominees.forEach((nominee) => {
        const isSel = Boolean(selected && (selected.id === nominee.id || selected.name === nominee.name));
        const card = createNomineeCard(nom.id, nominee, isSel);
        nomineesContainer.appendChild(card);
      });

      updateProgressUI(stepIndex);
      updateNavUI(stepIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    if (!direction) {
      applyContent();
      return;
    }

    const outClass = direction === "next" ? "slide-out-left" : "slide-out-right";
    const inClass = direction === "next" ? "slide-in-right" : "slide-in-left";

    screens.voting.classList.remove("slide-in-right", "slide-in-left", "slide-out-left", "slide-out-right");
    screens.voting.classList.add(outClass);

    setTimeout(() => {
      applyContent();
      screens.voting.classList.remove(outClass);
      screens.voting.classList.add(inClass);
      setTimeout(() => screens.voting.classList.remove(inClass), 380);
    }, 220);
  }

  function createNomineeCard(nominationId, nominee, isSelected) {
    const card = document.createElement("div");
    card.className = `nominee-card slay-portrait-card${isSelected ? " selected" : ""}`;
    card.dataset.nomineeId = nominee.id;

    const avatarFallback = createInitialsAvatar(nominee.name);

    card.innerHTML = `
      <div class="slay-card-aura" aria-hidden="true"></div>

      <div class="slay-portrait-stage">
        <div class="slay-portrait-halo" aria-hidden="true"></div>
        <img
          src="${nominee.photo}"
          alt="${nominee.name}"
          class="slay-portrait-img"
          onerror="this.onerror=null; this.src='${avatarFallback}';">
        <div class="nominee-check-badge" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
      </div>

      <div class="slay-card-body">
        <h3 class="slay-nominee-name">${nominee.name}</h3>
        ${nominee.video || nominee.videoTitle ? `
          <button type="button" class="slay-media-link icon-inline" title="Смотреть видео-досье">
            ${renderIcon("play")}<span>${nominee.videoTitle || "Видео-досье"}</span>
          </button>
        ` : `
          <p class="slay-nominee-tagline">${nominee.tagline}</p>
        `}
        <div class="slay-card-divider" aria-hidden="true"></div>

        <button type="button" class="slay-crystal-btn" aria-pressed="${isSelected ? "true" : "false"}">
          <span class="crystal-bracket left" aria-hidden="true"></span>
          <span class="crystal-core">
            <span class="crystal-facets" aria-hidden="true"></span>
            <span class="crystal-label">${isSelected ? "✓ ВЫБРАН" : "ВЫБРАТЬ"}</span>
          </span>
          <span class="crystal-bracket right" aria-hidden="true"></span>
        </button>
      </div>
    `;

    // Клик по карточке или кнопке «ВЫБРАТЬ»
    card.addEventListener("click", () => {
      selectNominee(nominationId, nominee);
    });

    // Клик по ссылке видео-досье (не вызывает выбор карточки)
    const videoBtn = card.querySelector(".slay-media-link");
    if (videoBtn) {
      videoBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openVideoModal(nominee);
      });
    }

    // 3D-наклон для десктопа (мышь)
    attachTiltEffect(card);

    return card;
  }

  function selectNominee(nominationId, nominee) {
    state.votes[nominationId] = {
      id: nominee.id,
      name: nominee.name
    };

    const cards = nomineesContainer.querySelectorAll(".nominee-card");
    cards.forEach((c) => {
      const active = c.dataset.nomineeId === nominee.id || c.querySelector(".slay-nominee-name")?.textContent.trim().toLowerCase() === nominee.name.trim().toLowerCase();
      c.classList.toggle("selected", active);
      const btn = c.querySelector(".slay-crystal-btn");
      const label = c.querySelector(".crystal-label");
      if (btn) btn.setAttribute("aria-pressed", active ? "true" : "false");
      if (label) label.textContent = active ? "✓ ВЫБРАН" : "ВЫБРАТЬ";
    });

    updateCoverflowAuthorBtn();
    updateNavUI(state.currentStep);
  }

  function updateProgressUI(stepIndex) {
    const total = NOMINATIONS.length;
    currentStepNum.textContent = stepIndex + 1;
    const percent = total > 1 ? (stepIndex / (total - 1)) * 100 : 100;
    trainProgressLine.style.width = `${percent}%`;
    trainIndicator.style.left = `${percent}%`;
  }

  function updateNavUI(stepIndex) {
    const nom = NOMINATIONS[stepIndex];
    const chosen = state.votes[nom.id];
    const isLast = stepIndex === NOMINATIONS.length - 1;

    btnNavPrev.disabled = stepIndex === 0;
    btnNavNext.disabled = !chosen;

    if (chosen) {
      navStatusText.textContent = `Выбран: ${chosen.name}`;
      navStatusText.style.color = "#FFFFFF";
    } else {
      navStatusText.textContent = "Выберите кандидата";
      navStatusText.style.color = "";
    }

    btnNextLabel.textContent = isLast ? "К отправке" : "Далее";
  }

  function goToStep(newIndex, direction) {
    if (newIndex < 0 || newIndex >= NOMINATIONS.length) return;
    state.currentStep = newIndex;
    renderNomination(newIndex, direction);
  }

  function handleNextStep() {
    const nom = NOMINATIONS[state.currentStep];
    if (!state.votes[nom.id]) return;

    if (state.currentStep < NOMINATIONS.length - 1) {
      goToStep(state.currentStep + 1, "next");
    } else {
      renderReviewScreen(false);
      showScreen("review");
    }
  }

  // ================= 3. ЭКРАН ПРОВЕРКИ И ОТПРАВКИ =================
  function renderReviewScreen(readOnly = false) {
    reviewList.innerHTML = "";

    NOMINATIONS.forEach((nom, idx) => {
      const choice = state.votes[nom.id];
      const item = document.createElement("div");
      item.className = "review-item";
      item.innerHTML = `
        <div class="review-item-left">
          <div class="review-num">${nom.id}</div>
          <div class="review-texts">
            <div class="review-nom-title"><span class="icon-inline">${renderIcon(nom.icon)}<span>${nom.title}</span></span></div>
            <div class="review-nominee-name">${choice ? choice.name : "Не выбрано"}</div>
          </div>
        </div>
        ${!readOnly ? `<button type="button" class="btn-edit-step" data-step="${idx}">Изменить</button>` : ""}
      `;

      const editBtn = item.querySelector(".btn-edit-step");
      if (editBtn) {
        editBtn.addEventListener("click", () => {
          state.currentStep = idx;
          showScreen("voting");
          renderNomination(idx);
        });
      }

      reviewList.appendChild(item);
    });

    if (readOnly) {
      btnSubmitVote.classList.add("hidden");
      btnBackToQuiz.innerHTML = "<span>← Вернуться к карточке результатов</span>";
      btnBackToQuiz.onclick = () => showScreen("success");
    } else {
      btnSubmitVote.classList.remove("hidden");
      btnBackToQuiz.innerHTML = "<span>← Вернуться к номинациям</span>";
      btnBackToQuiz.onclick = () => {
        showScreen("voting");
        renderNomination(state.currentStep);
      };
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitVotes() {
    if (state.isSubmitting) return;

    // Проверка, что выбраны все номинации
    if (Object.keys(state.votes).length < NOMINATIONS.length) {
      alert(`Пожалуйста, выберите кандидатов во всех ${NOMINATIONS.length} номинациях.`);
      return;
    }

    state.isSubmitting = true;
    loadingOverlay.classList.remove("hidden");

    // Формируем payload в формате { 1: "Имя", 2: "Имя", ... }
    const formattedVotes = {};
    NOMINATIONS.forEach((nom) => {
      formattedVotes[nom.id] = state.votes[nom.id] ? state.votes[nom.id].name : "";
    });

    const payload = {
      action: "vote",
      pin: state.pin,
      timestamp: new Date().toISOString(),
      votes: formattedVotes
    };

    try {
      if (isTestPin(state.pin)) {
        // Тестовый PIN 148877: не шлём в Google Таблицу и не блокируем повторный вход
        await new Promise((r) => setTimeout(r, 650));
        console.log("⚡ [ТЕСТОВЫЙ РЕЖИМ 148877] Голоса не отправлялись в Google Таблицу:", payload);
        localStorage.removeItem(CONFIG.STORAGE_KEY_VOTED);
        state.hasSubmitted = true;
        loadingOverlay.classList.add("hidden");
        showSuccessScreen(true, true);
        return;
      }

      if (CONFIG.GOOGLE_SCRIPT_URL) {
        // Отправка в Google Apps Script (text/plain для обхода preflight CORS)
        const response = await fetch(CONFIG.GOOGLE_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        if (result.status === "error") {
          throw new Error(result.message || "Ошибка при сохранении голоса");
        }
      } else {
        // Демо-режим (имитация задержки сети + вывод в консоль)
        await new Promise((r) => setTimeout(r, 900));
        console.log("[TPSLAY 2026 DEMO MODE] Отправленный JSON голосов:", JSON.stringify(payload, null, 2));
      }

      // Сохраняем факт голосования в localStorage
      saveVoteLocally({
        pin: state.pin,
        timestamp: payload.timestamp,
        votes: state.votes
      });

      state.hasSubmitted = true;
      loadingOverlay.classList.add("hidden");
      showSuccessScreen(true, false);
    } catch (err) {
      console.error("Ошибка отправки голоса:", err);
      loadingOverlay.classList.add("hidden");
      alert(`Ошибка отправки: ${err.message}`);
    } finally {
      state.isSubmitting = false;
    }
  }

  // ================= 4. ФИНАЛЬНЫЙ ЭКРАН И СТОРИС =================
  function showSuccessScreen(withConfetti = true, isTest = false) {
    if (isTest || isTestPin(state.pin)) {
      successVoterMsg.textContent = "Тестовый прогон завершён! Данные в Google Таблицу НЕ отправлялись.";
      shareVoterName.textContent = "Тестовый прогон • ТПС-108";
      if (resetDevRow) {
        resetDevRow.classList.remove("hidden");
        if (btnResetVote) btnResetVote.textContent = "Пройти тест ещё раз";
      }
    } else {
      successVoterMsg.textContent = "Твой голос принят и сохранён в истории группы ТПС-108!";
      shareVoterName.textContent = "Бюллетень • ТПС-108";
    }

    // Заполняем красивую карточку для сторис (ключевые номинации + TPS KING)
    const featuredIds = [1, 2, 3, 6, 9, 10, 14, 18];
    shareSummaryItems.innerHTML = "";

    featuredIds.forEach((id) => {
      const nom = NOMINATIONS.find((n) => n.id === id);
      const choice = state.votes[id] || state.votes[String(id)];
      if (!nom || !choice) return;

      const row = document.createElement("div");
      row.className = `share-row${id === 18 ? " highlight" : ""}`;
      row.innerHTML = `
        <span class="share-row-cat icon-inline">${renderIcon(nom.icon)}<span>${nom.title}</span></span>
        <span class="share-row-val">${choice.name}</span>
      `;
      shareSummaryItems.appendChild(row);
    });

    showScreen("success");

    if (withConfetti) {
      launchConfetti();
    }
  }

  function launchConfetti() {
    if (typeof confetti !== "function") return;
    const colors = ["#E21A1A", "#FFFFFF", "#141418", "#FF5252"];

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors
    });

    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0 },
        colors
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 1 },
        colors
      });
    }, 300);
  }

  async function downloadStoryImage() {
    if (typeof html2canvas !== "function") {
      alert("Библиотека генерации изображений не загрузилась. Проверьте подключение к интернету.");
      return;
    }

    const card = document.getElementById("share-card");
    const innerBtn = btnDownloadStory.querySelector(".lm-inner") || btnDownloadStory;
    const originalHtml = innerBtn.innerHTML;
    btnDownloadStory.disabled = true;
    innerBtn.innerHTML = `${renderIcon("loader", "ui-spin")}<span>Генерируем картинку...</span>`;

    try {
      const canvas = await html2canvas(card, {
        scale: 3,
        backgroundColor: "#0A0A0C",
        useCORS: true
      });

      const link = document.createElement("a");
      link.download = `TPSLAY_2026_${state.pin || "my_choice"}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Ошибка генерации картинки:", err);
      alert("Не удалось сохранить картинку. Вы можете сделать скриншот карточки выше!");
    } finally {
      btnDownloadStory.disabled = false;
      innerBtn.innerHTML = originalHtml;
    }
  }

  // ================= ВИДЕО-МОДАЛКА (AMBIENT CINEMA) =================
  function drawVideoAmbienceFrame() {
    if (!modalVideoAmbience || !modalVideoPlayer || modalVideoPlayer.readyState < 2) return;
    if (modalVideoAmbience.width !== 64 || modalVideoAmbience.height !== 64) {
      modalVideoAmbience.width = 64;
      modalVideoAmbience.height = 64;
    }
    const ctx = modalVideoAmbience.getContext("2d");
    if (!ctx) return;
    try {
      ctx.drawImage(modalVideoPlayer, 0, 0, 64, 64);
    } catch (_) {}
  }

  function startVideoAmbience() {
    stopVideoAmbience();
    drawVideoAmbienceFrame();
    ambienceTimer = setInterval(() => {
      if (!modalVideoPlayer.paused && !modalVideoPlayer.ended) {
        drawVideoAmbienceFrame();
      }
    }, 66);
  }

  function stopVideoAmbience() {
    if (ambienceTimer) {
      clearInterval(ambienceTimer);
      ambienceTimer = null;
    }
    if (modalVideoAmbience) {
      const ctx = modalVideoAmbience.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, modalVideoAmbience.width, modalVideoAmbience.height);
    }
  }

  function openVideoModal(nominee) {
    modalVideoTitle.textContent = nominee.videoTitle || `${nominee.name} — Видео-превью`;

    if (nominee.video) {
      modalVideoPlayer.classList.remove("hidden");
      if (modalVideoAmbience) modalVideoAmbience.classList.remove("hidden");
      videoPlaceholderNotice.classList.add("hidden");
      modalVideoPlayer.src = nominee.video;
      modalVideoPlayer.onloadeddata = drawVideoAmbienceFrame;
      modalVideoPlayer.onseeked = drawVideoAmbienceFrame;
      modalVideoPlayer.onplay = startVideoAmbience;
      modalVideoPlayer.load();
      startVideoAmbience();
      modalVideoPlayer.play().catch(() => {});
    } else {
      modalVideoPlayer.classList.add("hidden");
      if (modalVideoAmbience) modalVideoAmbience.classList.add("hidden");
      videoPlaceholderNotice.classList.remove("hidden");
    }

    videoModal.classList.remove("hidden");
  }

  function closeVideoModal() {
    stopVideoAmbience();
    modalVideoPlayer.pause();
    modalVideoPlayer.onloadeddata = null;
    modalVideoPlayer.onseeked = null;
    modalVideoPlayer.onplay = null;
    modalVideoPlayer.removeAttribute("src");
    modalVideoPlayer.load();
    videoModal.classList.add("hidden");
  }

  // ================= УТИЛИТЫ =================
  function showScreen(name) {
    Object.keys(screens).forEach((key) => {
      screens[key].classList.toggle("active", key === name);
    });

    const isVoting = name === "voting";
    progressWrapper.classList.toggle("hidden", !isVoting);
    votingNavBar.classList.toggle("hidden", !isVoting);
  }

  function attachTiltEffect(card) {
    if (window.matchMedia("(pointer: coarse)").matches) return; // Только для мыши

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-2px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  }

  function createInitialsAvatar(fullName) {
    const parts = fullName.replace("&", "").trim().split(/\s+/);
    const initials = ((parts[0] ? parts[0][0] : "T") + (parts[1] ? parts[1][0] : "P")).toUpperCase();
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 280">
        <defs>
          <radialGradient id="rim" cx="50%" cy="38%" r="48%">
            <stop offset="0%" stop-color="#FF5A1F" stop-opacity="0.45"/>
            <stop offset="55%" stop-color="#B91111" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="suit" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#222229"/>
            <stop offset="75%" stop-color="#0E0E12"/>
            <stop offset="100%" stop-color="#050507" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="rimStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FF7A2F" stop-opacity="0.9"/>
            <stop offset="50%" stop-color="#E21A1A" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#FF7A2F" stop-opacity="0.1"/>
          </linearGradient>
        </defs>
        <rect width="260" height="280" fill="none"/>
        <circle cx="130" cy="112" r="115" fill="url(#rim)"/>
        <!-- Плечи / пиджак -->
        <path d="M40 268 C42 204 74 176 130 176 C186 176 218 204 220 268 Z" fill="url(#suit)" stroke="url(#rimStroke)" stroke-width="1.6"/>
        <!-- Воротник и галстук (SLAY vibe) -->
        <polygon points="114,177 130,208 146,177" fill="#EAECEF" fill-opacity="0.88"/>
        <polygon points="126,184 134,184 137,228 130,238 123,228" fill="#141418"/>
        <!-- Голова / портретный медальон -->
        <circle cx="130" cy="112" r="50" fill="#14141A" stroke="url(#rimStroke)" stroke-width="2.2"/>
        <text x="130" y="128" text-anchor="middle" fill="#FFFFFF" font-family="Montserrat, Arial, sans-serif" font-weight="900" font-size="38" letter-spacing="2">${initials}</text>
      </svg>
    `.trim();
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function saveVoteLocally(data) {
    try {
      localStorage.setItem(CONFIG.STORAGE_KEY_VOTED, JSON.stringify(data));
    } catch (e) {
      console.warn("localStorage недоступен:", e);
    }
  }

  function getSavedVote() {
    try {
      const raw = localStorage.getItem(CONFIG.STORAGE_KEY_VOTED);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  // ================= 5. 3D COVERFLOW КАРУСЕЛЬ (21st.dev) =================
  function getSlideAuthor(slide) {
    if (!slide) return "Неизвестен";
    if (slide.author) return slide.author;
    if (Array.isArray(slide.meta)) {
      const m = slide.meta.find((x) => x.label && x.label.toLowerCase().includes("автор"));
      if (m && m.value) return m.value;
    }
    return slide.subtitle || "Неизвестен";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createGalleryPlaceholder(slide, idx) {
    const num = String(idx + 1).padStart(2, "0");
    const author = getSlideAuthor(slide);
    const title = (slide.title || `Кадр #${idx + 1}`).slice(0, 26);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <defs>
          <radialGradient id="cg" cx="50%" cy="40%" r="70%">
            <stop offset="0%" stop-color="#E21A1A" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#09090D" stop-opacity="1"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="#09090D"/>
        <rect width="400" height="400" fill="url(#cg)"/>
        <rect x="20" y="20" width="360" height="360" rx="18" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
        <circle cx="200" cy="155" r="46" fill="none" stroke="#E21A1A" stroke-width="2" stroke-opacity="0.8"/>
        <circle cx="200" cy="155" r="22" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-opacity="0.45"/>
        <text x="40" y="64" fill="rgba(255,255,255,0.4)" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="20">FRAME #${num}</text>
        <text x="200" y="256" text-anchor="middle" fill="#FFFFFF" font-family="Montserrat, Arial, sans-serif" font-weight="800" font-size="20">${escapeHtml(title)}</text>
        <text x="200" y="292" text-anchor="middle" fill="#E86235" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="16">Автор: ${escapeHtml(author)}</text>
        <text x="200" y="346" text-anchor="middle" fill="rgba(255,255,255,0.35)" font-family="Inter, Arial, sans-serif" font-size="12">Положите фото в assets/gallery/</text>
      </svg>
    `.trim();
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function setupCoverflow(nomination) {
    if (!coverflowSection) return;
    const slides = nomination.gallery || nomination.slides;

    if (!Array.isArray(slides) || slides.length === 0) {
      coverflowSection.classList.add("hidden");
      cfState.slides = [];
      cfState.nomination = null;
      cfState.slideEls = [];
      coverflowTrack.innerHTML = "";
      return;
    }

    cfState.slides = slides;
    cfState.nomination = nomination;
    cfState.activeIndex = 0;
    cfState.virtualIndex = 0;
    cfState.lastCaptionIndex = -1;
    cfState.slideEls = [];

    coverflowTrack.innerHTML = "";
    slides.forEach((slide, idx) => {
      const el = document.createElement("div");
      el.className = "cf-slide";
      el.dataset.index = String(idx);
      const author = getSlideAuthor(slide);
      const fallback = createGalleryPlaceholder(slide, idx);

      el.innerHTML = `
        <div class="cf-slide-inner">
          <img
            src="${slide.src}"
            alt="${escapeHtml(slide.alt || slide.title || author)}"
            class="cf-slide-img"
            draggable="false"
            onerror="this.onerror=null; this.src='${fallback}';">
          <div class="cf-slide-author-tag">${escapeHtml(author)}</div>
          <div class="cf-zoom-hint" title="Открыть фото крупнее" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
          </div>
        </div>
      `;

      coverflowTrack.appendChild(el);
      cfState.slideEls.push(el);
    });

    buildCoverflowPagination(slides.length);
    coverflowSection.classList.remove("hidden");
    updateCoverflowView();

    requestAnimationFrame(() => updateCoverflowView());
  }

  function buildCoverflowPagination(total) {
    if (!coverflowPagination) return;
    coverflowPagination.innerHTML = "";

    if (total <= 14) {
      const dotsWrap = document.createElement("div");
      dotsWrap.className = "cf-dots-wrap";
      for (let i = 0; i < total; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "cf-dot";
        dot.setAttribute("aria-label", `Фото ${i + 1}`);
        dot.addEventListener("click", () => goToCoverflowSlide(i));
        dotsWrap.appendChild(dot);
      }
      coverflowPagination.appendChild(dotsWrap);
    } else {
      // Для большого количества фото (15, 30, 100+) — удобный ползунок быстрой прокрутки
      const scrubberWrap = document.createElement("div");
      scrubberWrap.className = "cf-scrubber-wrap";
      scrubberWrap.innerHTML = `
        <span class="cf-scrubber-edge">1</span>
        <input type="range" class="cf-scrubber" min="0" max="${total - 1}" value="0" aria-label="Выбор фотографии">
        <span class="cf-scrubber-edge">${total}</span>
      `;
      const range = scrubberWrap.querySelector(".cf-scrubber");
      range.addEventListener("input", (e) => {
        goToCoverflowSlide(Number(e.target.value));
      });
      coverflowPagination.appendChild(scrubberWrap);
    }
  }

  function stepCoverflow(delta) {
    const total = cfState.slides.length;
    if (!total) return;
    const nextIdx = (cfState.activeIndex + delta + total) % total;
    goToCoverflowSlide(nextIdx);
  }

  function goToCoverflowSlide(index) {
    const total = cfState.slides.length;
    if (!total) return;
    const clamped = Math.max(0, Math.min(total - 1, index));
    cfState.activeIndex = clamped;
    cfState.virtualIndex = clamped;
    updateCoverflowView(clamped);
  }

  function updateCoverflowView(pos = cfState.virtualIndex) {
    const { slides, slideEls } = cfState;
    if (!slides.length) return;

    const total = slides.length;
    const isMobile = (coverflowStage ? coverflowStage.clientWidth : window.innerWidth) < 560;
    const baseOffset = isMobile ? 124 : 186;
    const stepOffset = isMobile ? 54 : 74;

    const nearest = Math.max(0, Math.min(total - 1, Math.round(pos)));
    cfState.activeIndex = nearest;

    slideEls.forEach((el, idx) => {
      const offset = idx - pos;
      const abs = Math.abs(offset);

      if (abs > 4.2) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
        el.style.visibility = "hidden";
        el.style.transform = `translate(-50%, -50%) translateX(${(offset >= 0 ? 1 : -1) * 430}px) scale(0.45)`;
        el.classList.remove("is-active");
        return;
      }

      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";

      const sign = offset >= 0 ? 1 : -1;
      let tx, tz, rot, scale, opacity, bright;

      if (abs <= 1) {
        // Непрерывная плавная кривая при переходе от центра (0) к боковому ряду (1)
        tx = offset * baseOffset;
        tz = -abs * 90;
        rot = -offset * 35;
        scale = 1 - abs * 0.18;
        opacity = 1 - abs * 0.14;
        bright = 1 - abs * 0.22;
      } else {
        tx = sign * (baseOffset + (abs - 1) * stepOffset);
        tz = -Math.min(250, 90 + (abs - 1) * 55);
        rot = -sign * Math.min(45, 35 + (abs - 1) * 4);
        scale = Math.max(0.54, 0.82 - (abs - 1) * 0.11);
        opacity = abs > 3.5 ? 0 : Math.max(0.22, 0.86 - (abs - 1) * 0.28);
        bright = Math.max(0.4, 0.78 - (abs - 1) * 0.16);
      }

      el.style.transform = `translate(-50%, -50%) translateX(${tx.toFixed(1)}px) translateZ(${tz.toFixed(1)}px) rotateY(${rot.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round(100 - abs * 10));
      el.style.filter = `brightness(${bright.toFixed(2)})`;
      el.classList.toggle("is-active", idx === nearest);
    });

    // Подпись, счётчик и автор обновляются мгновенно в реальном времени при смене ближайшего кадра
    if (cfState.lastCaptionIndex !== nearest) {
      cfState.lastCaptionIndex = nearest;
      syncCoverflowCaption(nearest);
    }
  }

  function syncCoverflowCaption(activeIndex) {
    const slides = cfState.slides;
    if (!slides.length) return;

    if (coverflowCounter) {
      coverflowCounter.textContent = `${activeIndex + 1} / ${slides.length}`;
    }

    const activeSlide = slides[activeIndex];
    const author = getSlideAuthor(activeSlide);

    if (cfSlideTitle) {
      cfSlideTitle.textContent = activeSlide.title || `Фотография #${activeIndex + 1}`;
    }
    if (cfSlideAuthor) {
      cfSlideAuthor.textContent = author;
    }
    if (cfSlideSubtitle) {
      const showSub = activeSlide.subtitle && activeSlide.subtitle !== author;
      cfSlideSubtitle.textContent = showSub ? activeSlide.subtitle : "";
      cfSlideSubtitle.classList.toggle("hidden", !showSub);
    }

    if (cfMetaRow) {
      cfMetaRow.innerHTML = "";
      if (Array.isArray(activeSlide.meta) && activeSlide.meta.length > 0) {
        activeSlide.meta.forEach((item) => {
          if (!item || !item.label) return;
          const chip = document.createElement("span");
          chip.className = "cf-meta-chip";
          chip.innerHTML = `<span class="cf-meta-lbl">${escapeHtml(item.label)}:</span> <strong>${escapeHtml(item.value)}</strong>`;
          cfMetaRow.appendChild(chip);
        });
        cfMetaRow.classList.remove("hidden");
      } else {
        cfMetaRow.classList.add("hidden");
      }
    }

    const dots = coverflowPagination?.querySelectorAll(".cf-dot");
    if (dots && dots.length) {
      dots.forEach((d, i) => d.classList.toggle("active", i === activeIndex));
    }
    const scrubber = coverflowPagination?.querySelector(".cf-scrubber");
    if (scrubber) {
      scrubber.value = String(activeIndex);
    }

    updateCoverflowAuthorBtn();
  }

  function updateCoverflowAuthorBtn() {
    if (!cfBtnVoteAuthor || !cfState.nomination || !cfState.slides.length) return;
    const activeSlide = cfState.slides[cfState.activeIndex];
    const author = getSlideAuthor(activeSlide);
    const chosen = state.votes[cfState.nomination.id];
    const isChosen = Boolean(chosen && chosen.name.trim().toLowerCase() === author.trim().toLowerCase());

    cfBtnVoteAuthor.classList.toggle("selected", isChosen);
    cfBtnVoteAuthor.innerHTML = isChosen
      ? `${renderIcon("check")}<span>Выбран: ${escapeHtml(author)}</span>`
      : `<span>Выбрать автора</span>`;
  }

  function pickCurrentCoverflowAuthor() {
    if (!cfState.nomination || !cfState.slides.length) return;
    const nom = cfState.nomination;
    const activeSlide = cfState.slides[cfState.activeIndex];
    const author = getSlideAuthor(activeSlide);

    const matched = nom.nominees.find(
      (n) => n.name.trim().toLowerCase() === author.trim().toLowerCase()
    );

    const targetNominee = matched || {
      id: `gallery_${author.trim().toLowerCase().replace(/\s+/g, "_")}`,
      name: author
    };

    selectNominee(nom.id, targetNominee);
  }

  function openPhotoLightbox(slide, imgSrc) {
    if (!photoLightboxModal || !slide) return;
    const author = getSlideAuthor(slide);
    if (lightboxImg) lightboxImg.src = imgSrc || slide.src;
    if (lightboxTitle) lightboxTitle.textContent = slide.title || "Фотография";
    if (lightboxAuthor) lightboxAuthor.textContent = `Автор: ${author}`;
    photoLightboxModal.classList.remove("hidden");
  }

  function closePhotoLightbox() {
    if (!photoLightboxModal) return;
    photoLightboxModal.classList.add("hidden");
    if (lightboxImg) lightboxImg.removeAttribute("src");
  }

  function bindCoverflowEvents() {
    if (cfBtnPrev) cfBtnPrev.addEventListener("click", () => stepCoverflow(-1));
    if (cfBtnNext) cfBtnNext.addEventListener("click", () => stepCoverflow(1));
    if (cfBtnVoteAuthor) cfBtnVoteAuthor.addEventListener("click", pickCurrentCoverflowAuthor);

    if (!coverflowStage) return;

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let startVirtual = 0;
    let lastMoveX = 0;
    let lastMoveTime = 0;
    let velocityX = 0;
    let moved = false;
    let activePointerId = null;

    coverflowStage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".cf-arrow-btn")) return;
      if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
      if (e.pointerType === "mouse") e.preventDefault();

      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      startVirtual = cfState.virtualIndex;
      lastMoveX = e.clientX;
      lastMoveTime = performance.now();
      velocityX = 0;
      moved = false;
      activePointerId = e.pointerId;

      coverflowStage.classList.add("cf-dragging");
      try { coverflowStage.setPointerCapture(e.pointerId); } catch (_) {}
    });

    coverflowStage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;

      if (!moved && Math.abs(dx) > 6) {
        moved = true;
      }

      if (moved) {
        const now = performance.now();
        const dt = Math.max(8, now - lastMoveTime);
        velocityX = (e.clientX - lastMoveX) / dt; // px/ms
        lastMoveX = e.clientX;
        lastMoveTime = now;

        const isMobile = coverflowStage.clientWidth < 560;
        const pxPerSlide = isMobile ? 125 : 175;
        let nextVirtual = startVirtual - dx / pxPerSlide;

        const maxIdx = Math.max(0, cfState.slides.length - 1);
        // Мягкое сопротивление (rubber-band) на краях
        if (nextVirtual < 0) {
          nextVirtual = nextVirtual * 0.28;
        } else if (nextVirtual > maxIdx) {
          nextVirtual = maxIdx + (nextVirtual - maxIdx) * 0.28;
        }

        cfState.virtualIndex = nextVirtual;
        updateCoverflowView(nextVirtual);
      } else if (Math.abs(dy) > 16 && e.pointerType === "touch") {
        // Если на телефоне скроллят страницу вертикально — не перехватываем
        isDragging = false;
        coverflowStage.classList.remove("cf-dragging");
      }
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      coverflowStage.classList.remove("cf-dragging");

      if (activePointerId !== null) {
        try { coverflowStage.releasePointerCapture(activePointerId); } catch (_) {}
        activePointerId = null;
      }

      if (moved) {
        // Инерция при быстром броске
        const momentumSlides = -velocityX * 0.35;
        const target = Math.round(cfState.virtualIndex + Math.max(-1.4, Math.min(1.4, momentumSlides)));
        goToCoverflowSlide(target);
        return;
      }

      // Чистый клик без перетаскивания
      const clickedEl = document.elementFromPoint(e.clientX, e.clientY)?.closest(".cf-slide");
      if (clickedEl) {
        const idx = Number(clickedEl.dataset.index);
        if (idx === cfState.activeIndex) {
          const img = clickedEl.querySelector(".cf-slide-img");
          openPhotoLightbox(cfState.slides[idx], img ? img.src : null);
        } else {
          goToCoverflowSlide(idx);
        }
      }
    };

    coverflowStage.addEventListener("pointerup", endDrag);
    coverflowStage.addEventListener("pointercancel", () => {
      if (!isDragging) return;
      isDragging = false;
      coverflowStage.classList.remove("cf-dragging");
      goToCoverflowSlide(Math.round(cfState.virtualIndex));
    });

    // Поддержка горизонтального скролла тачпадом/колесом
    let wheelLock = false;
    coverflowStage.addEventListener("wheel", (e) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
      if (Math.abs(delta) < 12) return;
      e.preventDefault();
      if (wheelLock) return;
      wheelLock = true;
      goToCoverflowSlide(cfState.activeIndex + (delta > 0 ? 1 : -1));
      setTimeout(() => { wheelLock = false; }, 180);
    }, { passive: false });

    window.addEventListener("resize", () => {
      if (coverflowSection && !coverflowSection.classList.contains("hidden")) {
        updateCoverflowView(cfState.virtualIndex);
      }
    });
  }

  init();
});
