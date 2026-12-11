// Personaliza estos mensajes para convertir el calendario en un regalo único.
const surprises = [
  "Bienvenida a este primer detallito de nuestro viaje juntos! Vale por un besito, para canjear cuando quieras 🥰.",
  "Hoy toca reencontrarnos con los tios 😮.",
  "Recuerdo que estabas muy burneada ese día y se que tambien lo estas ahora, pero tu puedes hacerlo, tienes mucha fuerza mi amor ❤️.",
  "Ya queda menos para estarte cuidando como quiero hacerlo mmuak 🥰 (Vale por un besito en la frente).",
  "Que ganas de cocinar juntos denuevo no? Pero ahora mismo solo quiero cocinarte (Vale por cocinarte un platillo rico).",
  "Adoro tus caras y me enamora tu nariz 😜 (Vale por una foto mia copiandote la pose).",
  "Realmente me encantó ver tu sonrisa y alegria al recibirlas, eres un sol (Vale por unas flores 🌻).",
  "Felicidades por haber entregado mi amor! 🎉 ¿Sabes donde mas puedes construir? 👉👈 (Vale por jugar Minecraft).",
  "Hoy simplemente quiero decir que seguramente asi se verán nuestros outfit llegando allá DFSDFDSFDSFDS que calor",
  "Estos días ando nostalgico, asi que te invito a recordar junto a mi como comenzó nuestro Kdrama 💚.",
  "La distancia solo me hace añorar más tu abrazo ❤️ (vale por un dedo en el hombligo 👉).",
  "Te acuerdas que le tocamos los cocos a un toro? DFSDSFDSAAF 🐂 (Vale a largo plazo par volver a Osorno 🐄). PD: Feliz Tambo por cierto, disfruta mi amor <3",
  "Adoro tu forma de ser, es única y siempre me vuelves loco en todo sentido, nunca me faltan las risas contigo.",
  "Mi alma resuena con tu sonrisa y tus alegrias... realmente me llenan (Vale por un bubble tea 🥰).",
  "Las llamadas son una forma de mantenernos conectados, adoro acompañarte en cada momento, pero tenemos algo pendiente 👀 (Vale por cocinar juntos en llamada).",
  "Te amo con todo mi corazón, asi tal cual (Vale por un mote con huesillo).",
  "Eres una persona increíble y me haces muy feliz (aunque ese día me dio miedo que me pegaras con el uslero FDSFDASAFDS broma).",
  "Debo decir que me siento inmensamente agradecido por darme tus tiempos incluso cuando no los tienes, reina de mi corazón.",
  "Vale por una cerveza rica en compañia de tu pololo que te ama MUAKKK.",
  "Nunca olvidaré como discriminaste a ese chico venezolano DSFDSAFADSAFDSAF naaa, santiago a tu lado fue de los mejores viajes de mi vida (Vale por un masaje 🙌).",
  "Y que manera de hacerme reir con un CHICHARRON DFGDFGDFSGFDSGFSD te amo 💚.",
  "Cada vez que te veo, no puedo evitar pensar que eres el amor de mi vida ❤️.",
  "No le ponemos tanto, pero si que hay ganas de bailar juntos mi vida (Vale por una noche de baile solitos 👀🥰).",
  "¡Ya casi es Navidad! ¿Te acuerdas de la primera vez que nos despedimos? Tu regalito te espera ya casi, como mi corazón ya espera volver a verte💜. PDT: Ya quiero que tengamos nuestro propio hogar juntos 💚.",
  "¡Feliz Navidad! El mayor regalo es tenerte a mi lado y saber que ya SOLO FALTAN 12 DÍAS para ver denuevo tu carita hermosa. Mitz temoa no Yolotl 💜💚 (Vale por un beso largo y una foto juntos en el AICM)",
  "Llegamos al final de este maravilloso viaje juntos y ¿ya es 26?😮. Felices 8 meses mi corazón y muchas gracias por aparecer en mi vida, nunca imagine que el amor podria llegar a ser tan lindo como lo es a tu lado 💜."
];

