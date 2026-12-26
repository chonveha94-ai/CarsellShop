const localImg = (fileName) => `./img/${fileName}`;

const model = (name, topSpeed, horsepower, price, info, imagesByColor) => {
  const availableColors = Object.keys(imagesByColor);
  return {
    name,
    topSpeed,
    horsepower,
    price,
    info,
    colors: availableColors,
    images: imagesByColor,
  };
};

const cars = [
  {
    id: "lamborghini",
    name: "Lamborghini",
    category: "BORN TO BE BOLD",
    description:
      "Italian design and unmistakable presence, made for the extraordinary.",
    models: [
      model(
        "Aventador SVJ",
        "350 km/h",
        "759 hp",
        517770,
        "A naturally aspirated V12 with race-bred aerodynamics.",
        {
          Black: localImg("BlackSvj.jpg"),
          White: localImg("WhiteSvj.jpg"),
          Carbon: localImg("CarbonSvj.jpg"),
        },
      ),
      model(
        "Aventador SV",
        "350 km/h",
        "740 hp",
        493069,
        "A lighter, sharper V12 built around the thrill of the drive.",
        {
          Black: localImg("BlackSv.jpg"),
          Carbon: localImg("CarbonSv.jpg"),
        },
      ),
      model(
        "Revuelto",
        "350 km/h",
        "1,001 hp",
        608358,
        "A next-generation V12 flagship with hybrid all-wheel drive.",
        {
          Black: localImg("BlackRevuelto.jpg"),
          White: localImg("WhiteRevuelto.jpg"),
          Carbon: localImg("CarbonRevuelto.jpg"),
        },
      ),
      model(
        "Veneno",
        "355 km/h",
        "740 hp",
        4500000,
        "A rare sculptural V12 hypercar focused on pure aerodynamics.",
        {
          White: localImg("WhiteVeneno.jpg"),
        },
      ),
    ],
  },
  {
    id: "bugatti",
    name: "Bugatti",
    category: "THE ART OF THE IMPOSSIBLE",
    description: "Extraordinary craftsmanship for the few roads worthy of it.",
    models: [
      model(
        "Divo",
        "380 km/h",
        "1,479 hp",
        5800000,
        "A corner-focused interpretation of the legendary Bugatti hypercar.",
        {
          Black: localImg("BlackDivo.jpg"),
          White: localImg("WhiteDivo.jpg"),
          Carbon: localImg("CarbonDivo.jpg"),
        },
      ),
      model(
        "Chiron",
        "420 km/h",
        "1,479 hp",
        3000000,
        "Quad-turbocharged W16 power meets grand touring refinement.",
        {
          Black: localImg("BlackChiron.jpg"),
          White: localImg("WhiteChiron.jpg"),
          Carbon: localImg("CarbonChiron.jpg"),
        },
      ),
      model(
        "La Voiture Noire",
        "420 km/h",
        "1,479 hp",
        18900000,
        "A one-off tribute to the marque's most elusive creation.",
        {
          Black: localImg("BlackLa_Voiture_Noire.jpg"),
        },
      ),
      // Note: Centodieci, Bolide, Mistral, Brouillard don't have separate files visible in `img` yet;
      // update their filenames once you add them to `./img/`.
      model(
        "Centodieci",
        "380 km/h",
        "1,578 hp",
        9000000,
        "A limited-edition homage to the EB110 and its iconic silhouette.",
        {
          White: localImg("WhiteCentodieci.jpg"),
        },
      ),
      model(
        "Bolide",
        "380 km/h",
        "1,578 hp",
        4600000,
        "An uncompromising track machine engineered around the W16.",
        {
          Carbon: localImg("CarbonBolide.jpg"),
        },
      ),
      model(
        "Mistral",
        "420 km/h",
        "1,578 hp",
        5000000,
        "The ultimate open-air roadster and a farewell to the W16.",
        {
          Black: localImg("BlackMistral.jpg"),
          White: localImg("WhiteMistal.jpg"),
          Carbon: localImg("CarbonMistral.jpg"),
        },
      ),
      model(
        "Brouillard",
        "420 km/h",
        "1,578 hp",
        3000000,
        "A bespoke coachbuilt expression of modern Bugatti grand touring.",
        {
          Green: localImg("GreenBrouillard.jpg"),
        },
      ),
    ],
  },
  {
    id: "ferrari",
    name: "Ferrari",
    category: "ENGINEERED FOR EMOTION",
    description: "A storied racing spirit, distilled into every detail.",
    models: [
      model(
        "LaFerrari",
        "350 km/h",
        "950 hp",
        1400000,
        "A landmark hybrid V12 hypercar with Formula One-inspired technology.",
        {
          Black: localImg("BlackLaFerrari.jpg"),
          White: localImg("WhiteLaFerrari.jpg"),
          Carbon: localImg("CarbonLaFerrari.jpg"),
        },
      ),
      model(
        "Enzo",
        "355 km/h",
        "651 hp",
        2500000,
        "A limited-production supercar named for the marque's founder.",
        {
          Black: localImg("BlackEnzo.jpg"),
          White: localImg("WhiteEnzo.jpg"),
        },
      ),
      model(
        "F80",
        "350 km/h",
        "1,184 hp",
        3800000,
        "A forward-looking supercar combining a V6 hybrid powertrain and racing DNA.",
        {
          Black: localImg("BlackF80.jpg"),
          White: localImg("WhiteF80.jpg"),
          Carbon: localImg("CarbonF80.jpg"),
        },
      ),
      model(
        "SF90",
        "340 km/h",
        "986 hp",
        524815,
        "A plug-in hybrid supercar with all-wheel drive and instant response.",
        {
          White: localImg("WhiteSF90.jpg"),
          Carbon: localImg("CarbonSF90.jpg"),
        },
      ),
    ],
  },
  {
    id: "mclaren",
    name: "McLaren",
    category: "FORM FOLLOWS SPEED",
    description:
      "Lightweight engineering and racing know-how, without compromise.",
    models: [
      model(
        "P1",
        "350 km/h",
        "903 hp",
        1150000,
        "A pioneering hybrid hypercar shaped by the track and the road.",
        {
          Black: localImg("BlackP1.jpg"),
          White: localImg("WhiteP1.jpg"),
          Carbon: localImg("CarbonP1.jpg"),
        },
      ),
      model(
        "720S",
        "341 km/h",
        "710 hp",
        299000,
        "A carbon-fiber supercar with remarkable speed and everyday poise.",
        {
          Black: localImg("Black720S.jpg"),
          White: localImg("White720S.jpg"),
          Carbon: localImg("Carbon720S.jpg"),
        },
      ),
      model(
        "F1",
        "386 km/h",
        "618 hp",
        20000000,
        "The iconic central-seat supercar that redefined road-car performance.",
        {
          Carbon: localImg("CarbonF1.jpg"),
        },
      ),
      model(
        "W1",
        "350 km/h",
        "1,258 hp",
        2100000,
        "A new-generation hybrid supercar with a pure McLaren driving focus.",
        {
          Black: localImg("BlackW1.jpg"),
          White: localImg("WhiteW1.jpg"),
          Carbon: localImg("CarbonW1.jpg"),
        },
      ),
      model(
        "Senna",
        "335 km/h",
        "789 hp",
        1000000,
        "A road-legal track weapon named for a racing legend.",
        {
          Black: localImg("BlackSenna.jpg"),
          White: localImg("WhiteSenna.jpg"),
          Carbon: localImg("CarbonSenna.jpg"),
        },
      ),
      model(
        "Speedtail",
        "403 km/h",
        "1,035 hp",
        2250000,
        "A streamlined three-seat hyper-GT designed for effortless velocity.",
        {
          Black: localImg("BlackSpeedtail.jpg"),
          White: localImg("WhiteSpeedtail.jpg"),
        },
      ),
    ],
  },
];

