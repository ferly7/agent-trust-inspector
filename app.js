// Page logic for Agent Trust Inspector. The manual UI and the agent's site
// actions call the same App.page methods, so both follow one set of rules.
import { CHECKLIST } from "./validator.js";
import { SITE_INFO, inspectSiteUrl } from "./inspector.js";

export class App {
  static page = {
    lastReport: null,

    getState() {
      return {
        ...SITE_INFO,
        lastReport: App.page.lastReport
          ? {
              url: App.page.lastReport.url,
              score: App.page.lastReport.score,
              conforming: App.page.lastReport.conforming,
              recommendation: App.page.lastReport.recommendation,
            }
          : null,
      };
    },

    getChecklist() {
      return { checklist: CHECKLIST };
    },

    async inspect(url) {
      const result = await inspectSiteUrl(url);
      if (result.ok) {
        App.page.lastReport = result;
        App.renderReport(result);
      }
      return result;
    },
  };

  static renderReport(result) {
    if (typeof document === "undefined") return;
    const report = document.getElementById("report");
    if (!report) return;
    // Findings quote names from the inspected site: escape before innerHTML.
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => (
      { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
    ));
    const items = result.findings
      .map((f) => `<li><strong>${esc(f.level)}</strong> — ${esc(f.message)}</li>`)
      .join("");
    report.innerHTML =
      `<p>Trust score: <strong>${result.score}/100</strong> · ` +
      `${result.conforming ? "Conforming" : "Not conforming"} · ${result.agentCount} agent(s)</p>` +
      `<p>${result.recommendation}</p>` +
      (items ? `<ul>${items}</ul>` : "<p>No findings.</p>");
  }

  static mount() {
    const btn = document.getElementById("inspect-btn");
    const input = document.getElementById("target-url");
    const report = document.getElementById("report");
    const list = document.getElementById("checklist");
    if (list) {
      list.innerHTML = CHECKLIST.map(
        (c) => `<li><strong>${c.label}.</strong> ${c.why}</li>`,
      ).join("");
    }
    if (!btn || !input) return;
    const run = async () => {
      const url = input.value.trim();
      if (!url) {
        report.textContent = "Paste an agentic website URL first.";
        return;
      }
      report.textContent = "Inspecting…";
      const result = await App.page.inspect(url);
      if (!result.ok) report.textContent = result.reason;
    };
    btn.addEventListener("click", run);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") run();
    });
  }
}

if (typeof document !== "undefined") {
  App.mount();
}