// Agrega aquí audios opcionales; las rutas son relativas a index.html.
const surpriseAudios = {
  1: "audios/1 de diciembre .mp3",
  2: "audios/2 de diciembre.mp3",
  3: "audios/3 de diciembre.mp3",
  4: "audios/4 de diciembre.mp3",
  5: "audios/5 de diciembre.mp3",
  6: "audios/6 de diciembre.mp3",
  7: "audios/7 de diciembre.mp3",
  8: "audios/8 de diciembre.mp3",
  9: "audios/9 de diciembre.mp3",
  10: "audios/10 de diciembre.mp3",
  11: "audios/11 de diciembre.mp3",
  12: "audios/12 de diciembre.mp3",
  13: "audios/13 de diciembre.mp3",
  14: "audios/14 de diciembre.mp3",
  15: "audios/15 de diciembre.mp3",
  16: "audios/16 de diciembre.mp3",
  17: "audios/17 de diciembre .mp3",
  18: "audios/18 de diciembre.mp3",
  19: "audios/19 de diciembre.mp3",
  20: "audios/20 de diciembre.mp3",
  21: "audios/21 de diciembre.mp3",
  22: "audios/22 de diciembre.mp3",
  23: "audios/23 de diciembre.mp3",
  24: "audios/24 diciembre .mp3",
  25: "audios/25 diciembre .mp3",
  26: "audios/26 de diciembre .mp3",
};

// Agrega aquí fotos opcionales; incluye un texto alternativo para cada imagen.
const surprisePhotos = {
  1: { src: "fotos/1 diciembre.jpg", alt: "Foto de fotos nuestra" },
  2: { src: "fotos/2 diciembre.jpg", alt: "Foto con caballeros" },
  3: { src: "fotos/3 diciembre.jpg", alt: "Foto fin semestre" },
  4: { src: "fotos/4 diciembre.jpg", alt: "Foto fin semestre zzz" },
  5: { src: "fotos/5 diciembre.jpg", alt: "Foto sopita" },
  6: { src: "fotos/6 diciembre.jpg", alt: "Foto nariz" },
  7: { src: "fotos/7 diciembre.jpg", alt: "Foto flores" },
  8: { src: "fotos/8 diciembre.jpg", alt: "Foto minecraft" },
  9: { src: "fotos/9 diciembre.jpg", alt: "Foto frio calor" },
  10: { src: "fotos/10 diciembre.jpg", alt: "Foto chat jazz" },
  11: { src: "fotos/11 diciembre.jpg", alt: "Foto cama" },
  12: { src: "fotos/12 diciembre.jpg", alt: "Foto bola de toro" },
  13: { src: "fotos/13 diciembre.jpg", alt: "Foto franchute" },
  14: { src: "fotos/14 diciembre.jpg", alt: "Foto booble tea" },
  15: { src: "fotos/15 diciembre.jpg", alt: "Foto llamada" },
  16: { src: "fotos/16 diciembre.jpg", alt: "Foto mote" },
  17: { src: "fotos/17 diciembre.jpg", alt: "Foto uslero" },
  18: { src: "fotos/18 diciembre.jpg", alt: "Foto evento conearm" },
  19: { src: "fotos/19 diciembre.jpg", alt: "Foto cerveza" },
  20: { src: "fotos/20 diciembre.jpg", alt: "Foto santiago" },
  21: { src: "fotos/21 diciembre.jpg", alt: "Foto chicharron" },
  22: { src: "fotos/22 diciembre.jpg", alt: "Foto aji" },
  23: { src: "fotos/23 diciembre.jpg", alt: "Foto baile" },
  24: { src: "fotos/24 diciembre.jpg", alt: "Foto 1ra depedida" },
  25: { src: "fotos/25 diciembre.jpg", alt: "Foto picarones" },
  26: { src: "fotos/26 diciembre.jpg", alt: "Foto ultima despedida" },
};

const calendarYear = 2026;
const decemberMonthIndex = 11;
const weekdayNames = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

const calendarGrid = document.querySelector("#calendar-grid");
const giftDialog = document.querySelector("#gift-dialog");
const giftDay = document.querySelector("#gift-day");
const giftMessage = document.querySelector("#gift-message");
const giftPhoto = document.querySelector("#gift-photo");
const giftPhotoError = document.querySelector("#gift-photo-error");
const giftAudio = document.querySelector("#gift-audio");
const giftAudioError = document.querySelector("#gift-audio-error");
const lockedAudio = document.querySelector("#locked-audio");
const closeDialogButton = document.querySelector("#close-dialog");
const progressCount = document.querySelector("#progress-count");
const progressBar = document.querySelector(".progress__track");
const progressFill = document.querySelector("#progress-fill");
const openedDaysCookie = "advent-calendar-opened-days";
const openedDaysCookieMaxAge = 60 * 60 * 24 * 365;