const carSelections = Object.fromEntries(
  cars.map((car) => [
    car.id,
    { model: car.models[0].name, color: car.models[0].colors[0] },
  ]),
);

const authScreen = document.querySelector("#auth-screen");
const shopScreen = document.querySelector("#shop-screen");
const loginForm = document.querySelector("#login-form");
const passwordForm = document.querySelector("#password-form");
const signupForm = document.querySelector("#signup-form");
const loginIdentifier = document.querySelector("#login-identifier");
const identifierDisplay = document.querySelector("#identifier-display");
const loginPassword = document.querySelector("#login-password");
const loginError = document.querySelector("#login-error");
const passwordError = document.querySelector("#password-error");
const signupError = document.querySelector("#signup-error");
const paymentModal = document.querySelector("#payment-modal");
const resetModal = document.querySelector("#reset-modal");
const paymentForm = document.querySelector("#payment-form");
const paymentPanel = document.querySelector("#payment-panel");
const receiptPanel = document.querySelector("#receipt-panel");
const cardNumberInput = document.querySelector("#card-number");
const cardExpiryInput = document.querySelector("#card-expiry");
const settingsButton = document.querySelector("#settings-button");
const settingsDrawer = document.querySelector("#settings-drawer");
const settingsBackdrop = document.querySelector("#settings-backdrop");

