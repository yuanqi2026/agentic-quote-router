import { boot } from "./runtime/index.js";

const status = document.querySelector("#assistant-status");
try {
  const base = new URL("./", import.meta.url).href;
  const result = await boot("#agent-app", {
    originUrl: base,
    sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", base).href,
  });
  window.__quoteRouter = result.engine;
  if (status) status.innerHTML = '<span class="status-dot"></span> Browser runtime connected';
} catch (error) {
  console.error("Quote Router runtime failed to boot", error);
  if (status) status.textContent = "Runtime unavailable. The direct quote board still works.";
}