// Recupera los días descubiertos previamente desde una cookie.
const openedDays = loadOpenedDays();
const pendingClickActions = new WeakSet();
const doorButtons = new Map();
const trailInterval = 180;
let lastTrailTime = -trailInterval;
let activeAudioDay = null;
let activePhotoDay = null;
let tomorrowHintTimeout = null;
let lockedFeedbackActive = false;

function getCookieValue(name) {
  const prefix = `${name}=`;
  const cookie = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(prefix));

  return cookie ? cookie.slice(prefix.length) : null;
}

function clearOpenedDaysCookie() {
  document.cookie = `${openedDaysCookie}=; Max-Age=0; Path=/; SameSite=Lax`;
}

function loadOpenedDays() {
  const cookieValue = getCookieValue(openedDaysCookie);
  if (!cookieValue) {
    return new Set();
  }

  try {
    const storedDays = JSON.parse(decodeURIComponent(cookieValue));
    if (!Array.isArray(storedDays)) {
      throw new TypeError("La cookie de días abiertos no contiene una lista.");
    }

    const validDays = storedDays.filter(
      (day) => Number.isInteger(day) && day >= 1 && day <= surprises.length
    );
    if (validDays.length !== storedDays.length) {
      console.warn("Se ignoraron días inválidos guardados en la cookie.");
    }

    return new Set(validDays);
  } catch (error) {
    console.error("No se pudo leer la cookie de días abiertos.", error);
    clearOpenedDaysCookie();
    return new Set();
  }
}

function saveOpenedDays() {
  const serializedDays = JSON.stringify([...openedDays]);
  document.cookie = `${openedDaysCookie}=${encodeURIComponent(serializedDays)}; Max-Age=${openedDaysCookieMaxAge}; Path=/; SameSite=Lax`;

  if (getCookieValue(openedDaysCookie) !== encodeURIComponent(serializedDays)) {
    console.error("El navegador no permitió guardar el progreso en una cookie.");
  }
}

// Actualiza el contador y la barra de progreso del calendario.
function updateProgress() {
  const openedCount = openedDays.size;
  progressCount.textContent = `${openedCount} de ${surprises.length} sorpresas abiertas`;
  progressFill.style.width = `${(openedCount / surprises.length) * 100}%`;
  progressBar.setAttribute("aria-valuenow", String(openedCount));
  progressBar.setAttribute("aria-valuemax", String(surprises.length));
}

// Calcula el día de la semana usando las fechas de diciembre de 2026.
function getWeekday(day) {
  const date = new Date(Date.UTC(calendarYear, decemberMonthIndex, day));
  return weekdayNames[date.getUTCDay()];
}

function isSurpriseAvailable(day) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const surpriseDate = new Date(calendarYear, decemberMonthIndex, day);
  return surpriseDate <= today;
}

function canOpenSurprise(day) {
  return openedDays.has(day) || isSurpriseAvailable(day);
}

// Marca la fecha de mañana según el reloj local y refresca el aviso al cambiar el día.
function updateTomorrowHints() {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);

  doorButtons.forEach((button, day) => {
    const date = new Date(calendarYear, decemberMonthIndex, day);
    const isTomorrow = !openedDays.has(day)
      && date.getFullYear() === tomorrow.getFullYear()
      && date.getMonth() === tomorrow.getMonth()
      && date.getDate() === tomorrow.getDate();
    const isLocked = !canOpenSurprise(day);
    const weekday = getWeekday(day);
    const hint = button.querySelector(".calendar__door-hint");

    hint.hidden = !isTomorrow;
    button.classList.toggle("has-tomorrow-hint", isTomorrow);
    button.setAttribute(
      "aria-label",
      openedDays.has(day)
        ? `Sorpresa del ${weekday} ${day} de diciembre, ya descubierta`
        : isTomorrow
          ? `Sorpresa del ${weekday} ${day} de diciembre, Abreme mañana 👀`
          : isLocked
            ? `Sorpresa del ${weekday} ${day} de diciembre, bloqueada hasta el ${day} de diciembre`
            : `Abrir sorpresa del ${weekday} ${day} de diciembre`
    );
  });

  window.clearTimeout(tomorrowHintTimeout);
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  tomorrowHintTimeout = window.setTimeout(
    updateTomorrowHints,
    nextMidnight.getTime() - now.getTime() + 50
  );
}