let activeOrder = null;
let accountName = "";

const SESSION_STORAGE_KEY = "carShopSession";
const THEME_STORAGE_KEY = "carShopTheme";

function readStoredValue(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn(`Unable to read Car Shop storage key "${key}".`, error);
    return null;
  }
}

function writeStoredValue(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Unable to save Car Shop storage key "${key}".`, error);
  }
}

function removeStoredValue(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn(`Unable to clear Car Shop storage key "${key}".`, error);
  }
}

function getSavedSession() {
  const savedSession = readStoredValue(SESSION_STORAGE_KEY);
  if (savedSession === null) return null;

  try {
    const session = JSON.parse(savedSession);
    if (
      session &&
      typeof session === "object" &&
      !Array.isArray(session) &&
      typeof session.name === "string" &&
      session.name.trim()
    ) {
      return { name: session.name.trim() };
    }
    console.warn("Ignoring invalid saved Car Shop session data.");
  } catch (error) {
    console.warn("Ignoring malformed saved Car Shop session data.", error);
  }

  removeStoredValue(SESSION_STORAGE_KEY);
  return null;
}

function getSavedTheme() {
  const savedTheme = readStoredValue(THEME_STORAGE_KEY);
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  if (savedTheme !== null) {
    console.warn("Ignoring invalid saved Car Shop theme.");
    removeStoredValue(THEME_STORAGE_KEY);
  }
  return "light";
}

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function renderCars() {
  const grid = document.querySelector("#car-grid");
  grid.innerHTML = cars
    .map((car, index) => {
      const selection = carSelections[car.id];
      const selectedModel = car.models.find(
        (item) => item.name === selection.model,
      );
      const safeName = escapeHtml(car.name);
      const safeCategory = escapeHtml(car.category);
      const options = car.models
        .map(
          (model) =>
            `<option value="${escapeHtml(model.name)}" ${model.name === selection.model ? "selected" : ""}>${escapeHtml(model.name)}</option>`,
        )
        .join("");
      const swatches = selectedModel.colors
        .map(
          (color) =>
            `<button class="color-swatch" type="button" data-car="${car.id}" data-color="${color}" aria-label="${color}" aria-pressed="${
              selection.color === color
            }" title="${color}"></button>`,
        )
        .join("");

      return `
        <article class="car-card" data-car-card="${car.id}">
          <div class="car-image-wrap">
            <img
              class="car-image"
              src="${selectedModel.images[selection.color]}"
              alt="${safeName} ${escapeHtml(selectedModel.name)} in ${escapeHtml(selection.color)}"
              loading="lazy"
              decoding="async"
            />
            <span class="car-number">0${index + 1} / 04</span>
            <span class="car-image-state"><span></span> Available now</span>
          </div>
          <div class="car-card-content">
            <div class="car-title-row">
              <div><span class="car-category">${safeCategory}</span><h3>${safeName}</h3></div>
              <span class="car-price">${formatCurrency(selectedModel.price)} <small>USD</small></span>
            </div>
            <p class="car-description">${escapeHtml(selectedModel.info)}</p>
            <div class="car-specs" aria-label="${escapeHtml(selectedModel.name)} specifications">
              <span><small>TOP SPEED</small><strong>${escapeHtml(selectedModel.topSpeed)}</strong></span>
              <span><small>POWER</small><strong>${escapeHtml(selectedModel.horsepower)}</strong></span>
              <span><small>MODEL</small><strong>${escapeHtml(selectedModel.name)}</strong></span>
            </div>
            <div class="car-customization">
              <label class="model-picker-label" for="model-${car.id}">
                <span class="color-label">Model</span>
                <select class="model-picker" id="model-${car.id}" data-car="${car.id}" aria-label="${safeName} model">
                  ${options}
                </select>
              </label>
              <div class="color-control" role="group" aria-label="${safeName} color">
                <span class="color-label">Color</span>${swatches}
              </div>
            </div>
            <div class="car-actions">
              <button class="button button-primary" type="button" data-action="buy" data-car="${car.id}">Buy <span aria-hidden="true">→</span></button>
              <button class="button button-secondary" type="button" data-action="cancel" data-car="${car.id}">Cancel</button>
            </div>
          </div>
        </article>`;
    })
    .join("");
}

