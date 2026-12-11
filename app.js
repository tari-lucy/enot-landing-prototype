// Конфиг прототипа v2 — легко клонировать под разных авторов (партнёр / Катя)
const LANDING_CONFIG = {
  brandName: "Енот",
  telegramChannelUrl: "https://t.me/enot_vacancies_placeholder",
  freeLessonBotUrl: "https://t.me/enot_bot_placeholder",
  paymentProviderNote: "платёжный шлюз (Т-Банк / Альфа-Банк / Продамус)",
  tariffs: {
    solo: {
      name: "Самостоятельный",
      price: "2 990 ₽",
      summary: "Рабочая тетрадь от HR (3 шага) + чек-лист резюме + 4 сопроводительных письма + гайд по ИИ-скринингу."
    },
    ai: {
      name: "С ИИ-скиллами",
      price: "5 990 ₽",
      summary: "Всё из базового + пакет ИИ-скиллов для подключения к твоему агенту (резюме, письма, собесы) + 1 месяц «Енот Pro»."
    },
    max: {
      name: "Полный фарш",
      price: "14 990 ₽",
      summary: "Всё из «С ИИ-скиллами» + личный разбор резюме от HR + 3 месяца «Енот Pro» + закрытый чат."
    }
  }
};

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
  modalSubmitBtn.textContent = `Оплатить ${tariff.price}`;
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
    const key = btn.dataset.openCheckout || "ai";
    selectTariff(key);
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
  orderStatus.textContent = `Готово, ${name}! В боевой версии открывается ${LANDING_CONFIG.paymentProviderNote} на тариф «${tariff.name}» (${tariff.price}), а после оплаты сразу приходит доступ в Telegram.`;
});

document.getElementById("openVideoBtn").addEventListener("click", () => {
  infoModalEyebrow.textContent = "Видео-обзор";
  infoModalTitle.textContent = "Экскурсия по рабочей тетради и ИИ";
  infoModalText.textContent =
    "Сюда вставляется 2–3 минутный ролик (MP4 / Kinescope / Rutube), где вы показываете рабочую тетрадь и как подключаются ИИ-скиллы к агенту.";
  openModal(infoModal);
});

document.getElementById("openFreeLessonBtn").addEventListener("click", () => {
  infoModalEyebrow.textContent = "Бесплатный урок";
  infoModalTitle.textContent = "Переход в Telegram-бот «Енот»";
  infoModalText.textContent =
    `В боевой версии эта кнопка сразу ведёт в бота (${LANDING_CONFIG.freeLessonBotUrl}) за бесплатным уроком, гайдом по ИИ-скринингу и доступом в бесплатный канал «Енот».`;
  openModal(infoModal);
});

document.getElementById("footerTgLink").addEventListener("click", (e) => {
  e.preventDefault();
  infoModalEyebrow.textContent = "Telegram-канал";
  infoModalTitle.textContent = "Бесплатный канал «Енот»";
  infoModalText.textContent = `Сюда подставим боевую ссылку на бесплатный канал (${LANDING_CONFIG.telegramChannelUrl}).`;
  openModal(infoModal);
});

const askSupportBtn = document.getElementById("askSupportBtn");
if (askSupportBtn) {
  askSupportBtn.addEventListener("click", () => {
    infoModalEyebrow.textContent = "Поддержка в Telegram";
    infoModalTitle.textContent = "Напиши нам напрямую";
    infoModalText.textContent =
      "Сюда подставим ссылку на личку или аккаунт поддержки в Telegram, чтобы человек мог задать вопрос по тарифам или своей ситуации.";
    openModal(infoModal);
  });
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeAllModals);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAllModals();
});

// Временный переключатель 3 палитр для живой оценки
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelectorAll("[data-set-theme]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.setTheme === theme);
  });
  try {
    localStorage.setItem("enot_preview_theme", theme);
  } catch (_) {}
}

document.querySelectorAll("[data-set-theme]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.setTheme));
});

try {
  const savedTheme = localStorage.getItem("enot_preview_theme");
  if (savedTheme && ["coral", "mint", "terracotta"].includes(savedTheme)) {
    applyTheme(savedTheme);
  }
} catch (_) {}