// Muestra el reproductor solo cuando el día tiene un archivo de audio asociado.
function configureSurpriseAudio(day) {
  activeAudioDay = null;
  giftAudio.pause();
  giftAudio.removeAttribute("src");
  giftAudio.load();
  giftAudioError.hidden = true;
  const audioSource = surpriseAudios[day];
  giftAudio.hidden = !audioSource;

  if (!audioSource) {
    return;
  }

  activeAudioDay = day;
  giftAudio.src = audioSource;
  giftAudio.load();
}

// Muestra la foto solo cuando el día tiene una imagen asociada.
function configureSurprisePhoto(day) {
  activePhotoDay = null;
  giftPhoto.hidden = true;
  giftPhoto.removeAttribute("src");
  giftPhoto.alt = "";
  giftPhotoError.hidden = true;

  const photo = surprisePhotos[day];
  if (!photo) {
    return;
  }

  activePhotoDay = day;
  giftPhoto.alt = photo.alt;
  giftPhoto.src = photo.src;
  giftPhoto.hidden = false;
}

// Deja libre el lunes 30 de noviembre para alinear el martes 1 de diciembre.
const previousMonthPlaceholder = document.createElement("div");
previousMonthPlaceholder.className = "calendar__empty-day";
previousMonthPlaceholder.setAttribute("role", "img");
previousMonthPlaceholder.setAttribute("aria-label", "Lunes 30 de noviembre de 2026, sin regalo");
calendarGrid.append(previousMonthPlaceholder);

// Muestra el mensaje correspondiente y marca la ventana como descubierta.
function openSurprise(day, button) {
  if (!canOpenSurprise(day)) {
    showLockedFeedback(button);
    return;
  }

  const weekday = getWeekday(day);
  giftDay.textContent = `${weekday}, ${day} de diciembre`;
  giftMessage.textContent = surprises[day - 1];
  configureSurprisePhoto(day);
  configureSurpriseAudio(day);
  openedDays.add(day);
  saveOpenedDays();
  button.classList.add("is-opened");
  updateTomorrowHints();
  updateProgress();
  giftDialog.showModal();
}

// Informa si un archivo asociado no puede reproducirse o no existe.
giftAudio.addEventListener("error", () => {
  if (activeAudioDay === null) {
    return;
  }

  giftAudioError.hidden = false;
  console.error(`No se pudo cargar el audio de la sorpresa del día ${activeAudioDay}.`, giftAudio.error);
});

// Informa si la foto asociada no existe o no se puede cargar.
giftPhoto.addEventListener("error", () => {
  if (activePhotoDay === null) {
    return;
  }

  giftPhoto.hidden = true;
  giftPhotoError.hidden = false;
  console.error(`No se pudo cargar la foto de la sorpresa del día ${activePhotoDay}.`);
});

lockedAudio.addEventListener("error", () => {
  console.error("No se pudo cargar el audio de las sorpresas bloqueadas.", lockedAudio.error);
});

function showLockedFeedback(button) {
  if (lockedFeedbackActive) {
    return;
  }

  lockedFeedbackActive = true;
  const lockedCross = document.createElement("span");
  lockedCross.className = "calendar__locked-feedback";
  lockedCross.textContent = "×";
  lockedCross.setAttribute("aria-hidden", "true");
  button.append(lockedCross);
  button.setAttribute("aria-busy", "true");

  lockedAudio.currentTime = 0;
  const playback = lockedAudio.play();
  if (playback) {
    playback.catch((error) => {
      console.error("No se pudo reproducir el audio de las sorpresas bloqueadas.", error);
    });
  }

  window.setTimeout(() => {
    lockedCross.remove();
    button.removeAttribute("aria-busy");
    lockedAudio.pause();
    lockedAudio.currentTime = 0;
    lockedFeedbackActive = false;
    updateTomorrowHints();
  }, 5000);
}

// Espera un segundo para que se vea el destello antes de ejecutar la acción.
function runAfterClickSparkle(event, target, action) {
  event.preventDefault();

  if (pendingClickActions.has(target)) {
    return;
  }

  pendingClickActions.add(target);
  target.setAttribute("aria-busy", "true");

  // Los clics de teclado no generan pointerdown; centra el destello en el control.
  if (event.detail === 0) {
    const bounds = target.getBoundingClientRect();
    createSparkles(bounds.left + bounds.width / 5, bounds.top + bounds.height / 5, 14, "click");
  }

  window.setTimeout(() => {
    pendingClickActions.delete(target);
    target.removeAttribute("aria-busy");
    if (lockedFeedbackActive) {
      return;
    }

    action();
  }, 500);
}