function isValidIdentifier(value) {
  const trimmed = value.trim();
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  const digits = trimmed.replace(/\D/g, "");
  const phone =
    /^[+\d().\-\s]+$/.test(trimmed) &&
    digits.length >= 7 &&
    digits.length <= 15;
  return email || phone;
}

function setIdentifierError(message) {
  loginError.textContent = message;
  loginIdentifier.setAttribute("aria-invalid", String(Boolean(message)));
}

function setScreen(screen) {
  const isShop = screen === "shop";
  authScreen.classList.toggle("is-hidden", isShop);
  shopScreen.classList.toggle("is-hidden", !isShop);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyTheme(theme) {
  shopScreen.dataset.theme = theme;
  document.querySelector(`input[name="theme"][value="${theme}"]`).checked =
    true;
}

function restoreTheme() {
  applyTheme(getSavedTheme());
}

function enterShop(name) {
  const cleanName = name.trim();
  accountName = cleanName || "Driver";
  restoreTheme();
  const firstName = accountName.split(/\s+/)[0];
  document.querySelector("#user-greeting").textContent = firstName;
  document.querySelector("#user-avatar").textContent = firstName
    .charAt(0)
    .toUpperCase();
  renderCars();
  setScreen("shop");
}

function startSession(name) {
  const cleanName = name.trim() || "Driver";
  writeStoredValue(SESSION_STORAGE_KEY, JSON.stringify({ name: cleanName }));
  enterShop(cleanName);
}

function closeSettings() {
  settingsDrawer.classList.remove("is-open");
  settingsBackdrop.classList.remove("is-open");
  settingsDrawer.setAttribute("aria-hidden", "true");
  settingsDrawer.inert = true;
  settingsButton.setAttribute("aria-expanded", "false");
  settingsButton.focus();
}

settingsButton.addEventListener("click", () => {
  settingsDrawer.classList.add("is-open");
  settingsBackdrop.classList.add("is-open");
  settingsDrawer.setAttribute("aria-hidden", "false");
  settingsDrawer.inert = false;
  settingsButton.setAttribute("aria-expanded", "true");
  document.querySelector("#close-settings").focus();
});

document
  .querySelector("#close-settings")
  .addEventListener("click", closeSettings);
settingsBackdrop.addEventListener("click", closeSettings);
document.querySelector("#apply-settings").addEventListener("click", () => {
  const selectedTheme = document.querySelector(
    'input[name="theme"]:checked',
  ).value;
  applyTheme(selectedTheme);
  writeStoredValue(THEME_STORAGE_KEY, selectedTheme);
  closeSettings();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && settingsDrawer.classList.contains("is-open")) {
    closeSettings();
  }
});

document.querySelector("#show-signup").addEventListener("click", () => {
  signupForm.classList.remove("is-hidden");
  loginForm.classList.add("is-hidden");
  document.querySelector("#signup-name").focus();
});

document
  .querySelector("#back-to-login-from-signup")
  .addEventListener("click", () => {
    signupForm.classList.add("is-hidden");
    loginForm.classList.remove("is-hidden");
    loginIdentifier.focus();
  });

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const identifier = loginIdentifier.value.trim();
  if (!isValidIdentifier(identifier)) {
    setIdentifierError("Enter a valid email address or phone number.");
    loginIdentifier.focus();
    return;
  }
  setIdentifierError("");
  identifierDisplay.textContent = identifier;
  loginForm.classList.add("is-hidden");
  passwordForm.classList.remove("is-hidden");
  loginPassword.value = "";
  passwordError.textContent = "";
  loginPassword.focus();
});

