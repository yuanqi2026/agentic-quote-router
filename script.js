const PROVIDERS = [
  { id: "cleanline", name: "Cleanline Home Care", type: "Cleaning agent", mark: "CL", service: "cleaning", quote: 145, window: "Tue 9:00–11:00", scope: "2 bed / 1 bath standard clean", confidence: 96, response: "18 sec" },
  { id: "northstar", name: "Northstar HVAC", type: "HVAC agent", mark: "HV", service: "hvac", quote: 189, window: "Wed 13:00–15:00", scope: "Diagnostic + first hour", confidence: 92, response: "24 sec" },
  { id: "pipeform", name: "Pipeform Works", type: "Plumbing agent", mark: "PF", service: "plumbing", quote: 165, window: "Tue 14:00–16:00", scope: "Callout + standard repair", confidence: 89, response: "31 sec" },
];

const state = {
  request: { serviceType: "cleaning", postalCode: "", serviceDate: "", notes: "" },
  quotes: [],
  selectedProvider: null,
  lastBooking: null,
  requestVersion: 0,
};

function todayPlus(days = 1) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function readRequest() {
  return { ...state.request };
}

function normalizeRequest(input = {}) {
  const serviceType = String(input.serviceType || state.request.serviceType || "cleaning");
  const postalCode = String(input.postalCode || state.request.postalCode || "").trim();
  const serviceDate = String(input.serviceDate || state.request.serviceDate || "").trim();
  const notes = String(input.notes || state.request.notes || "").trim();
  if (!["cleaning", "hvac", "plumbing"].includes(serviceType)) return { ok: false, reason: "Choose cleaning, HVAC or plumbing.", field: "serviceType" };
  if (!postalCode) return { ok: false, reason: "A ZIP or postal code is required.", field: "postalCode" };
  if (!serviceDate) return { ok: false, reason: "Choose a preferred service date.", field: "serviceDate" };
  return { ok: true, request: { serviceType, postalCode, serviceDate, notes } };
}

function buildQuotes(serviceType) {
  return PROVIDERS.filter(provider => provider.service === serviceType || provider.service === "cleaning" || serviceType === "cleaning")
    .slice(0, serviceType === "cleaning" ? 3 : 2)
    .map((provider, index) => ({ ...provider, rank: index + 1, requestVersion: state.requestVersion }));
}

function renderQuoteBoard() {
  const board = document.querySelector("#quote-board");
  const status = document.querySelector("#quote-status");
  if (!board || !status) return;
  if (!state.quotes.length) {
    board.innerHTML = `<article class="empty-state" id="empty-quotes"><div class="empty-icon" aria-hidden="true">+</div><h3>No quotes yet</h3><p>Submit a request to see how the agent network turns one brief into comparable offers.</p></article>`;
    status.textContent = "Waiting for a request";
    return;
  }
  status.textContent = `${state.quotes.length} provider agents responded`;
  board.innerHTML = state.quotes.map((quote, index) => `
    <article class="quote-card ${index === 0 ? "is-best" : ""}">
      <div class="quote-card-head"><div><div class="provider-name">${quote.name}</div><div class="provider-type">${quote.type}</div></div><div class="quote-score">${quote.confidence}% fit</div></div>
      <div class="quote-price">$${quote.quote}<small> estimated total</small></div>
      <ul class="quote-details"><li>Earliest window <b>${quote.window}</b></li><li>Scope <b>${quote.scope}</b></li><li>Agent response <b>${quote.response}</b></li></ul>
      <div class="quote-card-status">${index === 0 ? "Best match for this request" : "Ready to compare"}</div>
      <button class="button button-primary quote-book" data-provider="${quote.id}" type="button">Review booking <span aria-hidden="true">→</span></button>
    </article>`).join("");
  board.querySelectorAll(".quote-book").forEach(button => button.addEventListener("click", () => openBooking(button.dataset.provider)));
}

function setLifecycle(activeStep) {
  document.querySelectorAll(".lifecycle li").forEach((item, index) => item.classList.toggle("active", index <= activeStep));
}

