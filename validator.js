// Agent Trust Inspector — conformance validator.
// Pure, dependency-free, reusable (open source). Checks a published
// agent-manifest.json + resolved network JSON against the Open Agentic Web
// MVP spec's public-file requirements, and classifies what the site's agents
// can do. Returns findings; never throws on bad input — bad input IS a finding.

export const CHECKLIST = [
  { id: "https", label: "Site served over HTTPS", why: "Agent files must be fetched over HTTPS; plain http fails Stage 1." },
  { id: "manifest", label: "agent-manifest.json published", why: "The manifest is how other agents discover the network; missing it is the most common disqualification." },
  { id: "network", label: "Network JSON published and valid", why: "The network file describes the agents and what they can call." },
  { id: "front-agent", label: "Front agent named and defined", why: "Callers start at the front agent; it must exist in the network." },
  { id: "agent-refs", label: "Every agent/tool reference resolves", why: "A reference to an undefined agent breaks delegation at runtime." },
  { id: "peer-policy", label: "Peer policy declared", why: "Callers need to know who may call this site before they try." },
  { id: "actions", label: "Site actions listed", why: "The action list tells callers what effects (read/write/irreversible) to expect." },
  { id: "sample-queries", label: "Sample queries published", why: "Sample queries show visitors and judges what the assistant can really do." },
];

export function validateAgentSite({ manifest, network, url } = {}) {
  const findings = [];
  const add = (level, code, message) => findings.push({ level, code, message });

  if (url) {
    let parsed = null;
    try { parsed = new URL(url); } catch { /* handled below */ }
    if (!parsed) add("fail", "url", "The URL could not be parsed.");
    else if (parsed.protocol !== "https:" && parsed.hostname !== "localhost" && parsed.hostname !== "127.0.0.1") {
      add("fail", "https", "Site is not served over HTTPS; agent files fetched over http fail Stage 1.");
    }
  }

  if (!manifest || typeof manifest !== "object") {
    add("fail", "manifest-missing", "agent-manifest.json is missing or not valid JSON.");
  } else {
    if (!manifest.brand) add("warn", "manifest-brand", "Manifest has no brand name for the assistant.");
    const networks = Array.isArray(manifest.networks) ? manifest.networks : [];
    if (networks.length === 0) {
      add("fail", "manifest-networks", "Manifest lists no agent networks.");
    } else {
      for (const net of networks) {
        if (!net?.name) add("fail", "network-name", "A manifest network has no name.");
        if (!net?.front_man) add("warn", "network-front", `Network "${net?.name}" names no front agent (front_man).`);
        if (!net?.hocon) add("fail", "network-file", `Network "${net?.name}" points to no network JSON file.`);
        if (!Array.isArray(net?.sample_queries) || net.sample_queries.length === 0) {
          add("warn", "sample-queries", `Network "${net?.name}" publishes no sample queries.`);
        }
      }
    }
    if (!manifest.peer_policy && !Array.isArray(manifest.allowed_peers)) {
      add("warn", "peer-policy", "No peer policy / allowed_peers declared: who may call this site is unstated.");
    } else if (manifest.peer_policy?.mode === "closed" && !(manifest.allowed_peers || []).length) {
      add("info", "peer-closed", "Peer policy is closed for outbound partner calls; inbound calls depend on the action bridge.");
    }
    const agentTools = manifest.actions?.agentTools;
    if (!Array.isArray(agentTools) || agentTools.length === 0) {
      add("warn", "actions", "Manifest lists no site actions (actions.agentTools).");
    }
    if (manifest.llm_router?.mock === true) {
      add("warn", "mock-llm", "Manifest llm_router.mock is true: the assistant would not use a real model.");
    }
  }

  let agents = [];
  if (!network || typeof network !== "object") {
    add("fail", "network-missing", "Resolved network .json is missing or not valid JSON.");
  } else {
    agents = Array.isArray(network.tools) ? network.tools : [];
    if (agents.length === 0) add("fail", "network-empty", "Network defines no agents.");
    const names = new Set(agents.map((t) => t && t.name).filter(Boolean));
    if (names.size !== agents.length) add("fail", "agent-names", "Duplicate or missing agent names.");
    const front = manifest?.networks?.[0]?.front_man || agents[0]?.name;
    if (!front || !names.has(front)) add("fail", "front-agent", "Front agent is missing or not defined in the network.");
    for (const agent of agents) {
      if (!agent?.function?.description && !String(agent?.name || "").startsWith("website_")) add("warn", "agent-description", `Agent "${agent?.name}" has no function description.`);
      for (const ref of agent?.tools || []) {
        if (typeof ref !== "string") continue;
        if (ref.startsWith("website_") || ref.startsWith("http")) continue;
        if (!names.has(ref)) add("fail", "agent-ref", `Agent "${agent.name}" references unknown agent/tool "${ref}".`);
      }
    }
    if (!network.llm_config?.model_name) {
      add("warn", "model", "Network sets no default llm_config.model_name; the runtime would send a placeholder model name.");
    }
  }

  const fails = findings.filter((f) => f.level === "fail").length;
  const warns = findings.filter((f) => f.level === "warn").length;
  const score = Math.max(0, 100 - fails * 25 - warns * 5);
  const recommendation = fails > 0
    ? "Do not call: fix the failing findings first."
    : warns > 0
      ? "Call with care: conforming on the essentials, with warnings to review."
      : "Safe to call: no conformance findings.";
  return {
    score,
    conforming: fails === 0,
    recommendation,
    agentCount: agents.length,
    agents: agents.map((a) => a?.name).filter(Boolean),
    findings,
  };
}