// Genera las tarjetas del calendario sin repetir marcado HTML.
surprises.forEach((_, index) => {
  const day = index + 1;
  const weekday = getWeekday(day);
  const button = document.createElement("button");
  const numberLabel = document.createElement("span");
  const tomorrowHint = document.createElement("span");
  button.className = "calendar__door";
  button.type = "button";
  numberLabel.className = "calendar__door-number";
  numberLabel.textContent = String(day);
  tomorrowHint.className = "calendar__door-hint";
  tomorrowHint.textContent = "Abreme mañana👀";
  tomorrowHint.setAttribute("aria-hidden", "true");
  tomorrowHint.hidden = true;
  button.append(numberLabel, tomorrowHint);
  doorButtons.set(day, button);
  button.setAttribute("aria-label", `Abrir sorpresa del ${weekday} ${day} de diciembre`);
  if (openedDays.has(day)) {
    button.classList.add("is-opened");
    button.setAttribute("aria-label", `Sorpresa del ${weekday} ${day} de diciembre, ya descubierta`);
  }
  button.addEventListener("click", (event) => {
    if (lockedFeedbackActive) {
      event.preventDefault();
      return;
    }

    if (!canOpenSurprise(day)) {
      event.preventDefault();
      showLockedFeedback(button);
      return;
    }

    runAfterClickSparkle(event, button, () => openSurprise(day, button));
  });
  calendarGrid.append(button);
});

updateTomorrowHints();

// Muestra el progreso restaurado desde la cookie al cargar el calendario.
updateProgress();

// Gira treinta grados el cursor estrella mientras el mouse está sobre una tarjeta.
calendarGrid.addEventListener("pointerover", (event) => {
  if (event.pointerType === "mouse" && event.target.closest(".calendar__door")) {
    document.body.classList.add("is-over-calendar-door");
  }
});

calendarGrid.addEventListener("pointerout", (event) => {
  if (event.pointerType !== "mouse" || !event.target.closest(".calendar__door")) {
    return;
  }

  const nextTarget = event.relatedTarget;
  if (!nextTarget || !nextTarget.closest || !nextTarget.closest(".calendar__door")) {
    document.body.classList.remove("is-over-calendar-door");
  }
});

// Permite cerrar el regalo con el botón o haciendo clic fuera del diálogo.
closeDialogButton.addEventListener("click", (event) => {
  runAfterClickSparkle(event, closeDialogButton, () => giftDialog.close());
});

giftDialog.addEventListener("click", (event) => {
  if (event.target === giftDialog) {
    runAfterClickSparkle(event, giftDialog, () => giftDialog.close());
  }
});

giftDialog.addEventListener("close", () => giftAudio.pause());

// Crea pequeñas estrellas que se dispersan desde la posición del puntero.
function createSparkles(x, y, amount, effect) {
  for (let index = 0; index < amount; index += 1) {
    const sparkle = document.createElement("span");
    const angle = Math.random() * Math.PI * 3;
    const distance = 45 + Math.random() * 65;
    sparkle.className = `magic-sparkle magic-sparkle--${effect}`;
    sparkle.textContent = Math.random() > 0.5 ? "✦" : "✧";
    sparkle.style.fontSize = `${30 + Math.random() * 18}px`;
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty("--sparkle-x", `${Math.cos(angle) * distance}px`);
    sparkle.style.setProperty("--sparkle-y", `${Math.sin(angle) * distance}px`);
    document.body.append(sparkle);
    sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
  }
}

// En los movimientos del mouse, genera una estela pausada de destellos.
window.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") {
    return;
  }

  const now = performance.now();
  if (now - lastTrailTime > trailInterval) {
    createSparkles(event.clientX, event.clientY, 3, "trail");
    lastTrailTime = now;
  }
});

// Comienza el destello al presionar, tanto con mouse como al tocar la pantalla.
window.addEventListener("pointerdown", (event) => {
  if (!event.isPrimary) {
    return;
  }

  createSparkles(event.clientX, event.clientY, 14, "click");
});