document.querySelector("#back-to-login").addEventListener("click", () => {
  passwordForm.classList.add("is-hidden");
  loginForm.classList.remove("is-hidden");
  setIdentifierError("");
  loginIdentifier.focus();
});

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!loginPassword.value.trim()) {
    passwordError.textContent = "Enter a password to continue.";
    loginPassword.focus();
    return;
  }
  passwordError.textContent = "";
  const identifier = loginIdentifier.value.trim();
  const inferredName = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)
    ? identifier.split("@")[0].replace(/[._+-]/g, " ")
    : "Driver";
  const firstName = inferredName
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
  startSession(firstName);
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const identifier = document.querySelector("#signup-identifier").value.trim();
  const nameInput = document.querySelector("#signup-name");
  const passwordInput = document.querySelector("#signup-password");
  const signupIdentifier = document.querySelector("#signup-identifier");

  signupError.textContent = "";
  signupIdentifier.setAttribute("aria-invalid", "false");

  if (!nameInput.value.trim()) {
    nameInput.setCustomValidity("Enter your full name.");
    nameInput.reportValidity();
    nameInput.focus();
    return;
  }
  nameInput.setCustomValidity("");

  if (!isValidIdentifier(identifier)) {
    signupError.textContent = "Enter a valid email address or phone number.";
    signupIdentifier.setAttribute("aria-invalid", "true");
    signupIdentifier.focus();
    return;
  }

  if (passwordInput.value.length < 8) {
    passwordInput.setCustomValidity(
      "Use at least 8 characters for your password.",
    );
    passwordInput.reportValidity();
    passwordInput.focus();
    return;
  }
  passwordInput.setCustomValidity("");
  startSession(nameInput.value);
});

document.querySelector("#show-reset").addEventListener("click", () => {
  document.querySelector("#reset-identifier").value =
    loginIdentifier.value.trim();
  document.querySelector("#reset-message").textContent = "";
  resetModal.showModal();
  document.querySelector("#reset-identifier").focus();
});

document.querySelector("#reset-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const identifier = document.querySelector("#reset-identifier").value.trim();
  const message = document.querySelector("#reset-message");
  message.textContent = isValidIdentifier(identifier)
    ? "If this were a live account, reset instructions would be on their way."
    : "Enter a valid email address or phone number.";
  if (!isValidIdentifier(identifier)) {
    document.querySelector("#reset-identifier").focus();
  }
});

document.querySelector("#car-grid").addEventListener("change", (event) => {
  const select = event.target.closest(".model-picker");
  if (!select) return;

  const car = cars.find((item) => item.id === select.dataset.car);
  if (!car) return;
  const selectedModel = car.models.find((item) => item.name === select.value);
  if (!selectedModel) return;
  carSelections[car.id] = {
    model: selectedModel.name,
    color: selectedModel.colors[0],
  };
  renderCars();
  document.querySelector(`#model-${car.id}`).focus();
});

document.querySelector("#car-grid").addEventListener("click", (event) => {
  const swatch = event.target.closest(".color-swatch");
  if (swatch) {
    const selection = carSelections[swatch.dataset.car];
    if (!selection) return;
    selection.color = swatch.dataset.color;
    const car = cars.find((item) => item.id === swatch.dataset.car);
    const selectedModel = car.models.find(
      (item) => item.name === selection.model,
    );
    const card = document.querySelector(`[data-car-card="${car.id}"]`);
    card.querySelector(".car-image").src =
      selectedModel.images[selection.color];
    card.querySelector(".car-image").alt =
      `${car.name} ${selectedModel.name} in ${selection.color}`;
    card
      .querySelectorAll(".color-swatch")
      .forEach((button) =>
        button.setAttribute("aria-pressed", String(button === swatch)),
      );
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const car = cars.find((item) => item.id === actionButton.dataset.car);
  if (!car) return;

  if (actionButton.dataset.action === "cancel") {
    carSelections[car.id] = {
      model: car.models[0].name,
      color: car.models[0].colors[0],
    };
    renderCars();
    return;
  }

  const selection = carSelections[car.id];
  const model = car.models.find((item) => item.name === selection.model);
  activeOrder = {
    car,
    model,
    color: selection.color,
    total: model.price,
  };
  openPayment();
});

function openPayment() {
  if (!activeOrder) return;
  const { car, model, color, total } = activeOrder;
  document.querySelector("#order-name").textContent = car.name;
  document.querySelector("#order-description").textContent = model.info;
  document.querySelector("#order-model").textContent = model.name;
  document.querySelector("#order-color").textContent = color;
  document.querySelector("#order-total").textContent = formatCurrency(total);
  document.querySelector("#order-image").style.backgroundImage =
    `url("${model.images[color]}")`;
  paymentForm.reset();
  document.querySelector("#card-number-error").textContent = "";
  document.querySelector("#card-expiry-error").textContent = "";
  document.querySelector("#card-cvv-error").textContent = "";
  paymentPanel.classList.remove("is-hidden");
  receiptPanel.classList.add("is-hidden");
  paymentModal.showModal();
  window.setTimeout(() => document.querySelector("#card-name").focus(), 0);
}

cardNumberInput.addEventListener("input", () => {
  const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 19);
  cardNumberInput.value = digits.replace(/(.{4})/g, "$1 ").trim();
  document.querySelector("#card-number-error").textContent = "";
});