function updateForm(request) {
  const service = document.querySelector("#service-type");
  const postal = document.querySelector("#postal-code");
  const date = document.querySelector("#service-date");
  const notes = document.querySelector("#request-notes");
  if (service) service.value = request.serviceType;
  if (postal) postal.value = request.postalCode;
  if (date) date.value = request.serviceDate;
  if (notes) notes.value = request.notes;
}

function requestQuotes(input) {
  const result = normalizeRequest(input);
  if (!result.ok) return result;
  state.request = result.request;
  state.requestVersion += 1;
  state.quotes = buildQuotes(state.request.serviceType);
  state.lastBooking = null;
  renderQuoteBoard();
  updateForm(state.request);
  setLifecycle(2);
  return { ok: true, request: readRequest(), quotes: state.quotes, requestVersion: state.requestVersion };
}

function compareQuotes() {
  return { ok: true, request: readRequest(), quotes: state.quotes, selectedProvider: state.selectedProvider, requestVersion: state.requestVersion };
}

function checkBooking(input = {}) {
  const provider = state.quotes.find(item => item.id === input.providerId);
  const customerName = String(input.customerName || "").trim();
  const contact = String(input.contact || "").trim();
  if (!provider) return { ok: false, reason: "Choose a provider from the current quote board.", field: "providerId" };
  if (!customerName) return { ok: false, reason: "A name is required before a booking can be reviewed.", field: "customerName" };
  if (!contact) return { ok: false, reason: "An email or phone number is required for the demo receipt.", field: "contact" };
  return { ok: true, provider, customerName, contact };
}

function bookProvider(input) {
  const result = checkBooking(input);
  if (!result.ok) return result;
  const booking = { ok: true, bookingId: `QR-${String(Date.now()).slice(-6)}`, provider: result.provider, customerName: result.customerName, contact: result.contact, request: readRequest() };
  state.lastBooking = booking;
  state.selectedProvider = result.provider.id;
  setLifecycle(3);
  return booking;
}

function openBooking(providerId) {
  state.selectedProvider = providerId;
  const provider = state.quotes.find(item => item.id === providerId);
  const name = window.prompt(`Demo booking with ${provider?.name || "provider"}\nEnter your name:`);
  if (name === null) return;
  const contact = window.prompt("Enter an email or phone for the demo receipt:");
  if (contact === null) return;
  const result = bookProvider({ providerId, customerName: name, contact });
  if (!result.ok) window.alert(result.reason);
  else window.alert(`Booking review complete. Demo receipt ${result.bookingId}. No payment was taken.`);
}

function submitForm(event) {
  event.preventDefault();
  const result = requestQuotes({ serviceType: document.querySelector("#service-type").value, postalCode: document.querySelector("#postal-code").value, serviceDate: document.querySelector("#service-date").value, notes: document.querySelector("#request-notes").value });
  if (!result.ok) window.alert(result.reason);
}

document.querySelector("#request-form")?.addEventListener("submit", submitForm);
document.querySelector("#service-date")?.setAttribute("min", todayPlus(0));
document.querySelector("#service-date")?.setAttribute("value", todayPlus(1));
document.querySelector("#demo-request")?.addEventListener("click", () => {
  const result = requestQuotes({ serviceType: "cleaning", postalCode: "98109", serviceDate: todayPlus(1), notes: "Two bedroom apartment, recurring weekday morning clean." });
  if (result.ok) document.querySelector("#network")?.scrollIntoView({ behavior: "smooth", block: "start" });
});

export const App = {
  PROVIDERS,
  state,
  page: {
    getState() {
      return { today: new Date().toISOString().slice(0, 10), request: readRequest(), quotes: state.quotes, selectedProvider: state.selectedProvider, lastBooking: state.lastBooking, requestVersion: state.requestVersion, providers: PROVIDERS.map(({ id, name, type, service }) => ({ id, name, type, service })) };
    },
    requestQuotes,
    compareQuotes,
    checkBooking,
    bookProvider,
  },
};

updateForm({ ...state.request, serviceDate: todayPlus(1) });
