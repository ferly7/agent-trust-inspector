// Shared inspection logic: used by the page, the site actions, and the
// action bridge. Reads only public files (agent-manifest.json + the network
// JSON it names), exactly as another site's browser would. No key needed.
import { CHECKLIST, validateAgentSite } from "./validator.js";

export const SITE_INFO = {
  name: "Agent Trust Inspector",
  purpose:
    "Check whether a published agentic website conforms to the open agentic web spec before your agent calls it: manifest, network, front agent, peer policy, and declared site actions.",
  needsKey:
    "Inspecting needs no API key. The chat assistant uses the visitor's own LLM provider key, entered in AI model settings; the key stays in the visitor's browser and is sent only to the provider the visitor chooses.",
  cannotDo: [
    "It cannot call, book, buy, or change anything on the inspected site; inspection is read-only.",
    "It cannot inspect a site that blocks cross-origin reads (CORS); that is reported as a finding.",
    "It cannot guarantee a site is honest; it checks published files, not intentions.",
  ],
  checklist: CHECKLIST,
};

function normalizeBase(rawUrl) {
  const parsed = new URL(rawUrl);
  if (!parsed.pathname.endsWith("/")) {
    // A network URL like https://site.example/trust_inspector names the
    // folder that holds the manifest; keep the last segment out.
    const looksLikeFile = /\.[a-z0-9]+$/i.test(parsed.pathname);
    parsed.pathname = looksLikeFile || parsed.pathname.split("/").filter(Boolean).length > 0
      ? parsed.pathname.replace(/[^/]*$/, "")
      : parsed.pathname + "/";
  }
  parsed.search = "";
  parsed.hash = "";
  return parsed.href;
}

async function fetchJson(url) {
  try {
    const res = await fetch(url, { mode: "cors", credentials: "omit" });
    if (!res.ok) return { ok: false, status: res.status, data: null };
    return { ok: true, status: res.status, data: await res.json() };
  } catch {
    return { ok: false, status: 0, data: null };
  }
}

export async function inspectSiteUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string" || !rawUrl.trim()) {
    return { ok: false, reason: "Give the agentic website URL to inspect, for example https://example.org/." };
  }
  let base;
  try {
    base = normalizeBase(rawUrl.trim());
  } catch {
    return { ok: false, reason: `"${rawUrl}" is not a valid URL.` };
  }
  const manifestRes = await fetchJson(new URL("agent-manifest.json", base).href);
  const manifest = manifestRes.data;
  let network = null;
  let networkUrl = null;
  const declared = manifest?.networks?.[0]?.hocon;
  if (declared) {
    networkUrl = new URL(declared, base).href;
    network = (await fetchJson(networkUrl)).data;
  }
  const report = validateAgentSite({ manifest, network, url: base });
  if (!manifestRes.ok) {
    report.findings.unshift({
      level: "fail",
      code: "manifest-fetch",
      message: manifestRes.status
        ? `agent-manifest.json answered HTTP ${manifestRes.status}.`
        : "agent-manifest.json could not be fetched from the browser (offline, DNS, or CORS).",
    });
    report.score = Math.max(0, report.score - 25);
    report.conforming = false;
    report.recommendation = "Do not call: the manifest could not be read.";
  }
  return { ok: true, url: base, networkUrl, brand: manifest?.brand || null, ...report };
}