cardExpiryInput.addEventListener("input", () => {
  const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
  cardExpiryInput.value =
    digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  document.querySelector("#card-expiry-error").textContent = "";
});

document.querySelector("#card-cvv").addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/\D/g, "").slice(0, 4);
  document.querySelector("#card-cvv-error").textContent = "";
});

function passesLuhnCheck(value) {
  let sum = 0;
  let doubleDigit = false;
  for (let index = value.length - 1; index >= 0; index -= 1) {
    let digit = Number(value[index]);
    if (doubleDigit) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    doubleDigit = !doubleDigit;
  }
  return sum % 10 === 0;
}

function isValidExpiry(value) {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value);
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  const now = new Date();
  return (
    year > now.getFullYear() ||
    (year === now.getFullYear() && month >= now.getMonth() + 1)
  );
}

paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const cardName = document.querySelector("#card-name");
  const cardNumber = cardNumberInput.value.replace(/\D/g, "");
  const cardExpiry = cardExpiryInput.value.trim();
  const cardCvv = document.querySelector("#card-cvv");
  let firstInvalidField = null;

  document.querySelector("#card-number-error").textContent = "";
  document.querySelector("#card-expiry-error").textContent = "";
  document.querySelector("#card-cvv-error").textContent = "";

  if (!cardName.value.trim()) {
    cardName.setCustomValidity("Enter the name on the card.");
    cardName.reportValidity();
    cardName.focus();
    return;
  }
  cardName.setCustomValidity("");

  if (
    cardNumber.length < 13 ||
    cardNumber.length > 19 ||
    !passesLuhnCheck(cardNumber)
  ) {
    document.querySelector("#card-number-error").textContent =
      "Enter a valid card number.";
    firstInvalidField = cardNumberInput;
  } else if (!isValidExpiry(cardExpiry)) {
    document.querySelector("#card-expiry-error").textContent =
      "Enter a valid future date in MM/YY format.";
    firstInvalidField = cardExpiryInput;
  } else if (!/^\d{3,4}$/.test(cardCvv.value)) {
    document.querySelector("#card-cvv-error").textContent =
      "Enter a 3- or 4-digit security code.";
    firstInvalidField = cardCvv;
  }

  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  showReceipt();
});

function showReceipt() {
  if (!activeOrder) return;
  const reference = `CS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  document.querySelector("#receipt-reference").textContent = reference;
  document.querySelector("#receipt-vehicle").textContent = activeOrder.car.name;
  document.querySelector("#receipt-configuration").textContent =
    `${activeOrder.model.name} · ${activeOrder.color}`;
  document.querySelector("#receipt-total").textContent = formatCurrency(
    activeOrder.total,
  );
  paymentPanel.classList.add("is-hidden");
  receiptPanel.classList.remove("is-hidden");
  document.querySelector("#finish-order").focus();
}

document
  .querySelector("#cancel-payment")
  .addEventListener("click", () => paymentModal.close());
document.querySelector("#finish-order").addEventListener("click", () => {
  paymentModal.close();
  activeOrder = null;
});

document.querySelector("#logout-button").addEventListener("click", () => {
  removeStoredValue(SESSION_STORAGE_KEY);
  accountName = "";
  loginIdentifier.value = "";
  loginPassword.value = "";
  document.querySelector("#signup-name").value = "";
  document.querySelector("#signup-identifier").value = "";
  document.querySelector("#signup-password").value = "";
  signupForm.classList.add("is-hidden");
  passwordForm.classList.add("is-hidden");
  loginForm.classList.remove("is-hidden");
  setIdentifierError("");
  passwordError.textContent = "";
  setScreen("auth");
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.closeDialog).close();
  });
});

[paymentModal, resetModal].forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

restoreTheme();
renderCars();
const savedSession = getSavedSession();
if (savedSession) enterShop(savedSession.name);
