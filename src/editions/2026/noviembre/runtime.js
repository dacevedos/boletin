import { editionCalendar, localVideos } from "./config";
import { getCalendarDate, getCountdown, getDatePreview, isEditionBirthday } from "@/lib/calendar";
import { enterFullscreen, exitFullscreen, fullscreenElement } from "@/lib/fullscreen";

/**
 * Comportamiento de la edición original, limitado al contenedor de noviembre.
 * React renderiza todo el contenido; esta función maneja reproducción, observación
 * y controles de presentación. Su disposer libera todos los recursos al navegar.
 * @param {HTMLElement} root
 * @returns {() => void}
 */
export function mountNovemberEdition(root) {
  const controller = new AbortController();
  const timers = new Set();
  const intervals = new Set();
  const frames = new Set();
  const observers = new Set();
  let disposed = false;
  const $ = (selector, scope = root) => scope.querySelector(selector);
  const $$ = (selector, scope = root) => [...scope.querySelectorAll(selector)];
  const body = root;
  const LOCAL_VIDEOS = localVideos;
  const SLIDE_DURATION = editionCalendar.slideDuration;
  const on = (target, event, listener, options = {}) => {
    target.addEventListener(event, listener, { ...options, signal: controller.signal });
  };
  const later = (callback, delay) => {
    const id = window.setTimeout(() => {
      timers.delete(id);
      if (!disposed) callback();
    }, delay);
    timers.add(id);
    return id;
  };
  const cancelLater = (id) => { window.clearTimeout(id); timers.delete(id); };
  const every = (callback, delay) => {
    const id = window.setInterval(callback, delay);
    intervals.add(id);
    return id;
  };
  const nextFrame = (callback) => {
    if (disposed) return;
    const id = window.requestAnimationFrame((time) => {
      frames.delete(id);
      if (!disposed) callback(time);
    });
    frames.add(id);
    return id;
  };
  const observeIntersection = (callback, options) => {
    const observer = new IntersectionObserver(callback, options);
    observers.add(observer);
    return observer;
  };
  const observeResize = (callback) => {
    const observer = new ResizeObserver(callback);
    observers.add(observer);
    return observer;
  };

  const toast = $('#toast');
  let toastTimeout;
  function notify(message) {
    toast.textContent = message;
    toast.classList.add('visible');
    cancelLater(toastTimeout);
    toastTimeout = later(() => toast.classList.remove('visible'), 2600);
  }
  const confettiColors = ['#cbf66d', '#ffa6d2', '#8054f8', '#a5e4ec', '#ff9479', '#fff'];
  function confetti(count = 65) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = $('#cumples');
    const fallDistance = Math.max(350, host.clientHeight) + 55;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'confetti';
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.background = confettiColors[(Math.random() * confettiColors.length) | 0];
      dot.style.setProperty('--x', `${Math.round((Math.random() - .5) * 260)}px`);
      dot.style.setProperty('--confetti-fall', `${fallDistance}px`);
      dot.style.setProperty('--t', `${Math.round(1800 + Math.random() * 1750)}ms`);
      dot.style.transform = `rotate(${Math.round(Math.random() * 160)}deg)`;
      host.append(dot);
      later(() => dot.remove(), 3700);
    }
  }
  $$('[data-celebrate]').forEach(button => {
    on(button, 'click', () => {
      confetti(58);
      notify(`🎂 ¡Feliz cumpleaños, ${button.dataset.celebrate}!`);
    });
  });


  // ─────────────────────────────────────────────────────────────────────────────
  // FECHAS VIVAS, HORA DE MEDELLÍN Y CELEBRACIONES (sin servicios externos)
  // Todas las pantallas de la gerencia comparten la zona horaria America/Bogota.
  // Para comprobar un cumpleaños: abre /boletines/2026/noviembre?fecha=2026-11-26 (solo vista previa).
  // ─────────────────────────────────────────────────────────────────────────────
  const GTD_TIME_ZONE = editionCalendar.timeZone;
  const bogotaClock = new Intl.DateTimeFormat('es-CO', {timeZone:GTD_TIME_ZONE,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  const bogotaDayName = new Intl.DateTimeFormat('es-CO', {timeZone:GTD_TIME_ZONE,weekday:'short',day:'numeric',month:'short'});
  const datePreviewParam = new URLSearchParams(location.search).get('fecha');
  // Solo se admite una fecha ISO válida para la vista previa. Nunca cambia la hora visible.
  const datePreview = getDatePreview(datePreviewParam, editionCalendar.year, editionCalendar.month);
  const birthdayPeople = Object.fromEntries($$('.birthday-card').map(card => [
    card.querySelector('[data-birthday-key]')?.dataset.birthdayKey,
    card.querySelector('[data-celebrate]')?.dataset.celebrate
  ]));
  const birthdayCards = $$('.birthday-card[data-birthday-day]');
  const birthdaySection = $('#cumples');
  const birthdayGrid = $('.birthday-grid', birthdaySection);
  const birthdayRibbon = $('#birthdayTodayRibbon');
  const birthdayNamesEl = $('#birthdayTodayNames');
  let todayBirthdayNames = [];
  let lastCalendarKey = '';
  let lastPartyAt = 0;
  const missionDeadline = $('#missionDeadline');
  // El 15 de noviembre está incluido: vence al comenzar el 16, en Colombia.
  const missionCountdown = $('#missionCountdown');
  const missionDeadlineStatus = $('#missionDeadlineStatus');
  const missionCountdownUnits = Object.fromEntries($$('[data-countdown-unit]', missionCountdown).map(element => [element.dataset.countdownUnit, element]));

  function updateMissionCountdown(now, current) {
    // La vista previa de fechas conserva la hora real de Colombia.
    const activeNow = datePreview ? Date.parse(`${current.iso}T${bogotaClock.format(now)}-05:00`) : now.getTime();
    const { remaining, ...values } = getCountdown(editionCalendar.missionDeadline, activeNow);
    Object.entries(values).forEach(([unit, value]) => {
      const text = String(value).padStart(2, '0');
      if (missionCountdownUnits[unit].textContent !== text) missionCountdownUnits[unit].textContent = text;
    });
    const lastDay = remaining > 0 && current.iso === '2026-11-15';
    missionDeadline.classList.toggle('is-last-day', lastDay);
    missionDeadline.classList.toggle('is-closed', remaining === 0);
    const status = remaining === 0 ? 'El plazo de entrega ha terminado.' : lastDay ? '¡Hoy es el último día para traer tu caja!' : '¡Prepara tu caja y tráela a tiempo!';
    if (missionDeadlineStatus.textContent !== status) missionDeadlineStatus.textContent = status;
    missionCountdown.setAttribute('aria-label', remaining === 0 ? 'Plazo de entrega terminado' : `Tiempo restante: ${values.days} días, ${values.hours} horas, ${values.minutes} minutos y ${values.seconds} segundos`);
  }

  function getMedellinDateParts(now = new Date()) {
    return getCalendarDate(now, GTD_TIME_ZONE, datePreview);
  }
  function setTodayBadge(parent, text, target) {
    let badge = parent.querySelector(':scope > .date-today-badge');
    if (!badge && text) {
      badge = document.createElement('span');
      badge.className = 'date-today-badge';
      parent.append(badge);
    }
    if (badge) {
      badge.textContent = text || '';
      badge.hidden = !text;
    }
    if (target) target.classList.toggle('is-today', !!text);
  }
  function applyCalendarHighlights(current) {
    $$('.world-event[data-date],.world-event[data-date-from]').forEach(card => {
      const isSingle = card.dataset.date === current.iso;
      const inRange = card.dataset.dateFrom && current.iso >= card.dataset.dateFrom && current.iso <= card.dataset.dateTo;
      const active = !!(isSingle || inRange);
      card.classList.toggle('is-today', active);
      setTodayBadge(card, isSingle ? 'HOY ✳' : inRange ? 'EN CURSO ✳' : '');
    });
    todayBirthdayNames = [];
    birthdayCards.forEach(card => {
      const active = isEditionBirthday(Number(card.dataset.birthdayDay), current, editionCalendar);
      card.classList.toggle('is-today', active);
      const info = card.querySelector('.birthday-info');
      setTodayBadge(info, active ? '🎂 ¡ES HOY!' : '');
      if (active) {
        const key = card.querySelector('[data-birthday-key]')?.dataset.birthdayKey;
        if (birthdayPeople[key]) todayBirthdayNames.push(birthdayPeople[key]);
      }
    });
    // El o los cumpleañeros pasan al comienzo y ocupan tarjetas protagonistas.
    birthdayGrid.classList.toggle('has-birthday-today', todayBirthdayNames.length > 0);
    birthdayGrid.classList.toggle('multiple-birthdays-today', todayBirthdayNames.length > 1);
    birthdayRibbon.hidden = todayBirthdayNames.length === 0;
    birthdayNamesEl.textContent = todayBirthdayNames.join(' y ') + (todayBirthdayNames.length ? ', ¡feliz cumpleaños!' : '');
    const gtaIsToday = current.iso === '2026-11-19';
    $('#gta6').classList.toggle('is-today', gtaIsToday);
    $('#gtaTodayTag').hidden = !gtaIsToday;
    const releaseDay = Date.parse(`${editionCalendar.releaseDate}T00:00:00Z`);
    const currentDay = Date.UTC(current.year,current.month-1,current.day);
    const days = Math.round((releaseDay-currentDay) / 86400000);
    $('#gtaCountdown').textContent = days > 0 ? String(days) : days === 0 ? 'HOY' : '19 NOV';
    $('#gtaCountdownLabel').textContent = days > 0 ? 'DÍAS PARA EL 19 NOV' : days === 0 ? 'FECHA DE LANZAMIENTO ANUNCIADA' : 'FECHA ANUNCIADA EN 2026';
  }
  function updateLiveClocks() {
    const now = new Date();
    const current = getMedellinDateParts(now);
    const time = bogotaClock.format(now);
    const dayLabel = bogotaDayName.format(now).toUpperCase().replaceAll('.', '');
    updateMissionCountdown(now, current);
    $$('.live-clock').forEach(clock => {
      clock.querySelector('.clock-face').textContent = time;
      clock.querySelector('.clock-calendar').textContent = `${dayLabel} · MED`;
      clock.dateTime = now.toISOString();
      clock.title = `Hora actual de Medellín: ${time} · ${dayLabel}`;
    });
    if (lastCalendarKey !== current.iso) {
      lastCalendarKey = current.iso;
      applyCalendarHighlights(current);
      // Si cambia el día con la página abierta, la sección ya visible también celebra.
      if (birthdaySectionVisible) later(maybeCelebrateToday, 500);
    }
  }
  function floatBirthdayEmoji(count = 16, sparkles = false) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const choices = sparkles ? ['✨','⭐','💖','✳'] : ['🎈','🎉','🎂','🥳'];
    for (let i=0; i<count; i++) {
      const particle = document.createElement('span');
      particle.className = sparkles ? 'party-spark' : 'party-emoji';
      particle.textContent = choices[Math.floor(Math.random()*choices.length)];
      particle.setAttribute('aria-hidden','true');
      particle.style.setProperty('--party-left',`${Math.round(Math.random()*100)}%`);
      particle.style.setProperty('--party-size',`${(1.3+Math.random()*2).toFixed(2)}rem`);
      particle.style.setProperty('--party-drift',`${Math.round((Math.random()-.5)*220)}px`);
      if (sparkles) {
        particle.style.setProperty('--party-top',`${Math.round(20+Math.random()*60)}%`);
        particle.style.setProperty('--party-rise',`${Math.round(-90-Math.random()*210)}px`);
        particle.style.setProperty('--party-speed',`${(1.2+Math.random()*1.2).toFixed(1)}s`);
      } else {
        particle.style.setProperty('--party-speed',`${(3.5+Math.random()*2).toFixed(1)}s`);
        particle.style.setProperty('--party-rise-total',`${-Math.max(350,birthdaySection.clientHeight)-90}px`);
      }
      birthdaySection.append(particle);
      later(()=>particle.remove(),6500);
    }
  }
  function celebrateToday(force = false) {
    if (!todayBirthdayNames.length || document.hidden) return;
    if (!force && Date.now()-lastPartyAt<16000) return;
    lastPartyAt = Date.now();
    confetti(72);
    const style = Math.floor(Math.random()*3);
    if (style === 1) floatBirthdayEmoji(14);
    else if (style === 2) floatBirthdayEmoji(24,true);
    const names = todayBirthdayNames.join(' y ');
    notify(`🎉 ¡Hoy celebramos a ${names}!`);
  }
  let birthdaySectionVisible = false;
  const birthdayConfettiLayer = $('#birthdayConfettiLayer');
  const birthdayConfettiPalette = ['#8d3bea','#e33281','#ff835e','#f1ab26','#37a889','#ccf576','#4d3675','#fff9ed'];
  const birthdayConfettiCount = 84;
  for (let i = 0; i < birthdayConfettiCount; i++) {
    const piece = document.createElement('span');
    const star = i % 11 === 0;
    piece.className = 'birthday-confetti-piece' + (star ? ' is-star' : '');
    piece.setAttribute('aria-hidden', 'true');
    if (star) piece.textContent = i % 2 ? '✳' : '✦';
    piece.style.setProperty('--confetti-left', `${(Math.random() * 100).toFixed(2)}%`);
    piece.style.setProperty('--confetti-width', `${star ? 16 + Math.random() * 6 : 5 + Math.random() * 8}px`);
    piece.style.setProperty('--confetti-height', `${8 + Math.random() * 10}px`);
    piece.style.setProperty('--confetti-radius', `${i % 5 === 0 ? '50%' : '2px'}`);
    piece.style.setProperty('--confetti-color', birthdayConfettiPalette[i % birthdayConfettiPalette.length]);
    piece.style.setProperty('--confetti-duration', `${(5.6 + Math.random() * 6.4).toFixed(2)}s`);
    piece.style.setProperty('--confetti-delay', `${(-Math.random() * 12).toFixed(2)}s`);
    piece.style.setProperty('--confetti-drift', `${Math.round((Math.random() - .5) * 230)}px`);
    piece.style.setProperty('--confetti-spin', `${(360 + Math.random() * 1080).toFixed(0)}deg`);
    birthdayConfettiLayer.append(piece);
  }
  function refreshBirthdayConfettiDistance() {
    birthdayConfettiLayer.style.setProperty('--birthday-travel', `${Math.ceil(Math.max(350,birthdaySection.clientHeight) + 60)}px`);
  }
  function syncBirthdayConfetti() {
    const presenting = body.classList.contains('presentation-mode');
    const visible = presenting ? birthdaySection.classList.contains('is-active') : birthdaySectionVisible;
    birthdayConfettiLayer.classList.toggle('is-playing', visible && !document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (visible) refreshBirthdayConfettiDistance();
  }
  refreshBirthdayConfettiDistance();
  if ('ResizeObserver' in window) observeResize(refreshBirthdayConfettiDistance).observe(birthdaySection);
  on(window, 'resize', refreshBirthdayConfettiDistance, { passive: true });
  on(document, 'visibilitychange', syncBirthdayConfetti);
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionPreference.addEventListener) on(motionPreference, 'change', syncBirthdayConfetti);
  function maybeCelebrateToday() {
    if (!todayBirthdayNames.length || document.hidden) return;
    if (body.classList.contains('presentation-mode')) {
      if ($('#cumples').classList.contains('is-active')) celebrateToday();
    } else if (birthdaySectionVisible) celebrateToday();
  }
  if ('IntersectionObserver' in window) {
    const birthdayVisibility = observeIntersection(entries => {
      birthdaySectionVisible = entries[0].isIntersecting;
      syncBirthdayConfetti();
      if (birthdaySectionVisible && !body.classList.contains('presentation-mode')) maybeCelebrateToday();
    }, {threshold:.12});
    birthdayVisibility.observe(birthdaySection);
  }
  on($('#birthdayPartyButton'), 'click', () => celebrateToday(true));
  updateLiveClocks();
  every(updateLiveClocks,1000);

  const quotes = [
    'La transformación empieza cuando alguien se atreve a hacer otra pregunta.',
    'La mejor tecnología es la que deja más espacio para las personas.',
    'Innovar también es tener criterio para no automatizarlo todo.',
    'Menos “así se ha hecho siempre”. Más “¿y si probamos?”.',
    'Las buenas ideas necesitan curiosidad, café y alguien que diga “dale”.'
  ];
  let quotePointer = 0;
  on($('#surpriseBtn'), 'click', () => {
    notify(`✦ ${quotes[quotePointer]}`);
    quotePointer = (quotePointer + 1) % quotes.length;
  });

  // Navegación de sitio normal. El menú móvil no tapa ni anula las secciones.
  const menuButton = $('#mobileMenu');
  const menu = $('#siteNav');
  function closeMenu() {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Abrir menú');
  }
  on(menuButton, 'click', () => {
    const open = !menu.classList.contains('open');
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('.site-nav a').forEach(link => on(link, 'click', closeMenu));
  on(document, 'click', event => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  });
  const readingProgress = $('#readProgress');
  function updateReadingProgress() {
    if (body.classList.contains('presentation-mode')) return;
    const available = document.documentElement.scrollHeight - window.innerHeight;
    readingProgress.style.width = `${available > 0 ? Math.min(100, 100 * window.scrollY / available) : 0}%`;
  }
  on(window, 'scroll', updateReadingProgress, { passive: true });
  on(window, 'resize', updateReadingProgress);
  updateReadingProgress();
  const navigationLinks = $$('.site-nav a');
  if ('IntersectionObserver' in window) {
    const navObserver = observeIntersection(entries => {
      if (body.classList.contains('presentation-mode')) return;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navigationLinks.forEach(link => link.classList.toggle('is-current', link.hash === '#' + entry.target.id));
      });
    }, { rootMargin: '-20% 0px -65% 0px', threshold: .01 });
    $$('.scene[id]').forEach(scene => navObserver.observe(scene));
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // MODO PANTALLA: solo se ofrece después de escribir "Alejo" en el teclado.
  // El modo web sigue siendo la vista inicial para todas las visitas.
  // ─────────────────────────────────────────────────────────────────────────────
  const scenes = $$('main > .scene');
  const deck = $('#deckUi');
  const dotsRoot = $('#slideDots');
  const launchButton = $('#presentationLaunch');
  const titleEl = $('#slideName');
  const counterEl = $('#slideCount');
  const progressEl = $('#deckProgressFill');
  const pauseButton = $('#slidePause');
  const sectionSelect = $('#slideSelect');
  const timeSettings = { slideDuration: SLIDE_DURATION };
  let secretBuffer = '';
  let isPresenting = false;
  let isPlaying = true;
  let slideIndex = 0;
  let elapsed = 0;
  let lastFrameTime = performance.now();
  let hadFullscreen = false;
  let fullscreenSwitchIntent = false;
  let autoPanEnabled = true;
  let videoControlsTimeout;

  function syncVideoPresentation() {
    cancelLater(videoControlsTimeout);
    body.classList.toggle('video-immersive', isPresenting && scenes[slideIndex].classList.contains('section-video'));
    body.classList.remove('video-controls-visible');
    syncClosingVideoSeek();
  }
  function revealVideoControls() {
    if (!isPresenting || !body.classList.contains('video-immersive')) return;
    body.classList.add('video-controls-visible');
    cancelLater(videoControlsTimeout);
    videoControlsTimeout = later(() => body.classList.remove('video-controls-visible'), 2500);
  }
  on(document, 'pointermove', revealVideoControls, { passive: true });
  on(document, 'pointerdown', revealVideoControls, { passive: true });
  on(document, 'focusin', revealVideoControls);

  // Los videos se cargan al entrar en pantalla y se detienen al salir de ella.
  // No se usa loop: la escena final avanza solo después del evento ended.
  const localVideoRecords = $$('video[data-local-video]').map(video => ({
    video,
    scene: video.closest('.scene'),
    frame: video.closest('[data-video-frame]'),
    status: root.querySelector(`#${video.getAttribute('aria-describedby')}`),
    playButton: video.closest('[data-video-frame]').querySelector('[data-video-play]'),
    visible: false,
    loaded: false,
    failed: false,
    autoplayAttempted: false,
    playPending: false,
    playAttempt: 0,
    loadTimeout: null
  }));
  function videoIsOnScreen(record) {
    return isPresenting ? record.scene === scenes[slideIndex] : record.visible;
  }
  function setVideoMessage(record, message = '', canPlay = false) {
    record.status.textContent = message;
    record.status.hidden = !message;
    record.playButton.hidden = !canPlay;
  }
  function videoUnavailable(record) {
    cancelLater(record.loadTimeout);
    record.failed = true;
    record.playPending = false;
    record.playAttempt++;
    record.video.pause();
    record.frame.classList.add('is-unavailable');
    setVideoMessage(record, 'Este video no está disponible por ahora.');
  }
  function loadLocalVideo(record) {
    if (record.loaded || record.failed) return;
    const source = LOCAL_VIDEOS[record.video.dataset.localVideo];
    if (!source) return videoUnavailable(record);
    record.loaded = true;
    record.video.preload = 'metadata';
    record.video.src = source;
  }
  function pauseLocalVideo(record) {
    if (!record.video.paused || record.playPending) {
      record.autoplayAttempted = false;
      record.playPending = false;
      record.playAttempt++;
      record.video.pause();
    }
    cancelLater(record.loadTimeout);
  }
  async function playLocalVideo(record) {
    if (record.failed || record.playPending) return;
    loadLocalVideo(record);
    if (record.failed) return;
    record.video.playbackRate = record.video.defaultPlaybackRate;
    const attempt = ++record.playAttempt;
    record.playPending = true;
    record.autoplayAttempted = true;
    setVideoMessage(record);
    // Si el archivo no responde, la presentación conserva su recorrido normal.
    record.loadTimeout = later(() => {
      if (record.playPending && videoIsOnScreen(record)) videoUnavailable(record);
    }, 20000);
    try {
      await record.video.play();
      if (attempt !== record.playAttempt) return;
      record.playPending = false;
      cancelLater(record.loadTimeout);
    } catch (error) {
      if (attempt !== record.playAttempt) return;
      record.playPending = false;
      cancelLater(record.loadTimeout);
      if (error.name === 'AbortError') return;
      if (error.name === 'NotAllowedError') {
        setVideoMessage(record, 'Un momento para compartir. Dale play cuando quieras.', true);
      } else videoUnavailable(record);
    }
  }
  function syncLocalVideos({ restart = false } = {}) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    localVideoRecords.forEach(record => {
      const active = videoIsOnScreen(record);
      if (restart && isPresenting && active) {
        pauseLocalVideo(record);
        record.autoplayAttempted = false;
        // El inicio automático es sin sonido; una pausa conserva la elección del usuario.
        record.video.muted = true;
        try { record.video.currentTime = 0; } catch { /* Aún sin metadatos. */ }
      }
      if (!active || document.hidden || (isPresenting && !isPlaying)) {
        pauseLocalVideo(record);
        return;
      }
      loadLocalVideo(record);
      const autoPlay = isPresenting || (record.video.hasAttribute('data-autoplay') && !reducedMotion);
      if (autoPlay && !record.failed && !record.video.ended && !record.autoplayAttempted) playLocalVideo(record);
    });
  }
  localVideoRecords.forEach(record => {
    record.video.defaultPlaybackRate = Number(record.video.dataset.playbackRate) || 1;
    record.video.playbackRate = record.video.defaultPlaybackRate;
    on(record.video, 'loadedmetadata', () => {
      record.video.playbackRate = record.video.defaultPlaybackRate;
    });
    on(record.video, 'error', () => videoUnavailable(record));
    on(record.video, 'playing', () => setVideoMessage(record));
    on(record.playButton, 'click', () => playLocalVideo(record));
    on(record.video, 'ended', () => {
      if (isPresenting && isPlaying && !document.hidden && record.scene === scenes[slideIndex] &&
          (record.scene.hasAttribute('data-wait-for-video') || elapsed >= timeSettings.slideDuration)) {
        showSlide(slideIndex + 1);
      }
    });
  });

  // En la vista web, la barra permite buscar incluso fuera del tramo ya descargado.
  // El navegador solicita la parte necesaria del archivo y conserva play o pausa.
  const closingVideo = $('#closingVideo');
  const closingVideoSeek = $('#closingVideoSeek');
  const closingVideoTime = $('#closingVideoTime');
  function formatVideoTime(seconds) {
    const wholeSeconds = Math.max(0, Math.floor(seconds));
    return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, '0')}`;
  }
  function syncClosingVideoSeek() {
    const duration = closingVideo.duration;
    const ready = Number.isFinite(duration) && duration > 0 && !closingVideo.error;
    closingVideoSeek.disabled = !ready || isPresenting;
    closingVideoSeek.max = ready ? String(duration) : '0';
    const current = ready ? Math.min(duration, Math.max(0, closingVideo.currentTime)) : 0;
    if (!closingVideoSeek.matches(':active')) closingVideoSeek.value = String(current);
    const time = `${formatVideoTime(current)} / ${ready ? formatVideoTime(duration) : '—'}`;
    closingVideoTime.textContent = time;
    closingVideoSeek.setAttribute('aria-valuetext', ready ? time : 'Cargando duración del video');
  }
  on(closingVideoSeek, 'input', () => {
    if (isPresenting || closingVideoSeek.disabled) return;
    closingVideo.currentTime = Math.min(closingVideo.duration, Math.max(0, Number(closingVideoSeek.value)));
    syncClosingVideoSeek();
  });
  ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'emptied', 'error'].forEach(eventName => {
    on(closingVideo, eventName, syncClosingVideoSeek);
  });
  syncClosingVideoSeek();

  if ('IntersectionObserver' in window) {
    const videoVisibility = observeIntersection(entries => {
      entries.forEach(entry => {
        const record = localVideoRecords.find(item => item.video === entry.target);
        record.visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      });
      if (!isPresenting) syncLocalVideos();
    }, { threshold: [0, .25] });
    localVideoRecords.forEach(record => videoVisibility.observe(record.video));
  } else {
    // Sin IntersectionObserver, se conservan los controles y el play explícito.
    localVideoRecords.forEach(record => loadLocalVideo(record));
  }
  on(document, 'visibilitychange', syncLocalVideos);

  scenes.forEach((scene, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.title = scene.dataset.slideTitle || `Sección ${index + 1}`;
    button.setAttribute('aria-label', `Mostrar: ${button.title}`);
    on(button, 'click', () => showSlide(index));
    dotsRoot.append(button);
  });
  const dots = $$('.slide-dots button');
  for (const [index, scene] of scenes.entries()) {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = `${index + 1}. ${scene.dataset.slideTitle || 'Sección'}`;
    sectionSelect.append(option);
  }
  on(sectionSelect, 'change', () => showSlide(Number(sectionSelect.value)));
  function updateCounter() {
    sectionSelect.value = String(slideIndex);
    titleEl.textContent = scenes[slideIndex].dataset.slideTitle || 'Boletín';
    counterEl.textContent = `${String(slideIndex + 1).padStart(2, '0')} / ${String(scenes.length).padStart(2, '0')}`;
    dots.forEach((dot, index) => {
      dot.classList.toggle('active', index === slideIndex);
      dot.setAttribute('aria-current', index === slideIndex ? 'true' : 'false');
    });
  }
  function showSlide(index) {
    slideIndex = (index + scenes.length) % scenes.length;
    timeSettings.slideDuration = Number(scenes[slideIndex].dataset.slideDuration) || SLIDE_DURATION;
    scenes.forEach((scene, position) => {
      const active = isPresenting && position === slideIndex;
      scene.classList.toggle('is-active', active);
      if (isPresenting) {
        scene.setAttribute('aria-hidden', String(!active));
        scene.inert = !active;
      } else {
        scene.removeAttribute('aria-hidden');
        scene.inert = false;
      }
      if (active) scene.scrollTop = 0;
    });
    updateCounter();
    syncVideoPresentation();
    syncBirthdayConfetti();
    // En modo presentación, celebrar siempre automáticamente cuando aparezca la
    // diapositiva de cumpleaños, independientemente de festejos previos en la web.
    // Un ligero retraso permite que termine de mostrarse la diapositiva primero.
    if (isPresenting && scenes[slideIndex].id === 'cumples' && todayBirthdayNames.length) {
      const birthdaySlide = scenes[slideIndex];
      later(() => {
        if (isPresenting && birthdaySlide.classList.contains('is-active') && !document.hidden) celebrateToday(true);
      }, 240);
      later(() => {
        if (isPresenting && birthdaySlide.classList.contains('is-active') && !document.hidden) confetti(40);
      }, 2050);
    }
    autoPanEnabled = true;
    elapsed = 0;
    lastFrameTime = performance.now();
    progressEl.style.width = '0%';
    syncLocalVideos({ restart: true });
  }
  function setPlaying(shouldPlay) {
    isPlaying = !!shouldPlay;
    pauseButton.textContent = isPlaying ? 'Ⅱ' : '▶';
    pauseButton.setAttribute('aria-label', isPlaying ? 'Pausar presentación' : 'Reanudar presentación');
    pauseButton.setAttribute('aria-pressed', String(!isPlaying));
    lastFrameTime = performance.now();
    syncLocalVideos();
  }
  async function enterPresentation() {
    if (isPresenting) return;
    closeMenu();
    isPresenting = true;
    toast.classList.remove('visible');
    body.classList.add('presentation-mode');
    launchButton.hidden = true;
    deck.hidden = false;
    dotsRoot.hidden = false;
    setPlaying(true);
    showSlide(0);
    pauseButton.focus({ preventScroll: true });
    // La pantalla completa necesita un clic real y puede estar deshabilitada en iframes.
    // Aun si el navegador la bloquea, la presentación funciona en la ventana.
    try {
      if (!fullscreenElement()) {
        const enabled = await enterFullscreen(root);
        if (!enabled) notify('La presentación ocupa la ventana. Usa las flechas para avanzar.');
        if (disposed) {
          if (fullscreenElement() === root) exitFullscreen().catch(() => {});
          return;
        }
        hadFullscreen = enabled;
      }
    } catch { hadFullscreen = false; notify('El navegador no permitió pantalla completa. Puedes continuar en esta ventana o pulsar ⛶.'); }
  }
  function exitPresentation(options = {}) {
    if (!isPresenting) return;
    isPresenting = false;
    body.classList.remove('presentation-mode');
    syncVideoPresentation();
    deck.hidden = true;
    dotsRoot.hidden = true;
    launchButton.hidden = false;
    scenes.forEach(scene => {
      scene.classList.remove('is-active');
      scene.removeAttribute('aria-hidden');
      scene.inert = false;
    });
    if (!options.keepFullscreen && fullscreenElement()) {
      exitFullscreen().catch(() => {});
    }
    hadFullscreen = false;
    updateReadingProgress();
    syncBirthdayConfetti();
    localVideoRecords.forEach(pauseLocalVideo);
    launchButton.focus({ preventScroll: true });
  }
  on(launchButton, 'click', enterPresentation);
  on($('#slideExit'), 'click', () => exitPresentation());
  on($('#slideNext'), 'click', () => showSlide(slideIndex + 1));
  on($('#slidePrev'), 'click', () => showSlide(slideIndex - 1));
  on(pauseButton, 'click', () => setPlaying(!isPlaying));
  on($('#slideFullscreen'), 'click', async () => {
    try {
      if (fullscreenElement()) {
        fullscreenSwitchIntent = true;
        await exitFullscreen();
      } else {
        fullscreenSwitchIntent = false;
        if (!await enterFullscreen(root)) notify('La pantalla completa no está disponible en este navegador.');
      }
    } catch { notify('La pantalla completa no está disponible aquí.'); }
  });
  const syncFullscreen = () => {
    // Escape para salir de pantalla completa devuelve al boletín normal.
    if (!fullscreenElement() && hadFullscreen && isPresenting) {
      if (fullscreenSwitchIntent) {
        fullscreenSwitchIntent = false;
        hadFullscreen = false;
      } else {
        exitPresentation({ keepFullscreen: true });
      }
    } else if (fullscreenElement() && isPresenting) hadFullscreen = true;
  };
  on(document, 'fullscreenchange', syncFullscreen);
  on(document, 'webkitfullscreenchange', syncFullscreen);
  function handleKeyboard(event) {
    const tag = event.target && event.target.tagName;
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) || event.target?.isContentEditable) return;
    // El espacio y las flechas conservan los controles nativos del reproductor.
    if (tag === 'VIDEO' && event.key !== 'Escape') return;
    if (!isPresenting) {
      if (event.key.length === 1 && /^[a-z]$/i.test(event.key)) {
        secretBuffer = (secretBuffer + event.key.toLowerCase()).slice(-5);
        if (secretBuffer === 'alejo') {
          launchButton.hidden = false;
          notify('✳ Modo pantalla disponible. ¡Listo para presentar!');
          secretBuffer = '';
        }
      } else if (event.key.length === 1 && !/\s/.test(event.key)) {
        secretBuffer = '';
      }
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'PageDown') {
      event.preventDefault(); showSlide(slideIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault(); showSlide(slideIndex - 1);
    } else if (event.code === 'Space') {
      event.preventDefault(); setPlaying(!isPlaying);
    } else if (event.key === 'Escape') {
      event.preventDefault(); exitPresentation();
    } else if (event.key.toLowerCase() === 'f') {
      event.preventDefault(); $('#slideFullscreen').click();
    }
  }
  on(document, 'keydown', handleKeyboard);

  // Los enlaces internos también pueden cambiar de slide durante la proyección.
  $$('a[href^="#"]').forEach(anchor => {
    on(anchor, 'click', event => {
      if (!isPresenting) return;
      const targetIndex = scenes.findIndex(scene => '#' + scene.id === anchor.hash);
      if (targetIndex !== -1) {
        event.preventDefault();
        showSlide(targetIndex);
      }
    });
  });
  // En móviles: swipe horizontal solo en modo presentación, sin bloquear scroll vertical.
  let initialTouch = null;
  on($('#pageMain'), 'touchstart', event => {
    if (!isPresenting || !event.changedTouches.length) return;
    if (event.target.closest('video, button, a')) { initialTouch = null; return; }
    initialTouch = { x: event.changedTouches[0].clientX, y: event.changedTouches[0].clientY };
    autoPanEnabled = false;
  }, { passive: true });
  on($('#pageMain'), 'touchend', event => {
    if (!isPresenting || !initialTouch || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - initialTouch.x;
    const dy = event.changedTouches[0].clientY - initialTouch.y;
    if (Math.abs(dx) > 85 && Math.abs(dx) > Math.abs(dy) * 1.7) {
      showSlide(slideIndex + (dx < 0 ? 1 : -1));
    }
    initialTouch = null;
  }, { passive: true });

  on(document, 'visibilitychange', () => { lastFrameTime = performance.now(); });
  scenes.forEach(scene => on(scene, 'wheel', () => { if (isPresenting) autoPanEnabled = false; }, { passive: true }));
  function frame(now) {
    const delta = Math.max(0, now - lastFrameTime);
    lastFrameTime = now;
    if (isPresenting && isPlaying && !document.hidden) {
      elapsed += Math.min(delta, 5000);
      const scene = scenes[slideIndex];
      const sceneVideos = localVideoRecords.filter(record => record.scene === scene && !record.failed);
      const waitingForVideo = sceneVideos.some(record => !record.video.ended);
      if (!waitingForVideo && (elapsed >= timeSettings.slideDuration ||
          (scene.hasAttribute('data-wait-for-video') && sceneVideos.length > 0))) showSlide(slideIndex + 1);
    }
    if (isPresenting) {
      const videoRecord = localVideoRecords.find(record => record.scene === scenes[slideIndex] && !record.failed);
      const videoDuration = videoRecord?.video.duration;
      const fractionComplete = videoRecord
        ? (Number.isFinite(videoDuration) && videoDuration > 0 ? videoRecord.video.currentTime / videoDuration : 0)
        : elapsed / timeSettings.slideDuration;
      progressEl.style.width = `${Math.min(100, fractionComplete * 100)}%`;
      // Un televisor muestra todas las tarjetas de una vez. En pantallas pequeñas,
      // desplaza lentamente el contenido alto durante el tiempo de la diapositiva.
      if (isPlaying && autoPanEnabled && !document.hidden) {
        const scene = scenes[slideIndex];
        const overflow = Math.max(0, scene.scrollHeight - scene.clientHeight);
        if (overflow > 16) {
          const fraction = Math.max(0, Math.min(1, (elapsed / timeSettings.slideDuration - .08) / .83));
          scene.scrollTop = overflow * fraction;
        }
      }
    }
    nextFrame(frame);
  }
  updateCounter();
  nextFrame(frame);
  return () => {
    disposed = true;
    controller.abort();
    timers.forEach((id) => window.clearTimeout(id));
    intervals.forEach((id) => window.clearInterval(id));
    frames.forEach((id) => window.cancelAnimationFrame(id));
    observers.forEach((observer) => observer.disconnect());
    localVideoRecords.forEach((record) => {
      record.playAttempt++;
      record.video.pause();
    });
    if (fullscreenElement() === root) exitFullscreen().catch(() => {});
    root.classList.remove('presentation-mode', 'video-immersive', 'video-controls-visible');
    scenes.forEach((scene) => {
      scene.classList.remove('is-active');
      scene.removeAttribute('aria-hidden');
      scene.inert = false;
    });
    $('.birthday-confetti-layer').replaceChildren();
    $('#slideDots').replaceChildren();
    sectionSelect.replaceChildren();
    $$('.confetti, .party-emoji, .party-spark, .date-today-badge').forEach((node) => node.remove());
    deck.hidden = true;
    dotsRoot.hidden = true;
    launchButton.hidden = true;
    toast.classList.remove('visible');
  };
}
