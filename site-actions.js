import { App } from "./script.js";

export function registerActions(actions) {
  actions.register({
    name: "get_quote_state",
    description: "Read the current service request, provider directory, quote board, selected provider, demo booking receipt and request version. Call this before explaining prices, availability, or a booking.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => App.page.getState(),
  });
  actions.register({
    name: "request_quotes",
    description: "Normalize a service request and ask the local provider agents for comparable demo quotes. This changes the visible quote board but does not book or charge anything.",
    effect: "write",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["serviceType", "postalCode", "serviceDate"],
      properties: {
        serviceType: { type: "string", enum: ["cleaning", "hvac", "plumbing"] },
        postalCode: { type: "string", minLength: 3, maxLength: 12 },
        serviceDate: { type: "string", description: "Preferred service date in YYYY-MM-DD format." },
        notes: { type: "string", maxLength: 800 },
      },
    },
    execute: args => App.page.requestQuotes(args),
  });
  actions.register({
    name: "compare_quotes",
    description: "Return the current quote board sorted by fit and price. Use only values from the result; never invent a provider, price, window or confidence score.",
    effect: "read",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => App.page.compareQuotes(),
  });
  actions.register({
    name: "book_provider",
    description: "Create a demo booking receipt for one provider from the current quote board. Ask for the visitor's name and email or phone first. The browser asks the visitor to confirm before this irreversible action runs. No payment is collected.",
    effect: "irreversible",
    inputSchema: {
      type: "object",
      additionalProperties: false,
      required: ["providerId", "customerName", "contact"],
      properties: {
        providerId: { type: "string", enum: App.PROVIDERS.map(provider => provider.id) },
        customerName: { type: "string", maxLength: 80 },
        contact: { type: "string", maxLength: 160 },
      },
    },
    execute: args => App.page.bookProvider(args),
  });
}
