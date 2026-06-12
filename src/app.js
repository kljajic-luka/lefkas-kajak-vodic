const LUKA_PHONE = "+381606533303";

const BASE_LOCATION = {
  name: "Kalamitsi — baza",
  coordinates: {
    lat: 38.756203,
    lng: 20.603172
  },
  description: "Smeštaj / početna tačka."
};

const TOUR_DAYS = {
  day1: {
    shortTitle: "Dan 1 — Porto Katsiki",
    title: "Dan 1 — Porto Katsiki i divlje uvale",
    description:
      "Najfotogeničniji dan. Bele litice, tirkizna voda i male uvale koje se najbolje vide sa mora.",
    launch: {
      name: "Porto Katsiki parking / početak",
      coordinates: {
        lat: 38.6008,
        lng: 20.5475
      }
    },
    mainTarget: {
      name: "Severne uvale kod Porto Katsikija",
      coordinates: {
        lat: 38.606,
        lng: 20.5485
      }
    },
    otherPoints: [],
    checklist: [
      "Kreni rano, idealno pre gužve.",
      "Parkiraj kod Porto Katsikija.",
      "Prvo proveri talase i vetar.",
      "Ako je more mirno, veslaj severno uz obalu.",
      "Ne udaljavaj se mnogo od obale."
    ],
    safety: "Samo po mirnom moru. Izbegavati ako duva zapadni vetar."
  },
  day2: {
    shortTitle: "Dan 2 — Mikros Gialos i Plave pećine",
    title: "Dan 2 — Mikros Gialos i Plave pećine",
    description:
      "Najbezbedniji i najopušteniji dan za kajak. Dobra opcija ako želiš mirniju turu.",
    launch: {
      name: "Mikros Gialos — početak",
      coordinates: {
        lat: 38.6329,
        lng: 20.6919
      }
    },
    mainTarget: {
      name: "Plave pećine / Blue Caves zona",
      coordinates: {
        lat: 38.6205,
        lng: 20.703
      }
    },
    otherPoints: [],
    checklist: [
      "Dođi do Mikros Gialosa.",
      "Spusti kajak sa plaže.",
      "Veslaj lagano prema pećinama.",
      "Pravi pauze u malim uvalama.",
      "Vrati se istim putem."
    ],
    safety: "Ovo je najmirnija opcija, ali i dalje proveri vetar i talase."
  },
  day3: {
    shortTitle: "Dan 3 — Egremni",
    title: "Dan 3 — Egremni litice",
    description:
      "Dramatične litice i divlji deo Lefkade. Ovo raditi samo ako su uslovi odlični.",
    launch: {
      name: "Egremni parking / pristup",
      coordinates: {
        lat: 38.5738,
        lng: 20.5465
      }
    },
    mainTarget: {
      name: "Južne pećine kod Egremnija",
      coordinates: {
        lat: 38.565,
        lng: 20.549
      }
    },
    otherPoints: [],
    checklist: [
      "Proveri da li je pristup plaži otvoren i bezbedan.",
      "Proveri vetar pre polaska.",
      "Ne idi sam ako more nije potpuno mirno.",
      "Drži se blizu obale.",
      "Ako ima talasa, odustani i idi na mirniju plažu."
    ],
    safety: "Napredniji dan. Ne ići po talasima, vetru ili ako postoji bilo kakva sumnja."
  },
  day4: {
    shortTitle: "Dan 4 — Meganisi",
    title: "Dan 4 — Meganisi i Papanikolis pećina",
    description:
      "Najlepši celodnevni izlet. Kombinacija vožnje, trajekta, mirnijih uvala i velike morske pećine.",
    launch: {
      name: "Nidri — polazak za Meganisi",
      coordinates: {
        lat: 38.7076,
        lng: 20.7117
      }
    },
    mainTarget: {
      name: "Papanikolis pećina",
      coordinates: {
        lat: 38.625,
        lng: 20.771
      }
    },
    otherPoints: [
      {
        name: "Atherinos zaliv",
        coordinates: {
          lat: 38.671,
          lng: 20.779
        }
      },
      {
        name: "Ambelakia zaliv",
        coordinates: {
          lat: 38.65,
          lng: 20.775
        }
      },
      {
        name: "Fanari plaža",
        coordinates: {
          lat: 38.64,
          lng: 20.786
        }
      }
    ],
    checklist: [
      "Vozi do Nidrija.",
      "Proveri trajekt za Meganisi.",
      "Na Meganisi strani biraj mirnu uvalu za polazak.",
      "Obiđi Papanikolis pećinu samo ako su uslovi mirni.",
      "Planiraj povratak pre mraka."
    ],
    safety: "Proveri trajekt, vreme i vetar. Ne ulazi duboko u pećinu ako ima talasa."
  }
};

