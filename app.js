// Конфиг воронки — легко менять дату старта, ссылки и цены
const LANDING_CONFIG = {
  launchDateLabel: "Старт практикума 20 декабря",
  telegramChannelUrl: "https://t.me/enot_vacancies_placeholder",
  paymentProviderNote: "платёжный шлюз с рассрочкой",
  tariffs: {
    solo: {
      name: "Самостоятельный",
      price: "2 990 ₽",
      summary: "Доступ к платформе на 30 дней · Рабочая тетрадь «Код карьеры» (4 этапа) + 4 бонусных онлайн-инструмента к этапам."
    },
    ai: {
      name: "С ИИ-скиллами",
      price: "5 990 ₽",
      summary: "Доступ к платформе на 90 дней · Всё из базового + пакет ИИ-скиллов для твоего агента + 1 мес. «Енот Pro»."
    },
    max: {
      name: "Полный фарш",
      price: "14 990 ₽",
      summary: "Доступ к платформе на 365 дней · Всё из «С ИИ-скиллами» + чат поддержки с HR-профи + личный разбор от HR + блок «Первые 90 дней» + канал «Папоротник» + 3 мес. «Енот Pro»."
    }
  }
};

// Дата старта из конфига
const launchDateEl = document.getElementById("launchDateText");
if (launchDateEl) launchDateEl.textContent = LANDING_CONFIG.launchDateLabel;

// Живой 24-часовой таймер для бонуса
const timerEl = document.getElementById("countdownTimer");
if (timerEl) {
  let secondsLeft = 23 * 3600 + 59 * 60 + 48;
  const tick = () => {
    const h = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
    const m = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
    const s = String(secondsLeft % 60).padStart(2, "0");
    timerEl.textContent = `${h}:${m}:${s}`;
    if (secondsLeft > 0) secondsLeft -= 1;
  };
  tick();
  setInterval(tick, 1000);
}

// Модалки и выбор тарифа
let activeTariffKey = "ai";
const orderModal = document.getElementById("orderModal");
const modalSummary = document.getElementById("modalSummary");
const modalSubmitBtn = document.getElementById("modalSubmitBtn");
const orderForm = document.getElementById("orderForm");
const orderStatus = document.getElementById("orderStatus");

const infoModal = document.getElementById("infoModal");
const infoModalEyebrow = document.getElementById("infoModalEyebrow");
const infoModalTitle = document.getElementById("infoModalTitle");
const infoModalText = document.getElementById("infoModalText");

function selectTariff(key) {
  const tariff = LANDING_CONFIG.tariffs[key] || LANDING_CONFIG.tariffs.ai;
  activeTariffKey = key;
  document.querySelectorAll("[data-select-tariff]").forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.selectTariff === key);
  });
  modalSummary.textContent = tariff.summary;
  modalSubmitBtn.textContent = `Оплатить ${tariff.price} (или рассрочка)`;
}

function openModal(el) {
  el.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  orderModal.hidden = true;
  infoModal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-open-checkout]").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectTariff(btn.dataset.openCheckout || "ai");
    orderStatus.hidden = true;
    orderForm.hidden = false;
    orderForm.reset();
    openModal(orderModal);
  });
});

document.querySelectorAll("[data-select-tariff]").forEach((tab) => {
  tab.addEventListener("click", () => selectTariff(tab.dataset.selectTariff));
});

orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(orderForm);
  const name = data.get("name");
  const tariff = LANDING_CONFIG.tariffs[activeTariffKey];
  orderForm.hidden = true;
  orderStatus.hidden = false;
  orderStatus.textContent = `Готово, ${name}! В боевой версии открывается ${LANDING_CONFIG.paymentProviderNote} на тариф «${tariff.name}» (${tariff.price}), а после оплаты приходит доступ в личный кабинет.`;
});

document.getElementById("footerTgLink").addEventListener("click", (e) => {
  e.preventDefault();
  infoModalEyebrow.textContent = "Telegram-канал";
  infoModalTitle.textContent = "Бесплатный канал «Енот»";
  infoModalText.textContent = `Сюда подставим боевую ссылку на канал (${LANDING_CONFIG.telegramChannelUrl}).`;
  openModal(infoModal);
});

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeAllModals);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

// Переключатель дизайнов: Иван (Шалфей) и Катя (Слива)
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.setTheme === theme);
  });
  try {
    localStorage.setItem("enot_dual_theme", theme);
  } catch (_) {}
}

document.querySelectorAll("[data-set-theme]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
});

try {
  const saved = localStorage.getItem("enot_dual_theme");
  if (saved && ["ivan", "katya"].includes(saved)) {
    applyTheme(saved);
  }
} catch (_) {}
