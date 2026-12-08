(() => {
  "use strict";

  const STORAGE_KEY = "pulsochat_state_v1";
  const CHANNEL_NAME = "pulsochat_sync_v1";
  const TAB_ID = "tab_" + Math.random().toString(36).slice(2, 10);

  const AVATAR_COLORS = [
    "#2563eb",
    "#0891b2",
    "#7c3aed",
    "#db2777",
    "#ea580c",
    "#059669",
    "#4f46e5",
    "#d97706",
  ];

  const EMOJIS = [
    "😀", "😄", "😂", "🥹", "😍", "🤩", "😎",
    "🤔", "🙌", "👏", "👍", "👎", "❤️", "🔥",
    "🎉", "✨", "🚀", "💡", "👀", "🙏", "💯",
    "😅", "😢", "😮", "🤝", "✅", "⚡", "☕",
  ];

  const COUNTRIES = [
    { code: "ES", name: "España", flag: "🇪🇸", dial: "+34", placeholder: "612 345 678" },
    { code: "MX", name: "México", flag: "🇲🇽", dial: "+52", placeholder: "55 1234 5678" },
    { code: "AR", name: "Argentina", flag: "🇦🇷", dial: "+54", placeholder: "11 2345 6789" },
    { code: "CO", name: "Colombia", flag: "🇨🇴", dial: "+57", placeholder: "300 123 4567" },
    { code: "CL", name: "Chile", flag: "🇨🇱", dial: "+56", placeholder: "9 1234 5678" },
    { code: "PE", name: "Perú", flag: "🇵🇪", dial: "+51", placeholder: "987 654 321" },
    { code: "US", name: "Estados Unidos", flag: "🇺🇸", dial: "+1", placeholder: "415 555 0199" },
    { code: "EC", name: "Ecuador", flag: "🇪🇨", dial: "+593", placeholder: "99 123 4567" },
    { code: "VE", name: "Venezuela", flag: "🇻🇪", dial: "+58", placeholder: "412 123 4567" },
    { code: "UY", name: "Uruguay", flag: "🇺🇾", dial: "+598", placeholder: "99 123 456" },
    { code: "CR", name: "Costa Rica", flag: "🇨🇷", dial: "+506", placeholder: "8312 3456" },
    { code: "GT", name: "Guatemala", flag: "🇬🇹", dial: "+502", placeholder: "5123 4567" },
    { code: "BO", name: "Bolivia", flag: "🇧🇴", dial: "+591", placeholder: "712 34567" },
    { code: "PY", name: "Paraguay", flag: "🇵🇾", dial: "+595", placeholder: "981 123456" },
    { code: "PT", name: "Portugal", flag: "🇵🇹", dial: "+351", placeholder: "912 345 678" },
    { code: "BR", name: "Brasil", flag: "🇧🇷", dial: "+55", placeholder: "11 91234 5678" },
  ];

  const WALLPAPERS = [
    { id: "default", label: "Clásico" },
    { id: "dots", label: "Trama" },
    { id: "aurora", label: "Aurora" },
    { id: "ocean", label: "Océano" },
    { id: "sunset", label: "Atardecer" },
    { id: "botanic", label: "Bosque" },
    { id: "midnight", label: "Noche" },
  ];

  const now = Date.now();
  const min = 60 * 1000;
  const hour = 60 * min;

  function createInitialState() {
    return {
      user: {
        name: "Tú",
        color: "#2563eb",
        bio: "Disponible",
        avatarImage: null,
        phone: "",
        phoneVerified: false,
        authDismissed: false,
      },
      settings: {
        theme: "light",
        sound: true,
        autoReply: true,
        chatWallpaper: "default",
        chatWallpaperImage: null,
      },
      activeChatId: "chat_sofia",
      chats: [
        {
          id: "chat_ia",
          name: "Asistente Pulso",
          type: "bot",
          subtitle: "Asistente inteligente · siempre activo",
          color: "#7c3aed",
          online: true,
          unread: 0,
          members: ["Asistente Pulso"],
          messages: [
            {
              id: "m_ia_1",
              sender: "Asistente Pulso",
              isMe: false,
              text: "¡Hola! Soy tu asistente integrado en PulsoChat. Puedo ayudarte a redactar mensajes, resumir ideas, darte recomendaciones o simplemente conversar. ¿En qué te ayudo hoy?",
              timestamp: now - 3 * hour,
              status: "read",
              reactions: { "✨": ["other"] },
            },
          ],
        },
        {
          id: "chat_sofia",
          name: "Sofía Mendoza",
          type: "dm",
          subtitle: "En línea",
          color: "#0891b2",
          online: true,
          unread: 0,
          members: ["Sofía Mendoza"],
          messages: [
            {
              id: "m_sof_1",
              sender: "Sofía Mendoza",
              isMe: false,
              text: "¡Hola! ¿Ya pudiste revisar el diseño nuevo de la app?",
              timestamp: now - 52 * min,
              status: "read",
              reactions: {},
            },
            {
              id: "m_sof_2",
              sender: "Tú",
              isMe: true,
              text: "Sí, justo estoy ajustando los últimos detalles de la vista de mensajes.",
              timestamp: now - 47 * min,
              status: "read",
              reactions: { "🔥": ["other"] },
            },
            {
              id: "m_sof_3",
              sender: "Sofía Mendoza",
              isMe: false,
              text: "Genial 🙌 Cuando quieras me pasas captura por aquí o lo probamos en vivo.",
              timestamp: now - 14 * min,
              status: "read",
              reactions: {},
            },
          ],
        },
        {
          id: "chat_equipo",
          name: "Equipo Producto",
          type: "group",
          subtitle: "4 participantes · Sofía, Mateo, Lucas y tú",
          color: "#059669",
          online: true,
          unread: 2,
          members: ["Sofía Mendoza", "Mateo Rojas", "Lucas Vega"],
          messages: [
            {
              id: "m_eq_1",
              sender: "Mateo Rojas",
              isMe: false,
              text: "Buenos días equipo ☕ Hoy cerramos las pruebas de notificaciones y modo oscuro.",
              timestamp: now - 2 * hour,
              status: "read",
              reactions: { "👍": ["other", "me"] },
            },
            {
              id: "m_eq_2",
              sender: "Lucas Vega",
              isMe: false,
              text: "Por mi lado ya subí el soporte para arrastrar y soltar imágenes en el chat.",
              timestamp: now - 35 * min,
              status: "read",
              reactions: { "🚀": ["other"] },
            },
            {
              id: "m_eq_3",
              sender: "Sofía Mendoza",
              isMe: false,
              text: "¡Excelente! ¿Hacemos una revisión rápida a las 5?",
              timestamp: now - 8 * min,
              status: "read",
              reactions: {},
            },
          ],
        },
        {
          id: "chat_carlos",
          name: "Carlos Rivera",
          type: "dm",
          subtitle: "Últ. vez hoy a las 14:20",
          color: "#ea580c",
          online: false,
          unread: 0,
          members: ["Carlos Rivera"],
          messages: [
            {
              id: "m_car_1",
              sender: "Tú",
              isMe: true,
              text: "Carlos, te dejé el enlace del documento en la carpeta compartida.",
              timestamp: now - 26 * hour,
              status: "read",
              reactions: {},
            },
            {
              id: "m_car_2",
              sender: "Carlos Rivera",
              isMe: false,
              text: "¡Recibido! Gracias por avisar, lo leo más tarde.",
              timestamp: now - 25 * hour,
              status: "read",
              reactions: { "👍": ["me"] },
            },
          ],
        },
      ],
    };
  }

  let state = loadState();
  let currentFilter = "all";
  let chatSearchQuery = "";
  let inChatQuery = "";
  let inChatSearchMatches = [];
  let inChatSearchIdx = -1;
  let replyingToId = null;
  let pendingAttachment = null; // { dataUrl, name, sizeLabel }
  let reactionTargetMsgId = null;
  let sharedAudioCtx = null;
  let toastTimer = null;
  let pendingConfirmAction = null;
  let pendingAuthPhone = "";
  let pendingOtpCode = "";
  let resendInterval = null;
  let resendSecondsLeft = 0;
  let activeView = "chat";
  const typingChats = new Set();

  // Canal multi-pestaña
  const syncChannel = typeof BroadcastChannel !== "undefined"
    ? new BroadcastChannel(CHANNEL_NAME)
    : null;

  // Referencias DOM
  const els = {
    appShell: document.getElementById("appShell"),
    homeView: document.getElementById("homeView"),
    chatWorkspace: document.getElementById("chatWorkspace"),
    settingsView: document.getElementById("settingsView"),
    navItems: Array.from(document.querySelectorAll("[data-nav-view]")),
    navUnreadBadge: document.getElementById("navUnreadBadge"),

    homeAvatar: document.getElementById("homeAvatar"),
    homeGreeting: document.getElementById("homeGreeting"),
    homeBioText: document.getElementById("homeBioText"),
    homeGoSettingsBtn: document.getElementById("homeGoSettingsBtn"),
    homeNewChatBtn: document.getElementById("homeNewChatBtn"),
    statChatsCount: document.getElementById("statChatsCount"),
    statUnreadCount: document.getElementById("statUnreadCount"),
    statMediaCount: document.getElementById("statMediaCount"),
    qaLastChatBtn: document.getElementById("qaLastChatBtn"),
    qaLastChatName: document.getElementById("qaLastChatName"),
    qaWallpaperBtn: document.getElementById("qaWallpaperBtn"),
    qaPhoneBtn: document.getElementById("qaPhoneBtn"),
    qaPhoneStatus: document.getElementById("qaPhoneStatus"),
    homeViewAllChatsBtn: document.getElementById("homeViewAllChatsBtn"),
    homeRecentChats: document.getElementById("homeRecentChats"),

    settingsProfileForm: document.getElementById("settingsProfileForm"),
    settingsAvatarPreview: document.getElementById("settingsAvatarPreview"),
    settingsAvatarInput: document.getElementById("settingsAvatarInput"),
    uploadAvatarBtn: document.getElementById("uploadAvatarBtn"),
    removeAvatarBtn: document.getElementById("removeAvatarBtn"),
    settingsColorSwatches: document.getElementById("settingsColorSwatches"),
    settingsNameInput: document.getElementById("settingsNameInput"),
    settingsBioInput: document.getElementById("settingsBioInput"),
    settingsPhoneValue: document.getElementById("settingsPhoneValue"),
    settingsPhoneBadge: document.getElementById("settingsPhoneBadge"),
    settingsOpenPhoneBtn: document.getElementById("settingsOpenPhoneBtn"),
    wallpaperPreviewBox: document.getElementById("wallpaperPreviewBox"),
    wallpaperPresetsGrid: document.getElementById("wallpaperPresetsGrid"),
    wallpaperFileInput: document.getElementById("wallpaperFileInput"),
    uploadWallpaperBtn: document.getElementById("uploadWallpaperBtn"),
    clearWallpaperImageBtn: document.getElementById("clearWallpaperImageBtn"),
    settingsThemeToggle: document.getElementById("settingsThemeToggle"),
    settingsSoundToggle: document.getElementById("settingsSoundToggle"),
    settingsAutoReplyToggle: document.getElementById("settingsAutoReplyToggle"),
    settingsResetDemoBtn: document.getElementById("settingsResetDemoBtn"),

    myAvatar: document.getElementById("myAvatar"),
    myDisplayName: document.getElementById("myDisplayName"),
    myStatusText: document.getElementById("myStatusText"),
    openProfileBtn: document.getElementById("openProfileBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    newChatBtn: document.getElementById("newChatBtn"),
    chatSearchInput: document.getElementById("chatSearchInput"),
    filterPills: document.querySelectorAll(".filter-pills .pill"),
    chatList: document.getElementById("chatList"),

    mobileBackBtn: document.getElementById("mobileBackBtn"),
    activeChatAvatar: document.getElementById("activeChatAvatar"),
    activeChatTitle: document.getElementById("activeChatTitle"),
    activeChatSubtitle: document.getElementById("activeChatSubtitle"),
    toggleSearchInChatBtn: document.getElementById("toggleSearchInChatBtn"),
    toggleAutoReplyBtn: document.getElementById("toggleAutoReplyBtn"),
    toggleInfoDrawerBtn: document.getElementById("toggleInfoDrawerBtn"),

    inChatSearchBar: document.getElementById("inChatSearchBar"),
    inChatSearchInput: document.getElementById("inChatSearchInput"),
    inChatSearchCount: document.getElementById("inChatSearchCount"),
    searchPrevBtn: document.getElementById("searchPrevBtn"),
    searchNextBtn: document.getElementById("searchNextBtn"),
    closeInChatSearchBtn: document.getElementById("closeInChatSearchBtn"),

    messagesViewport: document.getElementById("messagesViewport"),
    dropOverlay: document.getElementById("dropOverlay"),
    messagesContainer: document.getElementById("messagesContainer"),
    scrollToBottomBtn: document.getElementById("scrollToBottomBtn"),

    replyBanner: document.getElementById("replyBanner"),
    replyBannerSender: document.getElementById("replyBannerSender"),
    replyBannerText: document.getElementById("replyBannerText"),
    cancelReplyBtn: document.getElementById("cancelReplyBtn"),

    attachmentPreview: document.getElementById("attachmentPreview"),
    attachmentThumb: document.getElementById("attachmentThumb"),
    attachmentName: document.getElementById("attachmentName"),
    attachmentSize: document.getElementById("attachmentSize"),
    removeAttachmentBtn: document.getElementById("removeAttachmentBtn"),

    emojiPopover: document.getElementById("emojiPopover"),
    emojiGrid: document.getElementById("emojiGrid"),
    emojiToggleBtn: document.getElementById("emojiToggleBtn"),
    imageInput: document.getElementById("imageInput"),
    attachBtn: document.getElementById("attachBtn"),
    messageInput: document.getElementById("messageInput"),
    sendBtn: document.getElementById("sendBtn"),

    infoDrawer: document.getElementById("infoDrawer"),
    closeInfoDrawerBtn: document.getElementById("closeInfoDrawerBtn"),
    infoDrawerBody: document.getElementById("infoDrawerBody"),

    newChatModal: document.getElementById("newChatModal"),
    newChatForm: document.getElementById("newChatForm"),
    newChatName: document.getElementById("newChatName"),
    newChatType: document.getElementById("newChatType"),
    newChatSubtitle: document.getElementById("newChatSubtitle"),

    profileModal: document.getElementById("profileModal"),
    profileForm: document.getElementById("profileForm"),
    profileNameInput: document.getElementById("profileNameInput"),
    profilePhoneValue: document.getElementById("profilePhoneValue"),
    profilePhoneBadge: document.getElementById("profilePhoneBadge"),
    openPhoneRegBtn: document.getElementById("openPhoneRegBtn"),
    soundEnabledInput: document.getElementById("soundEnabledInput"),
    autoReplyGlobalInput: document.getElementById("autoReplyGlobalInput"),
    resetDemoBtn: document.getElementById("resetDemoBtn"),

    phoneAuthOverlay: document.getElementById("phoneAuthOverlay"),
    authStepPill1: document.getElementById("authStepPill1"),
    authStepPill2: document.getElementById("authStepPill2"),
    authStepPhoneForm: document.getElementById("authStepPhoneForm"),
    authCountrySelect: document.getElementById("authCountrySelect"),
    phoneInputGroup: document.getElementById("phoneInputGroup"),
    authDialCode: document.getElementById("authDialCode"),
    authPhoneInput: document.getElementById("authPhoneInput"),
    authPhoneError: document.getElementById("authPhoneError"),
    skipPhoneAuthBtn: document.getElementById("skipPhoneAuthBtn"),
    authStepVerifyForm: document.getElementById("authStepVerifyForm"),
    authTargetPhone: document.getElementById("authTargetPhone"),
    authEditPhoneBtn: document.getElementById("authEditPhoneBtn"),
    authDemoCodeValue: document.getElementById("authDemoCodeValue"),
    authAutofillCodeBtn: document.getElementById("authAutofillCodeBtn"),
    otpInputsGroup: document.getElementById("otpInputsGroup"),
    otpDigits: Array.from(document.querySelectorAll(".otp-digit")),
    authCodeError: document.getElementById("authCodeError"),
    authResendTimer: document.getElementById("authResendTimer"),
    authResendBtn: document.getElementById("authResendBtn"),
    authDisplayNameInput: document.getElementById("authDisplayNameInput"),
    authBackBtn: document.getElementById("authBackBtn"),

    lightboxModal: document.getElementById("lightboxModal"),
    lightboxImg: document.getElementById("lightboxImg"),
    closeLightboxBtn: document.getElementById("closeLightboxBtn"),

    confirmModal: document.getElementById("confirmModal"),
    confirmModalTitle: document.getElementById("confirmModalTitle"),
    confirmModalMessage: document.getElementById("confirmModalMessage"),
    confirmCancelBtn: document.getElementById("confirmCancelBtn"),
    confirmAcceptBtn: document.getElementById("confirmAcceptBtn"),
    toast: document.getElementById("toast"),

    reactionPicker: document.getElementById("reactionPicker"),
  };

  // Persistencia
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.chats)) return createInitialState();
      parsed.user = {
        name: "Tú",
        color: "#2563eb",
        bio: "Disponible",
        avatarImage: null,
        phone: "",
        phoneVerified: false,
        authDismissed: false,
        ...(parsed.user || {}),
      };
      parsed.settings = {
        theme: "light",
        sound: true,
        autoReply: true,
        chatWallpaper: "default",
        chatWallpaperImage: null,
        ...(parsed.settings || {}),
      };
      return parsed;
    } catch {
      return createInitialState();
    }
  }

  function saveState(broadcast = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Si localStorage se llena por imágenes grandes, recortamos adjuntos más antiguos
      pruneOldImages();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignorar si aún excede
      }
    }
    if (broadcast && syncChannel) {
      syncChannel.postMessage({ type: "STATE_UPDATED", tabId: TAB_ID });
    }
  }

  function pruneOldImages() {
    for (const chat of state.chats) {
      for (let i = 0; i < Math.max(0, chat.messages.length - 5); i++) {
        if (chat.messages[i].image) {
          chat.messages[i].image = null;
          if (!chat.messages[i].text) {
            chat.messages[i].text = "[Imagen archivada]";
          }
        }
      }
    }
  }

  // Utilidades
  function getInitials(name) {
    const clean = (name || "?").trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlightRawText(rawText, query) {
    if (!query) return escapeHtml(rawText);
    const regex = new RegExp(`(${escapeRegExp(query)})`, "gi");
    return String(rawText)
      .split(regex)
      .map((part, idx) =>
        idx % 2 === 1
          ? `<mark class="search-mark">${escapeHtml(part)}</mark>`
          : escapeHtml(part)
      )
      .join("");
  }

  function formatMessageText(text, highlightQuery = "") {
    const urlRegex = /(https?:\/\/[^\s<]+)/g;
    const parts = String(text).split(urlRegex);
    return parts
      .map((part, idx) => {
        if (idx % 2 === 1) {
          const escapedUrl = escapeHtml(part);
          return `<a href="${escapedUrl}" target="_blank" rel="noopener noreferrer">${highlightRawText(part, highlightQuery)}</a>`;
        }
        return highlightRawText(part, highlightQuery);
      })
      .join("");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2400);
  }

  function openConfirmModal({ title, message, confirmLabel = "Confirmar", onConfirm }) {
    els.confirmModalTitle.textContent = title;
    els.confirmModalMessage.textContent = message;
    els.confirmAcceptBtn.textContent = confirmLabel;
    pendingConfirmAction = onConfirm;
    els.confirmModal.classList.remove("hidden");
    els.confirmAcceptBtn.focus();
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString("es-ES", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function formatChatListTime(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    const today = new Date();
    if (isSameDay(d, today)) return formatTime(ts);
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (isSameDay(d, yesterday)) return "Ayer";
    return d.toLocaleDateString("es-ES", { day: "2-digit", month: "2-digit" });
  }

  function formatDateDivider(ts) {
    const d = new Date(ts);
    const today = new Date();
    if (isSameDay(d, today)) return "Hoy";
    const yesterday = new Date(today);
    yesterday.setDate(today.getDate() - 1);
    if (isSameDay(d, yesterday)) return "Ayer";
    return d.toLocaleDateString("es-ES", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  }

  function isSameDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function getActiveChat() {
    return state.chats.find((c) => c.id === state.activeChatId) || state.chats[0] || null;
  }

  function playPopSound() {
    if (!state.settings.sound) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!sharedAudioCtx || sharedAudioCtx.state === "closed") {
        sharedAudioCtx = new AudioCtx();
      }
      if (sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume().catch(() => {});
      }
      const ctx = sharedAudioCtx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(760, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.13);
    } catch {
      // Silencioso si el navegador bloquea AudioContext
    }
  }

  // Tema, fondo y perfil
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.settings.theme);
  }

  function applyChatWallpaper() {
    const wp = state.settings.chatWallpaper || "default";
    const img = state.settings.chatWallpaperImage;
    const effectiveWp = wp === "custom" && img ? "custom" : wp === "custom" ? "default" : wp;

    if (effectiveWp === "custom" && img) {
      document.documentElement.style.setProperty("--chat-wallpaper-img", `url("${img}")`);
    } else {
      document.documentElement.style.removeProperty("--chat-wallpaper-img");
    }

    els.messagesViewport.setAttribute("data-wallpaper", effectiveWp);
    if (els.wallpaperPreviewBox) {
      els.wallpaperPreviewBox.setAttribute("data-wallpaper", effectiveWp);
    }
    if (els.clearWallpaperImageBtn) {
      els.clearWallpaperImageBtn.classList.toggle("hidden", !img);
    }
  }

  function renderUserAvatarEl(el, user = state.user) {
    if (!el) return;
    if (user.avatarImage) {
      el.style.background = "transparent";
      el.innerHTML = `<img src="${escapeHtml(user.avatarImage)}" alt="${escapeHtml(user.name)}" />`;
    } else {
      el.textContent = getInitials(user.name);
      el.style.background = user.color || "#2563eb";
    }
  }

  function renderProfileHeader() {
    els.myDisplayName.textContent = state.user.name;
    renderUserAvatarEl(els.myAvatar);
    if (els.myStatusText) {
      els.myStatusText.textContent =
        state.user.phoneVerified && state.user.phone
          ? state.user.phone
          : state.user.bio || "En línea";
    }
    els.toggleAutoReplyBtn.classList.toggle("active", Boolean(state.settings.autoReply));
    els.toggleAutoReplyBtn.title = state.settings.autoReply
      ? "Respuestas automáticas activadas"
      : "Respuestas automáticas desactivadas";
  }

  function updateNavUnreadBadge() {
    if (!els.navUnreadBadge) return;
    const total = state.chats.reduce((sum, c) => sum + (c.unread || 0), 0);
    els.navUnreadBadge.textContent = total > 99 ? "99+" : String(total);
    els.navUnreadBadge.classList.toggle("hidden", total <= 0);
  }

  function switchView(viewName) {
    const allowed = ["home", "chat", "settings"];
    if (!allowed.includes(viewName)) return;

    if (viewName === "chat" && activeView === "chat" && window.innerWidth <= 820) {
      els.appShell.classList.remove("mobile-chat-open");
    }

    activeView = viewName;
    els.homeView.classList.toggle("hidden", viewName !== "home");
    els.chatWorkspace.classList.toggle("hidden", viewName !== "chat");
    els.settingsView.classList.toggle("hidden", viewName !== "settings");

    els.navItems.forEach((btn) => {
      const isActive = btn.dataset.navView === viewName;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-current", isActive ? "page" : "false");
    });

    if (viewName === "home") {
      renderHomeView();
    } else if (viewName === "settings") {
      renderSettingsView();
    }
  }

  function renderHomeView() {
    renderUserAvatarEl(els.homeAvatar);
    els.homeGreeting.textContent = `Hola, ${state.user.name}`;
    const phonePart = state.user.phoneVerified && state.user.phone ? ` · ${state.user.phone}` : "";
    els.homeBioText.textContent = `${state.user.bio || "Disponible"}${phonePart}`;

    const totalUnread = state.chats.reduce((sum, c) => sum + (c.unread || 0), 0);
    const totalMedia = state.chats.reduce(
      (sum, c) => sum + c.messages.filter((m) => Boolean(m.image)).length,
      0
    );

    els.statChatsCount.textContent = String(state.chats.length);
    els.statUnreadCount.textContent = String(totalUnread);
    els.statMediaCount.textContent = String(totalMedia);

    const activeChat = getActiveChat();
    els.qaLastChatName.textContent = activeChat
      ? `Seguir en ${activeChat.name}`
      : "Abre tu bandeja de chats";
    els.qaPhoneStatus.textContent =
      state.user.phoneVerified && state.user.phone
        ? `Verificado: ${state.user.phone}`
        : "Sin número vinculado";

    const sorted = [...state.chats]
      .sort((a, b) => {
        const la = a.messages[a.messages.length - 1]?.timestamp || 0;
        const lb = b.messages[b.messages.length - 1]?.timestamp || 0;
        return lb - la;
      })
      .slice(0, 4);

    if (sorted.length === 0) {
      els.homeRecentChats.innerHTML = `<div class="empty-list-msg">No hay conversaciones todavía. Crea una con "+ Nuevo chat".</div>`;
      return;
    }

    els.homeRecentChats.innerHTML = sorted
      .map((chat) => {
        const last = chat.messages[chat.messages.length - 1];
        const preview = last
          ? (last.isMe ? "Tú: " : "") + (last.text || "📷 Imagen")
          : "Sin mensajes aún";
        const timeStr = last ? formatChatListTime(last.timestamp) : "";
        return `
          <button type="button" class="recent-chat-card" data-home-chat-id="${escapeHtml(chat.id)}">
            <span class="avatar avatar-md" style="background:${escapeHtml(chat.color)}">${escapeHtml(getInitials(chat.name))}</span>
            <span class="recent-chat-info">
              <span class="recent-chat-top">
                <strong>${escapeHtml(chat.name)}</strong>
                <small>${escapeHtml(timeStr)}</small>
              </span>
              <span class="recent-chat-preview">${escapeHtml(preview)}</span>
            </span>
            ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ""}
          </button>
        `;
      })
      .join("");
    updateNavUnreadBadge();
  }

  function renderSettingsView() {
    renderUserAvatarEl(els.settingsAvatarPreview);
    els.removeAvatarBtn.classList.toggle("hidden", !state.user.avatarImage);
    els.settingsNameInput.value = state.user.name;
    els.settingsBioInput.value = state.user.bio || "";

    els.settingsColorSwatches.innerHTML = AVATAR_COLORS.map((color) => {
      const active = (state.user.color || AVATAR_COLORS[0]).toLowerCase() === color.toLowerCase();
      return `<button type="button" class="color-swatch-btn ${active ? "active" : ""}" data-avatar-color="${color}" style="background:${color}" aria-label="Color ${color}" aria-checked="${active}"></button>`;
    }).join("");

    if (state.user.phoneVerified && state.user.phone) {
      els.settingsPhoneValue.textContent = state.user.phone;
      els.settingsPhoneBadge.textContent = "Verificado";
      els.settingsPhoneBadge.classList.add("verified");
      els.settingsOpenPhoneBtn.textContent = "Cambiar";
    } else {
      els.settingsPhoneValue.textContent = "Sin número registrado";
      els.settingsPhoneBadge.textContent = "Invitado";
      els.settingsPhoneBadge.classList.remove("verified");
      els.settingsOpenPhoneBtn.textContent = "Registrar";
    }

    const activeWp = state.settings.chatWallpaper || "default";
    const items = [...WALLPAPERS];
    if (state.settings.chatWallpaperImage) {
      items.push({ id: "custom", label: "Foto propia" });
    }
    els.wallpaperPresetsGrid.innerHTML = items
      .map((wp) => {
        const isActive = activeWp === wp.id;
        return `
          <button type="button" class="wallpaper-preset-btn ${isActive ? "active" : ""}" data-wallpaper-id="${wp.id}" aria-checked="${isActive}">
            <div class="wp-swatch" data-wallpaper="${wp.id}"></div>
            <span>${escapeHtml(wp.label)}</span>
          </button>
        `;
      })
      .join("");

    els.settingsThemeToggle.checked = state.settings.theme === "dark";
    els.settingsSoundToggle.checked = Boolean(state.settings.sound);
    els.settingsAutoReplyToggle.checked = Boolean(state.settings.autoReply);
    applyChatWallpaper();
  }

  // Registro de número de teléfono (IU 2 pasos)
  function populateCountries() {
    els.authCountrySelect.innerHTML = COUNTRIES.map(
      (c) =>
        `<option value="${c.code}">${c.flag} ${escapeHtml(c.name)} (${c.dial})</option>`
    ).join("");
    updateSelectedCountryUI();
  }

  function getSelectedCountry() {
    return COUNTRIES.find((c) => c.code === els.authCountrySelect.value) || COUNTRIES[0];
  }

  function updateSelectedCountryUI() {
    const country = getSelectedCountry();
    els.authDialCode.textContent = country.dial;
    els.authPhoneInput.placeholder = country.placeholder;
  }

  function formatPhoneDigits(digits) {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    if (digits.length <= 9) {
      return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`;
    }
    return `${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 10)} ${digits.slice(10)}`.trim();
  }

  function generateOtpCode() {
    return String(100000 + Math.floor(Math.random() * 900000));
  }

  function clearPhoneError() {
    els.authPhoneError.textContent = "";
    els.authPhoneError.classList.add("hidden");
    els.phoneInputGroup.classList.remove("invalid");
  }

  function showPhoneError(msg) {
    els.authPhoneError.textContent = msg;
    els.authPhoneError.classList.remove("hidden");
    els.phoneInputGroup.classList.add("invalid");
  }

  function clearCodeError() {
    els.authCodeError.textContent = "";
    els.authCodeError.classList.add("hidden");
    els.otpInputsGroup.classList.remove("shake");
  }

  function showCodeError(msg) {
    els.authCodeError.textContent = msg;
    els.authCodeError.classList.remove("hidden");
    els.otpInputsGroup.classList.remove("shake");
    void els.otpInputsGroup.offsetWidth;
    els.otpInputsGroup.classList.add("shake");
  }

  function clearOtpInputs() {
    els.otpDigits.forEach((input) => {
      input.value = "";
    });
  }

  function getOtpValue() {
    return els.otpDigits.map((input) => input.value.trim()).join("");
  }

  function fillOtpInputs(code) {
    const clean = String(code).replace(/\D/g, "").slice(0, 6);
    els.otpDigits.forEach((input, idx) => {
      input.value = clean[idx] || "";
    });
    clearCodeError();
  }

  function stopResendCountdown() {
    if (resendInterval) {
      clearInterval(resendInterval);
      resendInterval = null;
    }
  }

  function startResendCountdown() {
    stopResendCountdown();
    resendSecondsLeft = 30;
    els.authResendBtn.classList.add("hidden");
    els.authResendTimer.classList.remove("hidden");
    els.authResendTimer.textContent = `Reenviar código en ${resendSecondsLeft}s`;

    resendInterval = setInterval(() => {
      resendSecondsLeft -= 1;
      if (resendSecondsLeft <= 0) {
        stopResendCountdown();
        els.authResendTimer.classList.add("hidden");
        els.authResendBtn.classList.remove("hidden");
      } else {
        els.authResendTimer.textContent = `Reenviar código en ${resendSecondsLeft}s`;
      }
    }, 1000);
  }

  function showAuthStep(step) {
    if (step === 1) {
      els.authStepPill1.classList.add("active");
      els.authStepPill1.classList.remove("done");
      els.authStepPill2.classList.remove("active", "done");
      els.authStepPhoneForm.classList.remove("hidden");
      els.authStepVerifyForm.classList.add("hidden");
      clearPhoneError();
      els.authPhoneInput.focus();
    } else {
      els.authStepPill1.classList.remove("active");
      els.authStepPill1.classList.add("done");
      els.authStepPill2.classList.add("active");
      els.authStepPhoneForm.classList.add("hidden");
      els.authStepVerifyForm.classList.remove("hidden");
      clearCodeError();
      els.otpDigits[0]?.focus();
    }
  }

  function openPhoneAuth() {
    clearPhoneError();
    clearCodeError();
    clearOtpInputs();
    if (state.user.phone && state.user.phone.includes(" ")) {
      const spaceIdx = state.user.phone.indexOf(" ");
      const dial = state.user.phone.slice(0, spaceIdx);
      const rest = state.user.phone.slice(spaceIdx + 1).replace(/\D/g, "");
      const country = COUNTRIES.find((c) => c.dial === dial);
      if (country) {
        els.authCountrySelect.value = country.code;
        updateSelectedCountryUI();
      }
      els.authPhoneInput.value = formatPhoneDigits(rest);
    } else {
      els.authPhoneInput.value = "";
    }
    els.authDisplayNameInput.value = state.user.name && state.user.name !== "Tú" ? state.user.name : "";
    els.skipPhoneAuthBtn.textContent =
      state.user.phoneVerified || state.user.authDismissed
        ? "Cancelar"
        : "Omitir por ahora y entrar al chat";
    els.phoneAuthOverlay.classList.remove("hidden");
    showAuthStep(1);
  }

  function closePhoneAuth() {
    stopResendCountdown();
    els.phoneAuthOverlay.classList.add("hidden");
  }

  function updateProfilePhoneUI() {
    if (state.user.phoneVerified && state.user.phone) {
      els.profilePhoneValue.textContent = state.user.phone;
      els.profilePhoneBadge.textContent = "Verificado";
      els.profilePhoneBadge.classList.add("verified");
      els.openPhoneRegBtn.textContent = "Cambiar";
    } else {
      els.profilePhoneValue.textContent = "Sin número registrado";
      els.profilePhoneBadge.textContent = "Invitado";
      els.profilePhoneBadge.classList.remove("verified");
      els.openPhoneRegBtn.textContent = "Registrar";
    }
  }

  // Renderizado de barra lateral
  function renderChatList() {
    const q = chatSearchQuery.trim().toLowerCase();

    const sorted = [...state.chats].sort((a, b) => {
      const la = a.messages[a.messages.length - 1]?.timestamp || 0;
      const lb = b.messages[b.messages.length - 1]?.timestamp || 0;
      return lb - la;
    });

    const filtered = sorted.filter((chat) => {
      if (currentFilter === "unread" && chat.unread <= 0) return false;
      if (currentFilter === "groups" && chat.type !== "group") return false;
      if (!q) return true;
      const matchName = chat.name.toLowerCase().includes(q);
      const matchMsg = chat.messages.some((m) =>
        (m.text || "").toLowerCase().includes(q)
      );
      return matchName || matchMsg;
    });

    if (filtered.length === 0) {
      els.chatList.innerHTML = `<div class="empty-list-msg">No hay conversaciones que coincidan.</div>`;
      updateNavUnreadBadge();
      return;
    }

    els.chatList.innerHTML = filtered
      .map((chat) => {
        const last = chat.messages[chat.messages.length - 1];
        const isTyping = typingChats.has(chat.id);
        let preview = "Sin mensajes aún";
        if (isTyping) {
          preview = "Escribiendo...";
        } else if (last) {
          const prefix =
            last.isMe
              ? "Tú: "
              : chat.type === "group"
                ? `${last.sender.split(" ")[0]}: `
                : "";
          const body = last.text
            ? last.text
            : last.image
              ? "📷 Imagen"
              : "";
          preview = prefix + body;
        }

        const timeStr = last ? formatChatListTime(last.timestamp) : "";
        const isActive = chat.id === state.activeChatId;

        return `
          <button
            class="chat-item ${isActive ? "active" : ""}"
            data-chat-id="${escapeHtml(chat.id)}"
            type="button"
            role="option"
            aria-selected="${isActive}"
          >
            <span class="avatar-wrap">
              <span class="avatar avatar-md" style="background:${escapeHtml(chat.color)}">
                ${escapeHtml(getInitials(chat.name))}
              </span>
              ${chat.online ? '<span class="avatar-status" title="En línea"></span>' : ""}
            </span>
            <span class="chat-item-body">
              <span class="chat-item-top">
                <span class="chat-item-name">${escapeHtml(chat.name)}</span>
                <span class="chat-item-time">${escapeHtml(timeStr)}</span>
              </span>
              <span class="chat-item-bottom">
                <span class="chat-item-preview ${isTyping ? "typing" : ""}">${escapeHtml(preview)}</span>
                ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ""}
              </span>
            </span>
          </button>
        `;
      })
      .join("");
    updateNavUnreadBadge();
  }

  function setComposerDisabled(disabled) {
    els.messageInput.disabled = disabled;
    els.attachBtn.disabled = disabled;
    els.emojiToggleBtn.disabled = disabled;
    if (disabled) {
      els.sendBtn.disabled = true;
    } else {
      updateSendButtonState();
    }
  }

  function updateScrollBottomButton() {
    if (!els.scrollToBottomBtn) return;
    const vp = els.messagesViewport;
    const distFromBottom = vp.scrollHeight - vp.scrollTop - vp.clientHeight;
    els.scrollToBottomBtn.classList.toggle("hidden", distFromBottom < 140);
  }

  function jumpToMessage(msgId) {
    if (!msgId) return;
    const targetEl = els.messagesContainer.querySelector(
      `[data-msg-id="${CSS.escape(msgId)}"]`
    );
    if (!targetEl) return;
    targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    targetEl.classList.remove("jump-highlight");
    void targetEl.offsetWidth;
    targetEl.classList.add("jump-highlight");
    setTimeout(() => targetEl.classList.remove("jump-highlight"), 1400);
  }

  function navigateInChatSearch(delta) {
    if (inChatSearchMatches.length === 0) return;
    inChatSearchIdx =
      (inChatSearchIdx + delta + inChatSearchMatches.length) % inChatSearchMatches.length;
    const targetId = inChatSearchMatches[inChatSearchIdx];
    renderActiveChat(false);
    jumpToMessage(targetId);
  }

  // Renderizado del chat activo
  function renderActiveChat(scrollToBottom = true) {
    const chat = getActiveChat();
    if (!chat) {
      els.activeChatAvatar.textContent = "?";
      els.activeChatAvatar.style.background = "#64748b";
      els.activeChatTitle.textContent = "Sin conversaciones";
      els.activeChatSubtitle.textContent = "Crea un chat nuevo con +";
      els.activeChatSubtitle.classList.remove("typing");
      els.messagesContainer.innerHTML = "";
      inChatSearchMatches = [];
      inChatSearchIdx = -1;
      els.inChatSearchCount.textContent = "";
      els.searchPrevBtn.disabled = true;
      els.searchNextBtn.disabled = true;
      setComposerDisabled(true);
      updateScrollBottomButton();
      return;
    }

    setComposerDisabled(false);

    const isTyping = typingChats.has(chat.id);
    els.activeChatAvatar.textContent = getInitials(chat.name);
    els.activeChatAvatar.style.background = chat.color;
    els.activeChatTitle.textContent = chat.name;
    els.activeChatSubtitle.textContent = isTyping ? "escribiendo..." : chat.subtitle;
    els.activeChatSubtitle.classList.toggle("typing", isTyping);

    const rawQuery = inChatQuery.trim();
    const q = rawQuery.toLowerCase();
    inChatSearchMatches = [];
    if (q) {
      for (const m of chat.messages) {
        if ((m.text || "").toLowerCase().includes(q)) {
          inChatSearchMatches.push(m.id);
        }
      }
      if (inChatSearchMatches.length === 0) {
        inChatSearchIdx = -1;
      } else if (inChatSearchIdx < 0 || inChatSearchIdx >= inChatSearchMatches.length) {
        inChatSearchIdx = inChatSearchMatches.length - 1;
      }
    } else {
      inChatSearchIdx = -1;
    }

    const currentSearchId =
      inChatSearchIdx >= 0 ? inChatSearchMatches[inChatSearchIdx] : null;

    let html = "";
    let prevDateKey = null;

    chat.messages.forEach((msg, idx) => {
      const msgDate = new Date(msg.timestamp);
      const dateKey = `${msgDate.getFullYear()}-${msgDate.getMonth()}-${msgDate.getDate()}`;
      if (dateKey !== prevDateKey) {
        html += `<div class="date-divider"><span>${escapeHtml(formatDateDivider(msg.timestamp))}</span></div>`;
        prevDateKey = dateKey;
      }

      const prevMsg = chat.messages[idx - 1];
      const sameSenderAsPrev =
        prevMsg &&
        prevMsg.isMe === msg.isMe &&
        prevMsg.sender === msg.sender &&
        msg.timestamp - prevMsg.timestamp < 5 * min &&
        isSameDay(new Date(prevMsg.timestamp), msgDate);

      const showAvatar = !msg.isMe && !sameSenderAsPrev;
      const showSenderName = !msg.isMe && chat.type === "group" && !sameSenderAsPrev;

      const isHit = q && (msg.text || "").toLowerCase().includes(q);
      const isCurrentSearch = isHit && msg.id === currentSearchId;

      const replyMsg = msg.replyToId
        ? chat.messages.find((m) => m.id === msg.replyToId)
        : null;

      const reactionEntries = Object.entries(msg.reactions || {}).filter(
        ([, users]) => Array.isArray(users) && users.length > 0
      );

      const checksHtml = msg.isMe
        ? `<span class="read-checks ${msg.status === "read" ? "read" : ""}" title="${msg.status === "read" ? "Leído" : "Enviado"}">${msg.status === "read" ? "✓✓" : "✓"}</span>`
        : "";

      html += `
        <div
          class="msg-row ${msg.isMe ? "out" : "in"} ${!sameSenderAsPrev ? "spaced" : ""} ${isHit ? "search-hit" : ""} ${isCurrentSearch ? "search-current" : ""}"
          data-msg-id="${escapeHtml(msg.id)}"
        >
          ${
            !msg.isMe
              ? `<div class="msg-avatar-slot">
                  ${
                    showAvatar
                      ? `<span class="avatar avatar-sm" style="background:${escapeHtml(colorForSender(msg.sender, chat.color))}">${escapeHtml(getInitials(msg.sender))}</span>`
                      : ""
                  }
                </div>`
              : ""
          }
          <div class="msg-bubble-wrap">
            <div class="msg-bubble">
              ${showSenderName ? `<div class="msg-sender-name">${escapeHtml(msg.sender)}</div>` : ""}
              ${
                replyMsg
                  ? `<div class="msg-reply-quote" data-jump-msg="${escapeHtml(replyMsg.id)}">
                      <strong>${escapeHtml(replyMsg.isMe ? state.user.name : replyMsg.sender)}</strong>
                      <span>${escapeHtml(replyMsg.text || "📷 Imagen")}</span>
                    </div>`
                  : ""
              }
              ${
                msg.image
                  ? `<img class="msg-image" src="${escapeHtml(msg.image)}" alt="Imagen enviada" data-lightbox-src="${escapeHtml(msg.image)}" />`
                  : ""
              }
              ${msg.text ? `<div class="msg-text">${formatMessageText(msg.text, rawQuery)}</div>` : ""}
              <div class="msg-meta">
                <span>${escapeHtml(formatTime(msg.timestamp))}</span>
                ${checksHtml}
              </div>
            </div>
            ${
              reactionEntries.length > 0
                ? `<div class="msg-reactions">
                    ${reactionEntries
                      .map(([emoji, users]) => {
                        const mine = users.includes("me");
                        return `<button class="reaction-chip ${mine ? "mine" : ""}" type="button" data-toggle-reaction="${escapeHtml(emoji)}" data-msg-id="${escapeHtml(msg.id)}">${emoji} <span>${users.length}</span></button>`;
                      })
                      .join("")}
                  </div>`
                : ""
            }
          </div>
          <div class="msg-actions">
            <button class="msg-action-btn" type="button" data-action="react" title="Reaccionar" aria-label="Reaccionar">😊</button>
            <button class="msg-action-btn" type="button" data-action="reply" title="Responder" aria-label="Responder">↩</button>
            <button class="msg-action-btn" type="button" data-action="copy" title="Copiar texto" aria-label="Copiar">⧉</button>
            <button class="msg-action-btn" type="button" data-action="delete" title="Eliminar mensaje" aria-label="Eliminar">🗑</button>
          </div>
        </div>
      `;
    });

    if (isTyping) {
      html += `
        <div class="typing-row">
          <span class="avatar avatar-sm" style="background:${escapeHtml(chat.color)}">${escapeHtml(getInitials(chat.name))}</span>
          <div class="typing-bubble" aria-label="Escribiendo">
            <span></span><span></span><span></span>
          </div>
        </div>
      `;
    }

    els.messagesContainer.innerHTML = html;

    if (q) {
      if (inChatSearchMatches.length > 0) {
        els.inChatSearchCount.textContent = `${inChatSearchIdx + 1}/${inChatSearchMatches.length}`;
      } else {
        els.inChatSearchCount.textContent = "0 coincidencias";
      }
      els.searchPrevBtn.disabled = inChatSearchMatches.length === 0;
      els.searchNextBtn.disabled = inChatSearchMatches.length === 0;
    } else {
      els.inChatSearchCount.textContent = "";
      els.searchPrevBtn.disabled = true;
      els.searchNextBtn.disabled = true;
    }

    if (scrollToBottom) {
      els.messagesViewport.scrollTop = els.messagesViewport.scrollHeight;
    }

    updateScrollBottomButton();

    if (!els.infoDrawer.classList.contains("hidden")) {
      renderInfoDrawer();
    }
  }

  function colorForSender(name, fallback) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
    }
    return AVATAR_COLORS[hash % AVATAR_COLORS.length] || fallback;
  }

  function renderInfoDrawer() {
    const chat = getActiveChat();
    if (!chat) return;

    const images = chat.messages.filter((m) => m.image).map((m) => m.image);
    const participants = chat.type === "group"
      ? [state.user.name, ...chat.members]
      : [state.user.name, chat.name];

    els.infoDrawerBody.innerHTML = `
      <div class="drawer-hero">
        <span class="avatar avatar-lg" style="background:${escapeHtml(chat.color)}">${escapeHtml(getInitials(chat.name))}</span>
        <h3>${escapeHtml(chat.name)}</h3>
        <p>${escapeHtml(chat.subtitle)}</p>
      </div>

      <div class="drawer-section">
        <h4>Participantes (${participants.length})</h4>
        <div class="member-list">
          ${participants
            .map(
              (p) => `
              <div class="member-row">
                <span class="avatar avatar-sm" style="background:${escapeHtml(colorForSender(p, chat.color))}">${escapeHtml(getInitials(p))}</span>
                <span>${escapeHtml(p)}</span>
              </div>
            `
            )
            .join("")}
        </div>
      </div>

      <div class="drawer-section">
        <h4>Imágenes compartidas (${images.length})</h4>
        ${
          images.length > 0
            ? `<div class="media-grid">${images
                .slice(-9)
                .reverse()
                .map((src) => `<img src="${escapeHtml(src)}" alt="Media compartida" data-lightbox-src="${escapeHtml(src)}" />`)
                .join("")}</div>`
            : `<p style="margin:0;font-size:0.84rem;color:var(--text-muted)">Todavía no hay imágenes en este chat.</p>`
        }
      </div>

      <div class="drawer-section drawer-actions">
        <button class="btn secondary full-width" id="clearChatMsgsBtn" type="button">Vaciar mensajes de este chat</button>
        <button class="btn danger-text full-width" id="deleteChatBtn" type="button">Eliminar conversación</button>
      </div>
    `;

    const clearBtn = document.getElementById("clearChatMsgsBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        openConfirmModal({
          title: "Vaciar chat",
          message: `¿Seguro que quieres vaciar todos los mensajes de "${chat.name}"?`,
          confirmLabel: "Vaciar",
          onConfirm: () => {
            chat.messages = [];
            saveState();
            renderChatList();
            renderActiveChat();
            showToast("Mensajes eliminados");
          },
        });
      });
    }

    const deleteChatBtn = document.getElementById("deleteChatBtn");
    if (deleteChatBtn) {
      deleteChatBtn.addEventListener("click", () => {
        openConfirmModal({
          title: "Eliminar conversación",
          message: `¿Eliminar la conversación "${chat.name}" de tu lista?`,
          confirmLabel: "Eliminar",
          onConfirm: () => {
            typingChats.delete(chat.id);
            state.chats = state.chats.filter((c) => c.id !== chat.id);
            state.activeChatId = state.chats[0]?.id || null;
            if (state.chats.length === 0) {
              els.infoDrawer.classList.add("hidden");
            }
            saveState();
            renderChatList();
            renderActiveChat(true);
            showToast("Conversación eliminada");
          },
        });
      });
    }
  }

  // Envío de mensajes y respuestas inteligentes
  function updateSendButtonState() {
    const hasChat = Boolean(getActiveChat());
    const hasText = els.messageInput.value.trim().length > 0;
    els.sendBtn.disabled = !hasChat || (!hasText && !pendingAttachment);
  }

  function selectChat(chatId) {
    state.activeChatId = chatId;
    const chat = getActiveChat();
    if (chat) {
      chat.unread = 0;
    }
    replyingToId = null;
    inChatSearchIdx = -1;
    renderReplyBanner();
    els.appShell.classList.add("mobile-chat-open");
    saveState();
    renderChatList();
    renderActiveChat(true);
    if (window.innerWidth > 820) {
      els.messageInput.focus();
    }
  }

  function sendMessage() {
    const chat = getActiveChat();
    if (!chat) return;

    const text = els.messageInput.value.trim();
    if (!text && !pendingAttachment) return;

    const newMsg = {
      id: "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      sender: state.user.name,
      isMe: true,
      text,
      image: pendingAttachment ? pendingAttachment.dataUrl : null,
      replyToId: replyingToId,
      timestamp: Date.now(),
      status: "sent",
      reactions: {},
    };

    chat.messages.push(newMsg);

    els.messageInput.value = "";
    els.messageInput.style.height = "auto";
    replyingToId = null;
    pendingAttachment = null;
    renderReplyBanner();
    renderAttachmentPreview();
    updateSendButtonState();

    saveState();
    renderChatList();
    renderActiveChat(true);

    // Simular entrega/lectura y respuesta si autoReply está activo
    if (state.settings.autoReply) {
      scheduleSimulatedReply(chat.id, newMsg);
    } else {
      const targetChatId = chat.id;
      const targetMsgId = newMsg.id;
      setTimeout(() => {
        const currentChat = state.chats.find((c) => c.id === targetChatId);
        const currentMsg = currentChat?.messages.find((m) => m.id === targetMsgId);
        if (!currentMsg) return;
        currentMsg.status = "read";
        saveState();
        if (state.activeChatId === targetChatId) renderActiveChat(false);
      }, 450);
    }
  }

  function scheduleSimulatedReply(chatId, userMsg) {
    const userMsgId = userMsg.id;
    const userMsgSnapshot = { text: userMsg.text, image: userMsg.image };

    setTimeout(() => {
      const currentChat = state.chats.find((c) => c.id === chatId);
      const currentMsg = currentChat?.messages.find((m) => m.id === userMsgId);
      if (!currentChat || !currentMsg) return;

      currentMsg.status = "read";
      typingChats.add(chatId);
      saveState(false);
      renderChatList();
      if (state.activeChatId === chatId) renderActiveChat(true);

      const delay = 850 + Math.floor(Math.random() * 850);
      setTimeout(() => {
        typingChats.delete(chatId);
        const targetChat = state.chats.find((c) => c.id === chatId);
        if (!targetChat) {
          renderChatList();
          return;
        }
        const replyData = generateContextualReply(targetChat, userMsgSnapshot);
        const incomingMsg = {
          id: "m_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          sender: replyData.sender,
          isMe: false,
          text: replyData.text,
          timestamp: Date.now(),
          status: "read",
          reactions: {},
        };

        targetChat.messages.push(incomingMsg);
        if (state.activeChatId !== chatId) {
          targetChat.unread = (targetChat.unread || 0) + 1;
        }
        targetChat.online = true;

        playPopSound();
        saveState();
        renderChatList();
        if (state.activeChatId === chatId) renderActiveChat(true);
      }, delay);
    }, 450);
  }

  function generateContextualReply(chat, userMsg) {
    const raw = (userMsg.text || "").trim();
    const lower = raw.toLowerCase();

    let sender = chat.name;
    if (chat.type === "group" && chat.members && chat.members.length > 0) {
      sender = chat.members[Math.floor(Math.random() * chat.members.length)];
    }

    if (userMsg.image && !raw) {
      return {
        sender,
        text: "¡Buena imagen! Se ve súper clara 👍",
      };
    }

    if (chat.type === "bot") {
      if (/hola|buenas|hey|qué tal|que tal/.test(lower)) {
        return {
          sender,
          text: `¡Hola, ${state.user.name}! 👋 ¿En qué trabajamos ahora? Puedes pedirme ideas, resúmenes o probar enviar imágenes.`,
        };
      }
      if (/hora|fecha|día|hoy/.test(lower)) {
        const nowStr = new Date().toLocaleString("es-ES", {
          weekday: "long",
          hour: "2-digit",
          minute: "2-digit",
        });
        return { sender, text: `Ahora mismo es ${nowStr}.` };
      }
      if (/ayuda|qué puedes|que puedes|funciones/.test(lower)) {
        return {
          sender,
          text: "En PulsoChat puedes crear nuevos chats o grupos (+), responder mensajes concretos, añadir reacciones, arrastrar imágenes, alternar modo oscuro y abrir otra pestaña para chatear en tiempo real.",
        };
      }
      if (/chiste|broma/.test(lower)) {
        return {
          sender,
          text: "¿Qué le dice un bit al otro? Nos vemos en el bus 😄",
        };
      }
      if (/gracias|genial|perfecto|excelente/.test(lower)) {
        return {
          sender,
          text: "¡Con mucho gusto! Aquí sigo si necesitas algo más 🚀",
        };
      }
      return {
        sender,
        text: `Entendido sobre "${raw.slice(0, 70)}${raw.length > 70 ? "..." : ""}". Si quieres, dime si necesitas que lo desarrollemos paso a paso o hagamos un resumen rápido.`,
      };
    }

    // Respuestas naturales para DMs y grupos
    if (/hola|buenos días|buenas tardes|buenas noches|hey/.test(lower)) {
      return {
        sender,
        text: `¡Hola ${state.user.name}! ¿Cómo va todo por ahí? 😊`,
      };
    }
    if (/\?$/.test(raw) || /qué opinas|cómo ves|puedes|cuándo|dónde/.test(lower)) {
      const options = [
        "Me parece muy buena idea, ¡por mí adelante!",
        "Sí, lo reviso enseguida y te confirmo los detalles.",
        "Totalmente de acuerdo, creo que así queda mucho más limpio.",
      ];
      return { sender, text: options[Math.floor(Math.random() * options.length)] };
    }
    if (/gracias|genial|listo|ok|vale|perfecto/.test(lower)) {
      return {
        sender,
        text: "¡Perfecto! Cualquier cosa me escribes por aquí 👌",
      };
    }

    const genericReplies = [
      "Recibido, ¡me encanta cómo está quedando! 🔥",
      "¡Anotado! Avísame cuando quieras dar el siguiente paso.",
      "Qué bien suena eso 👏 Seguimos en contacto.",
      "De acuerdo, lo tengo presente para hoy.",
    ];
    return {
      sender,
      text: genericReplies[Math.floor(Math.random() * genericReplies.length)],
    };
  }

  // Responder y adjuntar imágenes
  function renderReplyBanner() {
    const chat = getActiveChat();
    const target = replyingToId && chat
      ? chat.messages.find((m) => m.id === replyingToId)
      : null;

    if (!target) {
      els.replyBanner.classList.add("hidden");
      return;
    }

    els.replyBannerSender.textContent =
      "Respondiendo a " + (target.isMe ? state.user.name : target.sender);
    els.replyBannerText.textContent = target.text || "📷 Imagen";
    els.replyBanner.classList.remove("hidden");
  }

  function renderAttachmentPreview() {
    if (!pendingAttachment) {
      els.attachmentPreview.classList.add("hidden");
      return;
    }
    els.attachmentThumb.src = pendingAttachment.dataUrl;
    els.attachmentName.textContent = pendingAttachment.name;
    els.attachmentSize.textContent = pendingAttachment.sizeLabel;
    els.attachmentPreview.classList.remove("hidden");
  }

  function compressImageFile(file, maxDim, quality, onDone) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("Solo se admiten archivos de imagen");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        onDone(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function handleImageFile(file) {
    compressImageFile(file, 960, 0.84, (dataUrl) => {
      const kb = Math.max(1, Math.round((dataUrl.length * 3) / 4 / 1024));
      pendingAttachment = {
        dataUrl,
        name: file.name || "imagen.jpg",
        sizeLabel: `${kb} KB`,
      };
      renderAttachmentPreview();
      updateSendButtonState();
      els.messageInput.focus();
    });
  }

  // Reacciones
  function toggleReaction(msgId, emoji) {
    const chat = getActiveChat();
    if (!chat) return;
    const msg = chat.messages.find((m) => m.id === msgId);
    if (!msg) return;

    msg.reactions = msg.reactions || {};
    const list = msg.reactions[emoji] || [];
    const idx = list.indexOf("me");
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push("me");
    }
    if (list.length === 0) {
      delete msg.reactions[emoji];
    } else {
      msg.reactions[emoji] = list;
    }

    saveState();
    renderActiveChat(false);
  }

  // Selector de emojis
  function buildEmojiGrid() {
    els.emojiGrid.innerHTML = EMOJIS.map(
      (e) => `<button class="emoji-btn" type="button" data-insert-emoji="${e}">${e}</button>`
    ).join("");
  }

  // Eventos
  function bindEvents() {
    // Selección de chat
    els.chatList.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chat-id]");
      if (!btn) return;
      selectChat(btn.dataset.chatId);
    });

    // Búsqueda y filtros
    els.chatSearchInput.addEventListener("input", (e) => {
      chatSearchQuery = e.target.value;
      renderChatList();
    });

    els.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        els.filterPills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        currentFilter = pill.dataset.filter;
        renderChatList();
      });
    });

    // Volver en móvil
    els.mobileBackBtn.addEventListener("click", () => {
      els.appShell.classList.remove("mobile-chat-open");
    });

    // Tema claro/oscuro
    els.themeToggleBtn.addEventListener("click", () => {
      state.settings.theme = state.settings.theme === "dark" ? "light" : "dark";
      applyTheme();
      saveState();
    });

    // Toggle respuestas automáticas desde cabecera
    els.toggleAutoReplyBtn.addEventListener("click", () => {
      state.settings.autoReply = !state.settings.autoReply;
      renderProfileHeader();
      saveState();
      showToast(
        state.settings.autoReply
          ? "Respuestas automáticas activadas"
          : "Respuestas automáticas desactivadas"
      );
    });

    // Búsqueda en chat
    els.toggleSearchInChatBtn.addEventListener("click", () => {
      els.inChatSearchBar.classList.toggle("hidden");
      if (!els.inChatSearchBar.classList.contains("hidden")) {
        els.inChatSearchInput.focus();
      } else {
        inChatQuery = "";
        inChatSearchIdx = -1;
        els.inChatSearchInput.value = "";
        renderActiveChat(false);
      }
    });

    els.closeInChatSearchBtn.addEventListener("click", () => {
      els.inChatSearchBar.classList.add("hidden");
      inChatQuery = "";
      inChatSearchIdx = -1;
      els.inChatSearchInput.value = "";
      renderActiveChat(false);
    });

    els.inChatSearchInput.addEventListener("input", (e) => {
      inChatQuery = e.target.value;
      inChatSearchIdx = -1;
      renderActiveChat(false);
      if (inChatSearchMatches.length > 0) {
        jumpToMessage(inChatSearchMatches[inChatSearchIdx]);
      }
    });

    els.inChatSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        navigateInChatSearch(e.shiftKey ? -1 : 1);
      }
    });

    els.searchPrevBtn.addEventListener("click", () => navigateInChatSearch(-1));
    els.searchNextBtn.addEventListener("click", () => navigateInChatSearch(1));

    // Scroll al último mensaje
    els.messagesViewport.addEventListener("scroll", updateScrollBottomButton);
    els.scrollToBottomBtn.addEventListener("click", () => {
      els.messagesViewport.scrollTo({
        top: els.messagesViewport.scrollHeight,
        behavior: "smooth",
      });
    });

    // Info drawer
    els.toggleInfoDrawerBtn.addEventListener("click", () => {
      els.infoDrawer.classList.toggle("hidden");
      if (!els.infoDrawer.classList.contains("hidden")) {
        renderInfoDrawer();
      }
    });

    els.closeInfoDrawerBtn.addEventListener("click", () => {
      els.infoDrawer.classList.add("hidden");
    });

    // Compositor
    els.messageInput.addEventListener("input", () => {
      els.messageInput.style.height = "auto";
      els.messageInput.style.height = Math.min(els.messageInput.scrollHeight, 130) + "px";
      updateSendButtonState();
    });

    els.messageInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });

    els.sendBtn.addEventListener("click", sendMessage);

    // Pegar imagen desde portapapeles
    els.messageInput.addEventListener("paste", (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          e.preventDefault();
          handleImageFile(item.getAsFile());
          break;
        }
      }
    });

    // Adjuntar archivo
    els.attachBtn.addEventListener("click", () => els.imageInput.click());
    els.imageInput.addEventListener("change", (e) => {
      if (e.target.files[0]) handleImageFile(e.target.files[0]);
      e.target.value = "";
    });
    els.removeAttachmentBtn.addEventListener("click", () => {
      pendingAttachment = null;
      renderAttachmentPreview();
      updateSendButtonState();
    });

    // Drag & drop en viewport
    els.messagesViewport.addEventListener("dragover", (e) => {
      e.preventDefault();
      els.dropOverlay.classList.remove("hidden");
    });
    els.messagesViewport.addEventListener("dragleave", (e) => {
      if (!els.messagesViewport.contains(e.relatedTarget)) {
        els.dropOverlay.classList.add("hidden");
      }
    });
    els.messagesViewport.addEventListener("drop", (e) => {
      e.preventDefault();
      els.dropOverlay.classList.add("hidden");
      const file = e.dataTransfer?.files?.[0];
      if (file) handleImageFile(file);
    });

    // Cancelar respuesta
    els.cancelReplyBtn.addEventListener("click", () => {
      replyingToId = null;
      renderReplyBanner();
    });

    // Emojis en compositor
    els.emojiToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      els.emojiPopover.classList.toggle("hidden");
    });

    els.emojiGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-insert-emoji]");
      if (!btn) return;
      const emoji = btn.dataset.insertEmoji;
      const input = els.messageInput;
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.value = input.value.slice(0, start) + emoji + input.value.slice(end);
      input.focus();
      input.selectionStart = input.selectionEnd = start + emoji.length;
      updateSendButtonState();
    });

    // Acciones dentro de mensajes (delegación)
    els.messagesContainer.addEventListener("click", (e) => {
      // Lightbox
      const img = e.target.closest("[data-lightbox-src]");
      if (img) {
        openLightbox(img.dataset.lightboxSrc);
        return;
      }

      // Saltar al mensaje citado
      const jump = e.target.closest("[data-jump-msg]");
      if (jump) {
        jumpToMessage(jump.dataset.jumpMsg);
        return;
      }

      // Toggle chip de reacción existente
      const chip = e.target.closest("[data-toggle-reaction]");
      if (chip) {
        toggleReaction(chip.dataset.msgId, chip.dataset.toggleReaction);
        return;
      }

      // Botones de acción al pasar el cursor
      const actionBtn = e.target.closest("[data-action]");
      if (!actionBtn) {
        // En pantallas táctiles o al tocar la burbuja, mostrar/ocultar acciones del mensaje
        const bubble = e.target.closest(".msg-bubble");
        if (bubble && !e.target.closest("a")) {
          const row = bubble.closest(".msg-row");
          const wasOpen = row?.classList.contains("actions-open");
          els.messagesContainer
            .querySelectorAll(".msg-row.actions-open")
            .forEach((el) => el.classList.remove("actions-open"));
          if (row && !wasOpen) row.classList.add("actions-open");
        }
        return;
      }

      const row = actionBtn.closest("[data-msg-id]");
      const msgId = row?.dataset.msgId;
      const chat = getActiveChat();
      const msg = chat?.messages.find((m) => m.id === msgId);
      if (!msg) return;

      const action = actionBtn.dataset.action;
      if (action === "reply") {
        replyingToId = msg.id;
        renderReplyBanner();
        els.messageInput.focus();
      } else if (action === "copy") {
        if (msg.text && navigator.clipboard) {
          navigator.clipboard
            .writeText(msg.text)
            .then(() => showToast("Mensaje copiado"))
            .catch(() => showToast("No se pudo copiar"));
        } else if (!msg.text) {
          showToast("Este mensaje no contiene texto");
        }
      } else if (action === "delete") {
        chat.messages = chat.messages.filter((m) => m.id !== msg.id);
        saveState();
        renderChatList();
        renderActiveChat(false);
        showToast("Mensaje eliminado");
      } else if (action === "react") {
        e.stopPropagation();
        reactionTargetMsgId = msg.id;
        const rect = actionBtn.getBoundingClientRect();
        els.reactionPicker.style.top = Math.max(10, rect.top - 46) + "px";
        els.reactionPicker.style.left = Math.min(window.innerWidth - 230, Math.max(10, rect.left - 80)) + "px";
        els.reactionPicker.classList.remove("hidden");
      }
    });

    // Lightbox desde info drawer
    els.infoDrawerBody.addEventListener("click", (e) => {
      const img = e.target.closest("[data-lightbox-src]");
      if (img) openLightbox(img.dataset.lightboxSrc);
    });

    // Picker flotante de reacciones
    els.reactionPicker.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-emoji]");
      if (!btn || !reactionTargetMsgId) return;
      toggleReaction(reactionTargetMsgId, btn.dataset.emoji);
      els.reactionPicker.classList.add("hidden");
      reactionTargetMsgId = null;
    });

    // Cerrar popovers al hacer clic fuera
    document.addEventListener("click", (e) => {
      if (!els.emojiPopover.contains(e.target) && !els.emojiToggleBtn.contains(e.target)) {
        els.emojiPopover.classList.add("hidden");
      }
      if (!els.reactionPicker.contains(e.target)) {
        els.reactionPicker.classList.add("hidden");
      }
      if (!els.messagesContainer.contains(e.target)) {
        els.messagesContainer
          .querySelectorAll(".msg-row.actions-open")
          .forEach((el) => el.classList.remove("actions-open"));
      }
    });

    // Modales
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.dataset.closeModal);
        modal?.classList.add("hidden");
        if (btn.dataset.closeModal === "confirmModal") pendingConfirmAction = null;
      });
    });

    [els.newChatModal, els.profileModal, els.confirmModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.add("hidden");
          if (modal === els.confirmModal) pendingConfirmAction = null;
        }
      });
    });

    els.confirmCancelBtn.addEventListener("click", () => {
      pendingConfirmAction = null;
      els.confirmModal.classList.add("hidden");
    });

    els.confirmAcceptBtn.addEventListener("click", () => {
      const action = pendingConfirmAction;
      pendingConfirmAction = null;
      els.confirmModal.classList.add("hidden");
      if (typeof action === "function") action();
    });

    els.newChatBtn.addEventListener("click", () => {
      els.newChatForm.reset();
      els.newChatModal.classList.remove("hidden");
      els.newChatName.focus();
    });

    els.newChatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.newChatName.value.trim();
      if (!name) return;
      const type = els.newChatType.value;
      const subtitle =
        els.newChatSubtitle.value.trim() ||
        (type === "group" ? "Grupo nuevo" : "En línea");
      const color = AVATAR_COLORS[state.chats.length % AVATAR_COLORS.length];

      const newChat = {
        id: "chat_" + Date.now(),
        name,
        type,
        subtitle,
        color,
        online: true,
        unread: 0,
        members: type === "group" ? [name, "Sofía Mendoza"] : [name],
        messages: [
          {
            id: "m_welcome_" + Date.now(),
            sender: name,
            isMe: false,
            text:
              type === "group"
                ? `¡Grupo "${name}" creado! Ya puedes enviar el primer mensaje.`
                : `¡Hola ${state.user.name}! Acabamos de abrir este chat.`,
            timestamp: Date.now(),
            status: "read",
            reactions: {},
          },
        ],
      };

      state.chats.unshift(newChat);
      els.newChatModal.classList.add("hidden");
      selectChat(newChat.id);
    });

    // Perfil
    els.openProfileBtn.addEventListener("click", () => {
      els.profileNameInput.value = state.user.name;
      els.soundEnabledInput.checked = Boolean(state.settings.sound);
      els.autoReplyGlobalInput.checked = Boolean(state.settings.autoReply);
      updateProfilePhoneUI();
      els.profileModal.classList.remove("hidden");
      els.profileNameInput.focus();
    });

    els.openPhoneRegBtn.addEventListener("click", () => {
      els.profileModal.classList.add("hidden");
      openPhoneAuth();
    });

    els.phoneAuthOverlay.addEventListener("click", (e) => {
      if (e.target === els.phoneAuthOverlay && (state.user.phoneVerified || state.user.authDismissed)) {
        closePhoneAuth();
      }
    });

    // Registro de número de teléfono
    els.authCountrySelect.addEventListener("change", () => {
      updateSelectedCountryUI();
      clearPhoneError();
      els.authPhoneInput.focus();
    });

    els.authPhoneInput.addEventListener("input", () => {
      const digits = els.authPhoneInput.value.replace(/\D/g, "").slice(0, 15);
      els.authPhoneInput.value = formatPhoneDigits(digits);
      clearPhoneError();
    });

    els.authStepPhoneForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const digits = els.authPhoneInput.value.replace(/\D/g, "");
      if (digits.length < 7 || digits.length > 15) {
        showPhoneError("Ingresa un número válido de entre 7 y 15 dígitos.");
        els.authPhoneInput.focus();
        return;
      }

      const country = getSelectedCountry();
      pendingAuthPhone = `${country.dial} ${formatPhoneDigits(digits)}`;
      pendingOtpCode = generateOtpCode();
      els.authTargetPhone.textContent = pendingAuthPhone;
      els.authDemoCodeValue.textContent = pendingOtpCode;
      clearOtpInputs();
      showAuthStep(2);
      startResendCountdown();
    });

    els.skipPhoneAuthBtn.addEventListener("click", () => {
      state.user.authDismissed = true;
      saveState();
      closePhoneAuth();
      showToast("Modo invitado activado");
    });

    els.authEditPhoneBtn.addEventListener("click", () => {
      stopResendCountdown();
      showAuthStep(1);
    });

    els.authBackBtn.addEventListener("click", () => {
      stopResendCountdown();
      showAuthStep(1);
    });

    els.authAutofillCodeBtn.addEventListener("click", () => {
      fillOtpInputs(pendingOtpCode);
      if (!els.authDisplayNameInput.value.trim()) {
        els.authDisplayNameInput.focus();
      }
    });

    els.authResendBtn.addEventListener("click", () => {
      pendingOtpCode = generateOtpCode();
      els.authDemoCodeValue.textContent = pendingOtpCode;
      clearOtpInputs();
      clearCodeError();
      startResendCountdown();
      els.otpDigits[0]?.focus();
      showToast("Nuevo código enviado");
    });

    els.otpDigits.forEach((input, idx) => {
      input.addEventListener("input", () => {
        const clean = input.value.replace(/\D/g, "");
        if (clean.length > 1) {
          fillOtpInputs(clean);
          const nextIdx = Math.min(els.otpDigits.length - 1, clean.length);
          els.otpDigits[nextIdx]?.focus();
          return;
        }
        input.value = clean;
        clearCodeError();
        if (clean && idx < els.otpDigits.length - 1) {
          els.otpDigits[idx + 1].focus();
        }
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && idx > 0) {
          els.otpDigits[idx - 1].focus();
        } else if (e.key === "ArrowLeft" && idx > 0) {
          e.preventDefault();
          els.otpDigits[idx - 1].focus();
        } else if (e.key === "ArrowRight" && idx < els.otpDigits.length - 1) {
          e.preventDefault();
          els.otpDigits[idx + 1].focus();
        }
      });

      input.addEventListener("paste", (e) => {
        const text = e.clipboardData?.getData("text") || "";
        const digits = text.replace(/\D/g, "");
        if (!digits) return;
        e.preventDefault();
        fillOtpInputs(digits);
        const focusIdx = Math.min(els.otpDigits.length - 1, digits.length);
        els.otpDigits[focusIdx]?.focus();
      });
    });

    els.authStepVerifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = getOtpValue();
      if (entered.length < 6) {
        showCodeError("Completa los 6 dígitos del código.");
        const firstEmpty = els.otpDigits.find((el) => !el.value);
        firstEmpty?.focus();
        return;
      }
      if (entered !== pendingOtpCode) {
        showCodeError("Código incorrecto. Revisa el SMS simulado e inténtalo de nuevo.");
        return;
      }

      const typedName = els.authDisplayNameInput.value.trim();
      if (typedName) {
        state.user.name = typedName;
      }
      state.user.phone = pendingAuthPhone;
      state.user.phoneVerified = true;
      state.user.authDismissed = true;

      saveState();
      renderProfileHeader();
      renderActiveChat(false);
      closePhoneAuth();
      showToast(`Número verificado: ${state.user.phone}`);
    });

    els.profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.profileNameInput.value.trim();
      if (name) state.user.name = name;
      state.settings.sound = els.soundEnabledInput.checked;
      state.settings.autoReply = els.autoReplyGlobalInput.checked;
      els.profileModal.classList.add("hidden");
      renderProfileHeader();
      saveState();
      renderChatList();
      renderActiveChat(false);
      showToast("Perfil actualizado");
    });

    function confirmResetDemo() {
      openConfirmModal({
        title: "Restablecer demo",
        message: "¿Restablecer todas las conversaciones de demostración a su estado inicial?",
        confirmLabel: "Restablecer",
        onConfirm: () => {
          typingChats.clear();
          state = createInitialState();
          els.profileModal.classList.add("hidden");
          applyTheme();
          applyChatWallpaper();
          renderProfileHeader();
          saveState();
          renderChatList();
          renderActiveChat(true);
          if (activeView === "home") renderHomeView();
          if (activeView === "settings") renderSettingsView();
          openPhoneAuth();
          showToast("Demo restablecida");
        },
      });
    }

    els.resetDemoBtn.addEventListener("click", confirmResetDemo);
    els.settingsResetDemoBtn.addEventListener("click", confirmResetDemo);

    // Barra de navegación Liquid Glass
    els.navItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.navView);
      });
    });

    // Vista Home
    els.homeGoSettingsBtn.addEventListener("click", () => switchView("settings"));
    els.homeNewChatBtn.addEventListener("click", () => {
      switchView("chat");
      els.newChatForm.reset();
      els.newChatModal.classList.remove("hidden");
      els.newChatName.focus();
    });
    els.qaLastChatBtn.addEventListener("click", () => switchView("chat"));
    els.qaWallpaperBtn.addEventListener("click", () => switchView("settings"));
    els.qaPhoneBtn.addEventListener("click", () => openPhoneAuth());
    els.homeViewAllChatsBtn.addEventListener("click", () => {
      els.appShell.classList.remove("mobile-chat-open");
      switchView("chat");
    });
    els.homeRecentChats.addEventListener("click", (e) => {
      const card = e.target.closest("[data-home-chat-id]");
      if (!card) return;
      selectChat(card.dataset.homeChatId);
      switchView("chat");
    });

    // Vista Ajustes: Perfil
    els.uploadAvatarBtn.addEventListener("click", () => els.settingsAvatarInput.click());
    els.settingsAvatarInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      compressImageFile(file, 320, 0.86, (dataUrl) => {
        state.user.avatarImage = dataUrl;
        saveState();
        renderProfileHeader();
        renderSettingsView();
        showToast("Foto de perfil actualizada");
      });
    });

    els.removeAvatarBtn.addEventListener("click", () => {
      state.user.avatarImage = null;
      saveState();
      renderProfileHeader();
      renderSettingsView();
      showToast("Foto de perfil eliminada");
    });

    els.settingsColorSwatches.addEventListener("click", (e) => {
      const swatch = e.target.closest("[data-avatar-color]");
      if (!swatch) return;
      state.user.color = swatch.dataset.avatarColor;
      saveState();
      renderProfileHeader();
      renderSettingsView();
    });

    els.settingsOpenPhoneBtn.addEventListener("click", () => openPhoneAuth());

    els.settingsProfileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.settingsNameInput.value.trim();
      if (name) state.user.name = name;
      state.user.bio = els.settingsBioInput.value.trim() || "Disponible";
      saveState();
      renderProfileHeader();
      renderChatList();
      renderActiveChat(false);
      renderSettingsView();
      showToast("Perfil guardado");
    });

    // Vista Ajustes: Fondo de pantalla del chat
    els.wallpaperPresetsGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wallpaper-id]");
      if (!btn) return;
      state.settings.chatWallpaper = btn.dataset.wallpaperId;
      applyChatWallpaper();
      saveState();
      renderSettingsView();
      showToast("Fondo del chat actualizado");
    });

    els.uploadWallpaperBtn.addEventListener("click", () => els.wallpaperFileInput.click());
    els.wallpaperFileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      e.target.value = "";
      if (!file) return;
      compressImageFile(file, 1280, 0.82, (dataUrl) => {
        state.settings.chatWallpaperImage = dataUrl;
        state.settings.chatWallpaper = "custom";
        applyChatWallpaper();
        saveState();
        renderSettingsView();
        showToast("Fondo personalizado aplicado");
      });
    });

    els.clearWallpaperImageBtn.addEventListener("click", () => {
      state.settings.chatWallpaperImage = null;
      if (state.settings.chatWallpaper === "custom") {
        state.settings.chatWallpaper = "default";
      }
      applyChatWallpaper();
      saveState();
      renderSettingsView();
      showToast("Imagen de fondo eliminada");
    });

    // Vista Ajustes: Preferencias
    els.settingsThemeToggle.addEventListener("change", () => {
      state.settings.theme = els.settingsThemeToggle.checked ? "dark" : "light";
      applyTheme();
      saveState();
    });

    els.settingsSoundToggle.addEventListener("change", () => {
      state.settings.sound = els.settingsSoundToggle.checked;
      saveState();
    });

    els.settingsAutoReplyToggle.addEventListener("change", () => {
      state.settings.autoReply = els.settingsAutoReplyToggle.checked;
      renderProfileHeader();
      saveState();
    });

    // Lightbox
    els.closeLightboxBtn.addEventListener("click", () => {
      els.lightboxModal.classList.add("hidden");
    });
    els.lightboxModal.addEventListener("click", (e) => {
      if (e.target === els.lightboxModal) {
        els.lightboxModal.classList.add("hidden");
      }
    });

    // Cerrar modales y popovers con Escape
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      els.emojiPopover.classList.add("hidden");
      els.reactionPicker.classList.add("hidden");
      els.newChatModal.classList.add("hidden");
      els.profileModal.classList.add("hidden");
      els.lightboxModal.classList.add("hidden");
      els.confirmModal.classList.add("hidden");
      if (state.user.phoneVerified || state.user.authDismissed) {
        closePhoneAuth();
      }
      pendingConfirmAction = null;
      els.messagesContainer
        .querySelectorAll(".msg-row.actions-open")
        .forEach((el) => el.classList.remove("actions-open"));
    });

    // Sincronización multi-pestaña
    if (syncChannel) {
      syncChannel.addEventListener("message", (event) => {
        if (event.data?.type === "STATE_UPDATED" && event.data.tabId !== TAB_ID) {
          const prevActive = state.activeChatId;
          state = loadState();
          state.activeChatId = prevActive;
          applyTheme();
          applyChatWallpaper();
          renderProfileHeader();
          renderChatList();
          renderActiveChat(true);
          if (activeView === "home") renderHomeView();
          if (activeView === "settings") renderSettingsView();
        }
      });
    }
  }

  function openLightbox(src) {
    els.lightboxImg.src = src;
    els.lightboxModal.classList.remove("hidden");
  }

  // Inicialización
  applyTheme();
  applyChatWallpaper();
  populateCountries();
  buildEmojiGrid();
  renderProfileHeader();
  bindEvents();
  renderChatList();
  renderActiveChat(true);
  updateSendButtonState();
  switchView("chat");
  if (!state.user.phoneVerified && !state.user.authDismissed) {
    openPhoneAuth();
  }
})();