const daysContainer = document.querySelector("#dani");
const daySelect = document.querySelector("#day-select");
const printButton = document.querySelector("#print-guide");
const callLukaButton = document.querySelector("#call-luka");
const baseCard = document.querySelector("#base-card");
const baseMapsLink = document.querySelector("#base-maps-link");

function formatCoordinates(coordinates) {
  return `${coordinates.lat.toFixed(6)}, ${coordinates.lng.toFixed(6)}`;
}

function mapsDirectionsUrl(coordinates) {
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}&travelmode=driving`;
}

function mapsSearchUrl(coordinates) {
  return `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;
}

function pointTemplate(point, actionLabel = "Otvori cilj na mapi") {
  const coordinates = formatCoordinates(point.coordinates);
  return `
    <article class="point">
      <div>
        <p class="point__title">${point.name}</p>
      </div>
      <div class="coordinate-box" data-copy-group>
        <span class="coordinate-label">Koordinate</span>
        <code>${coordinates}</code>
        <a
          class="button button--secondary"
          href="${mapsSearchUrl(point.coordinates)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${actionLabel}: ${point.name}"
        >
          ${actionLabel}
        </a>
        <button class="button button--small" type="button" data-copy="${coordinates}">
          Kopiraj koordinate
        </button>
        <span class="copy-message" role="status" aria-live="polite"></span>
      </div>
    </article>
  `;
}

function renderBase() {
  const coordinates = formatCoordinates(BASE_LOCATION.coordinates);
  baseMapsLink.href = mapsDirectionsUrl(BASE_LOCATION.coordinates);
  baseMapsLink.setAttribute("aria-label", `Otvori Google Maps do mesta: ${BASE_LOCATION.name}`);

  baseCard.innerHTML = `
    <div>
      <p class="section-kicker">Baza</p>
      <h2 id="base-title">${BASE_LOCATION.name}</h2>
      <p>${BASE_LOCATION.description}</p>
    </div>
    <div class="coordinate-box" data-copy-group>
      <span class="coordinate-label">Koordinate</span>
      <code>${coordinates}</code>
      <button class="button button--small" type="button" data-copy="${coordinates}">
        Kopiraj koordinate
      </button>
      <span class="copy-message" role="status" aria-live="polite"></span>
    </div>
  `;
}

