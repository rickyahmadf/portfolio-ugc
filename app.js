(function () {
  const cfg = window.PORTFOLIO_CONFIG;
  if (!cfg) return;

  document.title = cfg.pageTitle || document.title;

  /* ------------------------------------------------------------------------
     SVG ICON LIBRARY (matching the reference screenshots)
     ------------------------------------------------------------------------ */
  const ICONS = {
    envelopeOutline: `
      <svg viewBox="0 0 28 22" width="32" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="1.5" y="1.5" width="25" height="19" rx="3"/>
        <path d="M2.5 3.5 L14 12.5 L25.5 3.5"/>
      </svg>
    `,
    play: `
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5.5v13l11-6.5-11-6.5Z"/>
      </svg>
    `,
    pause: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <rect x="6" y="5" width="4" height="14" rx="1"/>
        <rect x="14" y="5" width="4" height="14" rx="1"/>
      </svg>
    `,
    volumeOn: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/>
        <path d="M15.5 8.5a5 5 0 0 1 0 7"/>
      </svg>
    `,
    volumeOff: `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor"/>
        <line x1="22" y1="9" x2="16" y2="15"/>
        <line x1="16" y1="9" x2="22" y2="15"/>
      </svg>
    `,
    brain: `
      <svg viewBox="0 0 48 40" width="38" height="32" fill="none" aria-hidden="true">
        <path d="M16 32c-2.5 0-4.5-1.4-5.2-3.5-2.8-.6-4.8-3-4.8-6 0-1.6.6-3.1 1.6-4.2-.6-1-.9-2.2-.9-3.4 0-3.5 2.7-6.3 6.2-6.5C14 5.5 16.9 3.5 20.5 3.5c2.2 0 4.2.8 5.7 2.2 1.1-.4 2.2-.7 3.4-.7 4.7 0 8.5 3.5 8.9 8.1 2.4 1.1 4 3.5 4 6.3 0 3.7-2.8 6.7-6.4 7-1.1 2.2-3.4 3.6-6 3.6-1.5 0-2.9-.5-4-1.3-.9 1.6-2.5 3.8-4.5 5.6l-2.3-2.3c.8-1 1.4-1.9 1.7-2.6-.7.2-1.4.4-2.1.4-.9 0-2-.2-2.9.2Z" fill="#e99690" stroke="#111111" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M14 14c2 0 3.5 1.5 3.5 3.5M23 10c0 3 2.5 5 5 5M29 21c-2.5 0-4.5 1.5-5.5 3.5M14 23c2 0 3.8-1 4.8-2.5M34 14c-1.5 1-2.5 2.5-2.5 4.2" stroke="#111111" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
    `,
    phone: `
      <svg viewBox="0 0 28 42" width="24" height="36" fill="none" stroke="#111111" stroke-width="1.8" aria-hidden="true">
        <rect x="3" y="2" width="22" height="38" rx="3.5" fill="#ffffff"/>
        <line x1="11" y1="6" x2="17" y2="6" stroke-linecap="round"/>
      </svg>
    `,
    platforms: `
      <svg viewBox="0 0 54 42" width="44" height="34" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="igGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stop-color="#feda75"/>
            <stop offset="30%" stop-color="#fa7e1e"/>
            <stop offset="65%" stop-color="#d62976"/>
            <stop offset="100%" stop-color="#4f5bd5"/>
          </linearGradient>
        </defs>
        <g transform="rotate(-10 17 20)">
          <rect x="4" y="6" width="24" height="24" rx="6" fill="url(#igGrad)"/>
          <rect x="9.5" y="11.5" width="13" height="13" rx="3.8" stroke="#fff" stroke-width="1.7"/>
          <circle cx="16" cy="18" r="3" stroke="#fff" stroke-width="1.7"/>
          <circle cx="19.8" cy="14.2" r="0.9" fill="#fff"/>
        </g>
        <g transform="rotate(10 38 22)">
          <rect x="26" y="10" width="23" height="23" rx="5.5" fill="#111111" stroke="#ffffff" stroke-width="1.5"/>
          <path d="M40.5 15.5c.6 1.5 1.8 2.4 3.3 2.6v2.3c-1.2 0-2.3-.4-3.3-1v4.4a4.2 4.2 0 1 1-4.2-4.2c.3 0 .6 0 .9.1v2.3a1.9 1.9 0 1 0 1.1 1.8V15.5h2.2Z" fill="#ffffff"/>
        </g>
      </svg>
    `,
    handshake: `
      <svg viewBox="0 0 48 36" width="38" height="30" fill="none" aria-hidden="true">
        <path d="M5 13 13 7l8 4 6-3 12 7-4 5-10 8a2.5 2.5 0 0 1-3.4-.3l-1.6 1.3a2.2 2.2 0 0 1-3-.2l-1.5 1.1a2.1 2.1 0 0 1-2.8-.3L7 22l-2-9Z" fill="#cfa186" stroke="#111111" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M18 11 13 16c-1 1-.9 2.6.2 3.4 1 .8 2.5.6 3.3-.4l3.5-4.2M23 26l4 2.5M26 23l4.5 2.8M29 20l4 2.4" stroke="#111111" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    `,
    strategy: `
      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M24 6v3M12 11l2.2 2.2M36 11l-2.2 2.2M8 22h3M37 22h3"/>
        <path d="M17.5 31c-2.5-2-4-5-4-8.5a10.5 10.5 0 1 1 21 0c0 3.5-1.5 6.5-4 8.5-.8.7-1.5 1.8-1.5 3h-10c0-1.2-.7-2.3-1.5-3Z" fill="#111111"/>
        <circle cx="24" cy="22" r="3.5" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"/>
        <path d="M24 16.5v1.8M24 25.7v1.8M18.5 22h1.8M27.7 22h1.8M20.2 18.2l1.2 1.2M26.6 24.6l1.2 1.2M27.8 18.2l-1.2 1.2M21.4 24.6l-1.2 1.2" stroke="#ffffff" stroke-width="1.7"/>
        <path d="M19.5 37h9M21 40.5h6" stroke="#111111" stroke-width="2.2"/>
      </svg>
    `,
    creating: `
      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#111111" stroke-width="1.8" aria-hidden="true">
        <rect x="13" y="5" width="22" height="38" rx="3.5" fill="#ffffff"/>
        <line x1="21" y1="9" x2="27" y2="9" stroke-linecap="round"/>
      </svg>
    `,
    edits: `
      <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M10 38l3.2-9.8L31.4 10a2.5 2.5 0 0 1 3.5 0l3.1 3.1a2.5 2.5 0 0 1 0 3.5L19.8 34.8 10 38Z" fill="#111111"/>
        <path d="M13.2 28.2 19.8 34.8 10 38l3.2-9.8Z" fill="#ffffff"/>
        <path d="M10 38l1.4-4.2 2.8 2.8L10 38Z" fill="#111111"/>
        <path d="M28 13.4l6.6 6.6" stroke="#ffffff" stroke-width="2"/>
      </svg>
    `,
    delivery: `
      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#111111" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M26 10 36 14.5v10L26 29l-10-4.5v-10L26 10Z" fill="#ffffff"/>
        <path d="M16 14.5 26 19l10-4.5M26 19v10M21 12.2l10 4.5"/>
        <path d="M9 32.5h9l4.5 2.2h6.5a2.2 2.2 0 0 1 0 4.4h-7.5"/>
        <path d="M11 38h11l13-4.2a2.1 2.1 0 0 1 1.4 3.9L23 42.5H11V38Z" fill="#ffffff"/>
      </svg>
    `
  };

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 3400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function pauseAllVideos(exceptVideo) {
    document.querySelectorAll("video.phone-video").forEach((v) => {
      if (v !== exceptVideo) {
        if (!v.paused) v.pause();
        const screen = v.closest(".iphone-screen, .phone-screen");
        if (screen) {
          screen.classList.remove("is-playing");
          screen.classList.remove("is-loading");
        }
      }
    });
  }

  /**
   * Builds an interactive 9:16 video player inside a phone screen
   * with automatic fallback if poster/video files haven't been added yet.
   * Defers downloading the video until the user clicks Play when a poster exists.
   */
  function createPhonePlayer({
    videoSrc,
    posterSrc,
    hookPreview,
    isHero = false,
    overlayTop = "",
    overlayBottom = ""
  }) {
    const wrapper = document.createElement("div");
    wrapper.style.position = "relative";
    wrapper.style.width = "100%";
    wrapper.style.height = "100%";

    // Placeholder layer (visible when no poster/video file is present)
    const placeholder = document.createElement("div");
    placeholder.className = `phone-placeholder ${isHero ? "phone-placeholder--hero" : ""}`;
    const formatAssetPath = (p) => {
      const idx = p ? p.lastIndexOf("/") : -1;
      if (idx === -1) return escapeHtml(p || "");
      return `${escapeHtml(p.slice(0, idx + 1))}<br><b>${escapeHtml(p.slice(idx + 1))}</b>`;
    };
    if (isHero) {
      placeholder.innerHTML = `
        <div class="phone-placeholder-hook">${escapeHtml(overlayTop).replace(/\n/g, "<br>")}</div>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:11.5px;font-weight:500;opacity:0.9;">${escapeHtml(overlayBottom)}</div>
          <div class="phone-placeholder-hint">Taruh video/foto hero di:<br>${formatAssetPath(videoSrc || posterSrc)}</div>
        </div>
      `;
    } else {
      placeholder.innerHTML = `
        <div class="phone-placeholder-hook">${escapeHtml(hookPreview || "UGC Video")}</div>
        <div class="phone-placeholder-hint">Taruh video di:<br>${formatAssetPath(videoSrc)}</div>
      `;
    }
    wrapper.appendChild(placeholder);

    // Optional Poster image (skip if empty or mistakenly set to a video file)
    const isVideoFile = (p) => /\.(mp4|mov|webm|m4v)(\?.*)?$/i.test(p || "");
    const validPosterSrc = posterSrc && !isVideoFile(posterSrc) ? posterSrc : "";
    const encodedVideoSrc = videoSrc ? encodeURI(videoSrc) : "";

    let posterEl = null;
    if (validPosterSrc) {
      posterEl = document.createElement("img");
      posterEl.className = "phone-poster";
      posterEl.alt = hookPreview || "Video preview";
      posterEl.loading = "lazy";
      posterEl.decoding = "async";
      posterEl.src = encodeURI(validPosterSrc);
      posterEl.addEventListener("error", () => {
        posterEl.remove();
        if (encodedVideoSrc && !srcAttached) {
          srcAttached = true;
          videoEl.preload = "metadata";
          videoEl.src = `${encodedVideoSrc}#t=0.05`;
        }
      });
      wrapper.appendChild(posterEl);
    }

    // Video element (lazy-loaded on Play when a poster is available)
    const videoEl = document.createElement("video");
    videoEl.className = "phone-video";
    videoEl.playsInline = true;
    videoEl.preload = validPosterSrc ? "none" : "metadata";
    videoEl.loop = true;
    videoEl.style.opacity = "0"; // revealed once video data loads or plays

    let srcAttached = false;
    let videoAvailable = false;
    let loadFailed = false;

    if (encodedVideoSrc && !validPosterSrc) {
      srcAttached = true;
      videoEl.src = `${encodedVideoSrc}#t=0.05`;
    }

    function getScreen() {
      return wrapper.closest(".iphone-screen, .phone-screen");
    }

    videoEl.addEventListener("loadedmetadata", () => {
      videoAvailable = true;
      loadFailed = false;
    });
    videoEl.addEventListener("loadeddata", () => {
      videoAvailable = true;
      loadFailed = false;
      videoEl.style.opacity = "1";
      const screen = getScreen();
      if (screen) screen.classList.remove("is-loading");
    });
    videoEl.addEventListener("playing", () => {
      const screen = getScreen();
      if (screen) screen.classList.remove("is-loading");
    });
    videoEl.addEventListener("waiting", () => {
      const screen = getScreen();
      if (screen && !videoEl.paused) screen.classList.add("is-loading");
    });
    videoEl.addEventListener("error", () => {
      videoAvailable = false;
      loadFailed = true;
      videoEl.style.opacity = "0";
      const screen = getScreen();
      if (screen) {
        screen.classList.remove("is-loading");
        screen.classList.remove("is-playing");
      }
      if (posterEl && posterEl.parentNode) posterEl.style.display = "";
    });
    wrapper.appendChild(videoEl);

    // Center Play Button
    const playBtn = document.createElement("button");
    playBtn.type = "button";
    playBtn.className = "play-overlay-btn";
    playBtn.setAttribute("aria-label", "Play video");
    playBtn.innerHTML = ICONS.play;
    wrapper.appendChild(playBtn);

    // Mini Controls Bar (Pause & Mute/Unmute while playing)
    const controls = document.createElement("div");
    controls.className = "video-controls-bar";

    const pauseBtn = document.createElement("button");
    pauseBtn.type = "button";
    pauseBtn.className = "mini-ctrl-btn";
    pauseBtn.setAttribute("aria-label", "Pause video");
    pauseBtn.innerHTML = ICONS.pause;

    const muteBtn = document.createElement("button");
    muteBtn.type = "button";
    muteBtn.className = "mini-ctrl-btn";
    muteBtn.setAttribute("aria-label", "Toggle sound");
    muteBtn.innerHTML = ICONS.volumeOn;

    controls.appendChild(pauseBtn);
    controls.appendChild(muteBtn);
    wrapper.appendChild(controls);

    function togglePlay() {
      if (!encodedVideoSrc || loadFailed) {
        showToast(`Belum ada file video. Masukkan file ke: ${videoSrc}`);
        return;
      }
      const screen = getScreen();
      if (videoEl.paused) {
        pauseAllVideos(videoEl);
        if (!srcAttached) {
          srcAttached = true;
          videoEl.preload = "auto";
          videoEl.src = encodedVideoSrc;
        }
        if (screen && !videoAvailable) {
          screen.classList.add("is-loading");
        }
        videoEl.play().then(() => {
          videoEl.style.opacity = "1";
          if (posterEl && posterEl.parentNode) posterEl.style.display = "none";
          if (screen) {
            screen.classList.remove("is-loading");
            screen.classList.add("is-playing");
          }
        }).catch(() => {
          if (screen) screen.classList.remove("is-loading");
          if (loadFailed) {
            showToast(`Video tidak ditemukan di: ${videoSrc}`);
          } else {
            showToast("Klik sekali lagi untuk memutar video.");
          }
        });
      } else {
        videoEl.pause();
        if (screen) {
          screen.classList.remove("is-playing");
          screen.classList.remove("is-loading");
        }
      }
    }

    playBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });

    if (posterEl) {
      posterEl.style.cursor = "pointer";
      posterEl.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePlay();
      });
    }

    videoEl.addEventListener("click", () => {
      if (videoAvailable && !videoEl.paused) {
        togglePlay();
      }
    });

    pauseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlay();
    });

    muteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      videoEl.muted = !videoEl.muted;
      muteBtn.innerHTML = videoEl.muted ? ICONS.volumeOff : ICONS.volumeOn;
    });

    return wrapper;
  }

  /* ------------------------------------------------------------------------
     1. RENDER HERO
     ------------------------------------------------------------------------ */
  const hero = cfg.hero;
  const flagIdSvg = `<svg class="emoji-flag-id" viewBox="0 0 28 20" width="28" height="20" role="img" aria-label="Indonesia" style="display:inline-block;width:1.05em;height:0.75em;vertical-align:-0.08em;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,0.14);margin-left:2px;"><rect width="28" height="10" fill="#CE1126"/><rect y="10" width="28" height="10" fill="#FFFFFF"/></svg>`;
  document.getElementById("hero-greeting").innerHTML = escapeHtml(hero.greeting).replace(/🇮🇩/g, flagIdSvg);
  document.getElementById("hero-headline").innerHTML =
    `${escapeHtml(hero.headlineBefore)}<br><strong>${escapeHtml(hero.headlineBold)}</strong><br>${escapeHtml(hero.headlineAfter)}`;
  document.getElementById("hero-subheadline").textContent = hero.subheadline;

  /**
   * Builds a clean full-photo container for the Hero section (no phone card).
   */
  function createHeroPhoto(media) {
    const img = document.createElement("img");
    img.className = "hero-photo-full";
    img.src = media.photo || "foto-section.jpg";
    img.alt = hero.greeting || "Creator photo";
    return img;
  }

  const heroScreen = document.getElementById("hero-screen");
  const useHeroPhoto = hero.media.type === "photo" || (hero.media.photo && !hero.media.video);
  if (useHeroPhoto) {
    heroScreen.appendChild(createHeroPhoto(hero.media));
  } else {
    const phoneBox = document.createElement("div");
    phoneBox.className = "iphone-mockup";
    phoneBox.innerHTML = `
      <div class="iphone-notch">
        <span class="iphone-speaker"></span>
        <span class="iphone-camera"></span>
      </div>
      <div class="iphone-screen"></div>
    `;
    phoneBox.querySelector(".iphone-screen").appendChild(
      createPhonePlayer({
        videoSrc: hero.media.video,
        posterSrc: hero.media.poster,
        isHero: true,
        overlayTop: hero.media.fallbackOverlayTop,
        overlayBottom: hero.media.fallbackOverlayBottom
      })
    );
    heroScreen.appendChild(phoneBox);
  }

  const heroStats = document.getElementById("hero-stats");
  if (hero.stats && hero.stats.length > 0) {
    heroStats.hidden = false;
    heroStats.innerHTML = hero.stats.map((s) => `<p>${escapeHtml(s)}</p>`).join("");
  } else {
    heroStats.hidden = true;
    heroStats.innerHTML = "";
  }

  /* ------------------------------------------------------------------------
     2. RENDER CLIENTS
     ------------------------------------------------------------------------ */
  document.getElementById("clients-title").textContent = cfg.clientsSection.title;
  const clientsGrid = document.getElementById("clients-grid");

  cfg.clientsSection.items.forEach((client) => {
    const item = document.createElement("div");
    item.className = "client-item";

    const circle = document.createElement("div");
    circle.className = "client-circle";
    circle.style.background = client.bg || "#ffffff";

    const fallback = document.createElement("span");
    fallback.className = "client-fallback";
    fallback.style.color = client.textColor || "#111111";
    fallback.textContent = client.short || client.name;
    circle.appendChild(fallback);

    if (client.logo) {
      const img = document.createElement("img");
      img.src = client.logo;
      img.alt = `${client.name} logo`;
      img.addEventListener("error", () => img.remove());
      circle.appendChild(img);
    }

    const label = document.createElement("span");
    label.className = "client-name";
    label.textContent = client.name;

    item.appendChild(circle);
    item.appendChild(label);
    clientsGrid.appendChild(item);
  });

  if (cfg.clientsSection.moreText) {
    const moreSlot = document.createElement("div");
    moreSlot.className = "client-more";
    moreSlot.textContent = cfg.clientsSection.moreText;
    clientsGrid.appendChild(moreSlot);
  }

  /* ------------------------------------------------------------------------
     3. RENDER FEATURED PORTFOLIO
     ------------------------------------------------------------------------ */
  document.getElementById("portfolio-title").textContent = cfg.portfolioSection.title;
  const portfolioGrid = document.getElementById("portfolio-grid");

  cfg.portfolioSection.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "video-card";

    // Overlapping circular brand badge
    const badge = document.createElement("div");
    badge.className = "video-badge";
    badge.style.background = item.badgeBg || "#111111";

    const badgeFallback = document.createElement("span");
    badgeFallback.className = "video-badge-fallback";
    badgeFallback.style.color = item.badgeColor || "#ffffff";
    badgeFallback.textContent = item.badgeText || item.brand.slice(0, 2);
    badge.appendChild(badgeFallback);

    if (item.logo) {
      const logoImg = document.createElement("img");
      logoImg.src = item.logo;
      logoImg.alt = `${item.brand} logo`;
      logoImg.addEventListener("error", () => logoImg.remove());
      badge.appendChild(logoImg);
    }

    // Phone frame + video player
    const frame = document.createElement("div");
    frame.className = "phone-frame";
    const screen = document.createElement("div");
    screen.className = "phone-screen";
    screen.appendChild(
      createPhonePlayer({
        videoSrc: item.video,
        posterSrc: item.poster,
        hookPreview: item.hookPreview
      })
    );
    frame.appendChild(screen);

    // Meta labels
    const meta = document.createElement("div");
    meta.className = "video-meta";
    meta.innerHTML = `
      <h3 class="video-meta-brand">${escapeHtml(item.brand)}</h3>
      <p class="video-meta-product">${escapeHtml(item.product)}</p>
      <p class="video-meta-style">${escapeHtml(item.style)}</p>
    `;

    card.appendChild(badge);
    card.appendChild(frame);
    card.appendChild(meta);
    portfolioGrid.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     4. RENDER WHY TECH COMPANIES WORK WITH ME
     ------------------------------------------------------------------------ */
  document.getElementById("reasons-title").textContent = cfg.reasonsSection.title;
  const reasonsGrid = document.getElementById("reasons-grid");

  cfg.reasonsSection.items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "reason-card";

    const header = document.createElement("div");
    header.className = "reason-header";
    header.innerHTML = `
      <span class="reason-icon">${ICONS[item.icon] || ""}</span>
      <h3 class="reason-title">${escapeHtml(item.title)}</h3>
    `;
    card.appendChild(header);

    if (item.type === "list") {
      const ul = document.createElement("ul");
      ul.className = "reason-list";
      item.bullets.forEach((b) => {
        const li = document.createElement("li");
        li.textContent = b;
        ul.appendChild(li);
      });
      card.appendChild(ul);
    } else {
      const p = document.createElement("p");
      p.className = "reason-text";
      p.textContent = item.text;
      card.appendChild(p);
    }

    reasonsGrid.appendChild(card);
  });

  /* ------------------------------------------------------------------------
     5. RENDER BRAND I'VE MANAGED
     ------------------------------------------------------------------------ */
  const managedCfg = cfg.managedBrandsSection;
  const managedSection = document.getElementById("managed-brands");
  if (managedCfg && managedSection) {
    document.getElementById("managed-title").textContent = managedCfg.title;
    const managedList = document.getElementById("managed-list");

    function openAnalyticsLightbox(src, alt) {
      let lb = document.getElementById("analytics-lightbox");
      if (!lb) {
        lb = document.createElement("div");
        lb.id = "analytics-lightbox";
        lb.className = "analytics-lightbox";
        lb.setAttribute("role", "dialog");
        lb.setAttribute("aria-modal", "true");
        lb.innerHTML = `
          <button type="button" class="analytics-lightbox-close" aria-label="Close preview">&times;</button>
          <img class="analytics-lightbox-img" alt="" />
        `;
        lb.addEventListener("click", (e) => {
          if (e.target === lb || e.target.classList.contains("analytics-lightbox-close")) {
            lb.classList.remove("is-open");
          }
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape" && lb.classList.contains("is-open")) {
            lb.classList.remove("is-open");
          }
        });
        document.body.appendChild(lb);
      }
      const lbImg = lb.querySelector(".analytics-lightbox-img");
      lbImg.src = src;
      lbImg.alt = alt || "Analytics preview";
      lb.classList.add("is-open");
    }

    managedCfg.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "managed-card";

      const left = document.createElement("div");
      left.className = "managed-left";

      const brandRow = document.createElement("div");
      brandRow.className = "managed-brand-row";

      const iconBox = document.createElement("div");
      iconBox.className = "managed-brand-icon";
      iconBox.style.background = item.badgeBg || "#ffffff";
      iconBox.style.color = item.badgeColor || "#111111";

      const fallbackSpan = document.createElement("span");
      fallbackSpan.className = "managed-brand-fallback";
      fallbackSpan.textContent = item.badgeText || (item.brand ? item.brand.slice(0, 2) : "BR");
      iconBox.appendChild(fallbackSpan);

      if (item.logo) {
        const logoImg = document.createElement("img");
        logoImg.src = encodeURI(item.logo);
        logoImg.alt = `${item.brand} logo`;
        logoImg.addEventListener("error", () => logoImg.remove());
        iconBox.appendChild(logoImg);
      }

      const brandInfo = document.createElement("div");
      brandInfo.className = "managed-brand-info";
      brandInfo.innerHTML = `
        <h3 class="managed-brand-name">${escapeHtml(item.brand)}</h3>
        <p class="managed-brand-niche">${escapeHtml(item.niche)}</p>
      `;

      const summary = document.createElement("div");
      summary.className = "managed-metrics-summary";
      summary.innerHTML = (item.metricsSummary || [])
        .map((line) => `<span>${escapeHtml(line)}</span>`)
        .join("");

      brandRow.appendChild(iconBox);
      brandRow.appendChild(brandInfo);
      if (item.metricsSummary && item.metricsSummary.length > 0) {
        brandRow.appendChild(summary);
      }
      left.appendChild(brandRow);

      if (item.analyticsImage) {
        const imgBtn = document.createElement("button");
        imgBtn.type = "button";
        imgBtn.className = "managed-analytics-btn";
        imgBtn.setAttribute("aria-label", `Perbesar analitik ${item.brand}`);

        const img = document.createElement("img");
        img.className = "managed-analytics-img";
        img.src = encodeURI(item.analyticsImage);
        img.alt = item.analyticsAlt || `${item.brand} analytics`;
        img.loading = "lazy";
        img.decoding = "async";

        const zoomHint = document.createElement("span");
        zoomHint.className = "managed-zoom-hint";
        zoomHint.textContent = "Click to zoom";

        imgBtn.appendChild(img);
        imgBtn.appendChild(zoomHint);
        imgBtn.addEventListener("click", () => {
          openAnalyticsLightbox(img.src, img.alt);
        });
        left.appendChild(imgBtn);
      }

      const right = document.createElement("div");
      right.className = "managed-right";
      right.innerHTML = `
        <h3 class="managed-fit-title">${escapeHtml(item.fitTitle || "What makes me fit in this role?")}</h3>
        <ol class="managed-fit-list">
          ${(item.fitPoints || []).map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}
        </ol>
      `;

      card.appendChild(left);
      card.appendChild(right);
      managedList.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     6. RENDER PROCESS & CONTACT
     ------------------------------------------------------------------------ */
  document.getElementById("process-title").textContent = cfg.processSection.title;
  const processSteps = document.getElementById("process-steps");

  cfg.processSection.steps.forEach((step) => {
    const el = document.createElement("div");
    el.className = "process-step";
    el.innerHTML = `
      <div class="process-circle">${ICONS[step.icon] || ""}</div>
      <h3 class="process-step-title">${escapeHtml(step.title)}</h3>
      <p class="process-step-desc">${escapeHtml(step.description)}</p>
    `;
    processSteps.appendChild(el);
  });

  const contact = cfg.contactSection;
  document.getElementById("contact-title").textContent = contact.title;
  document.getElementById("contact-note").textContent = contact.responseNote;

  const emailRow = document.getElementById("contact-email-row");
  emailRow.innerHTML = `
    <span class="contact-email-text">
      <strong>${escapeHtml(contact.emailLabel)}</strong>
      <a class="contact-email-link" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
    </span>
    <button type="button" class="contact-mail-btn" id="copy-email-btn" title="Copy email address" aria-label="Copy email address">
      ${ICONS.envelopeOutline}
    </button>
  `;

  document.getElementById("copy-email-btn").addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(contact.email).then(() => {
        showToast(`Email disalin: ${contact.email}`);
      }).catch(() => {
        window.location.href = `mailto:${contact.email}`;
      });
    } else {
      window.location.href = `mailto:${contact.email}`;
    }
  });
})();
