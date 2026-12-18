import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { validateAgentSite } from "../validator.js";
import { inspectSiteUrl } from "../inspector.js";
import { registerActions as registerPage } from "../site-actions.js";
import { registerActions as registerBridge } from "../bridge/bridge-actions.js";

const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url)));
const network = JSON.parse(await readFile(new URL("../trust_inspector.network.json", import.meta.url)));

test("own manifest + network validate clean", () => {
  const report = validateAgentSite({ manifest, network, url: "https://example.org/" });
  assert.equal(report.conforming, true, JSON.stringify(report.findings));
  assert.equal(report.score, 100);
  assert.deepEqual(report.agents.slice(0, 2), ["trust_guide", "risk_reviewer"]);
});

test("missing manifest and network fail, never throw", () => {
  const report = validateAgentSite({});
  assert.equal(report.conforming, false);
  assert.ok(report.findings.some((f) => f.code === "manifest-missing"));
  assert.ok(report.findings.some((f) => f.code === "network-missing"));
});

test("http site is a fail finding", () => {
  const report = validateAgentSite({ manifest, network, url: "http://example.org/" });
  assert.equal(report.conforming, false);
  assert.ok(report.findings.some((f) => f.code === "https"));
});

test("inspect rejects empty and invalid URLs without fetching", async () => {
  assert.equal((await inspectSiteUrl("")).ok, false);
  assert.equal((await inspectSiteUrl("not a url")).ok, false);
});

function collect(register) {
  const defs = [];
  register({ register: (def) => defs.push(def) });
  return defs;
}

test("page actions match manifest agentTools and are all read-only", () => {
  const defs = collect(registerPage);
  assert.deepEqual(defs.map((d) => d.name), manifest.actions.agentTools);
  assert.ok(defs.every((d) => d.effect === "read"));
  assert.ok(defs.every((d) => !d.description.includes("TODO")));
});

test("bridge shares the same reads with every site", () => {
  const defs = collect(registerBridge);
  assert.deepEqual(defs.map((d) => d.name), manifest.actions.agentTools);
  assert.ok(defs.every((d) => d.effect === "read" && d.availability === "bridge"));
  assert.ok(defs.every((d) => d.callerOrigins.includes("*")));
});

test("get_checklist and get_site_state answer without a key", async () => {
  const defs = collect(registerPage);
  const checklist = await defs.find((d) => d.name === "get_checklist").execute({});
  assert.ok(checklist.checklist.length >= 8);
  const state = await defs.find((d) => d.name === "get_site_state").execute({});
  assert.equal(state.name, "Agent Trust Inspector");
});