function dayTemplate(dayKey, day) {
  const points = [
    {
      ...day.launch,
      actionLabel: "Otvori početak na mapi"
    },
    {
      ...day.mainTarget,
      actionLabel: "Otvori cilj na mapi"
    },
    ...day.otherPoints.map((point) => ({
      ...point,
      actionLabel: "Otvori cilj na mapi"
    }))
  ];

  return `
    <article class="day-card" id="${dayKey}">
      <button
        class="day-card__summary"
        type="button"
        aria-expanded="false"
        aria-controls="${dayKey}-content"
      >
        <span>
          <span class="day-card__title">${day.title}</span>
          <span class="day-card__hint">Dodirni za plan, mapu i koordinate.</span>
        </span>
        <span class="day-card__icon" aria-hidden="true">+</span>
      </button>

      <div class="day-card__content" id="${dayKey}-content">
        <div class="content-block">
          <h4>Kratak opis dana</h4>
          <p class="description">${day.description}</p>
        </div>

        <div class="action-grid">
          <a
            class="button button--primary"
            href="${mapsDirectionsUrl(day.launch.coordinates)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kreni autom do mesta: ${day.launch.name}"
          >
            Kreni autom
          </a>
          <a
            class="button button--secondary"
            href="${mapsSearchUrl(day.mainTarget.coordinates)}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Otvori cilj na mapi: ${day.mainTarget.name}"
          >
            Otvori cilj na mapi
          </a>
        </div>

        <div class="content-block">
          <h4>Šta da uradiš</h4>
          <ul class="checklist">
            ${day.checklist.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>

        <div class="content-block">
          <h4>Bezbednost</h4>
          <p class="safety-warning">${day.safety}</p>
        </div>

        <div class="content-block">
          <h4>Mape i koordinate</h4>
          <div class="points">
            ${points.map((point) => pointTemplate(point, point.actionLabel)).join("")}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderDaySelect() {
  Object.entries(TOUR_DAYS).forEach(([dayKey, day]) => {
    const option = document.createElement("option");
    option.value = dayKey;
    option.textContent = day.shortTitle;
    daySelect.append(option);
  });
}

function renderDays() {
  daysContainer.innerHTML = Object.entries(TOUR_DAYS)
    .map(([dayKey, day]) => dayTemplate(dayKey, day))
    .join("");
}

function toggleDay(card, shouldOpen) {
  const summary = card.querySelector(".day-card__summary");
  const icon = card.querySelector(".day-card__icon");
  card.classList.toggle("is-open", shouldOpen);
  summary.setAttribute("aria-expanded", String(shouldOpen));
  icon.textContent = shouldOpen ? "−" : "+";
}

function openSelectedDay(dayKey) {
  const card = document.getElementById(dayKey);
  if (!card) {
    return;
  }

  document.querySelectorAll(".day-card").forEach((dayCard) => {
    toggleDay(dayCard, dayCard === card);
  });

  card.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

async function copyText(text, group) {
  try {
    if (!navigator.clipboard) {
      throw new Error("Clipboard API nije dostupan.");
    }

    await navigator.clipboard.writeText(text);
    showCopyMessage(group, "Kopirano!");
  } catch {
    const copied = copyWithTextarea(text);
    showCopyMessage(group, copied ? "Kopirano!" : "Nije kopirano.");
  }
}

function copyWithTextarea(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  textArea.style.left = "0";
  textArea.style.top = "0";
  textArea.style.width = "1px";
  textArea.style.height = "1px";
  textArea.style.opacity = "0";
  textArea.style.fontSize = "16px";
  document.body.append(textArea);
  textArea.focus({ preventScroll: true });
  textArea.select();
  textArea.setSelectionRange(0, textArea.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    textArea.remove();
  }

  return copied;
}

function showCopyMessage(group, message) {
  const messageBox = group.querySelector(".copy-message");
  messageBox.textContent = message;

  window.setTimeout(() => {
    messageBox.textContent = "";
  }, 1800);
}

function bindEvents() {
  daysContainer.addEventListener("click", (event) => {
    const summary = event.target.closest(".day-card__summary");
    if (!summary) {
      return;
    }

    const card = summary.closest(".day-card");
    toggleDay(card, !card.classList.contains("is-open"));
  });

  document.body.addEventListener("click", (event) => {
    const copyButton = event.target.closest("[data-copy]");
    if (!copyButton) {
      return;
    }

    const group = copyButton.closest("[data-copy-group]");
    copyText(copyButton.dataset.copy, group);
  });

  daySelect.addEventListener("change", (event) => {
    if (event.target.value) {
      openSelectedDay(event.target.value);
    }
  });

  printButton.addEventListener("click", () => window.print());
}

function registerServiceWorker() {
  const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);

  if ("serviceWorker" in navigator && !isLocalHost) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/service-worker.js");
    });
  }
}

function init() {
  callLukaButton.href = `tel:${LUKA_PHONE}`;
  renderBase();
  renderDaySelect();
  renderDays();
  bindEvents();
  registerServiceWorker();

  const firstDay = document.querySelector(".day-card");
  if (firstDay) {
    toggleDay(firstDay, true);
  }
}

init();

// Za dodavanje nove stanice:
// 1. Otvori TOUR_DAYS i izaberi dan.
// 2. Dodaj novi objekat u otherPoints sa name i coordinates.
// 3. Ako dodaješ novi dan, kopiraj postojeći day blok i promeni podatke.
