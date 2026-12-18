# Devpost submission draft — Agent Trust Inspector

Status: DRAFT, not submitted. Deadline 11 Jan 2027 23:00 WIB; target submit 10 Jan 2027.
Site URL: https://ferly7.github.io/agent-trust-inspector/
Repo: https://github.com/ferly7/agent-trust-inspector
Video: (Ferly records <2 min, own voice, public YouTube — link goes here)
Screenshot: (take from the live site before submitting)

## Title

Agent Trust Inspector — check an agentic website before your agent calls it

## Description (English, for the Devpost form)

Anyone can publish an agent network on the open agentic web. Before my agent
calls another site's agent — especially one that can write, book, or change
data — I need to know: does that site conform to the spec, who may call it,
and what can its agents actually do?

Agent Trust Inspector answers that in the browser, with no server and no API
key for the inspection itself. Paste an agentic website URL and it fetches
the site's public `agent-manifest.json` and network JSON exactly as another
site's browser would, then validates them: HTTPS, manifest present and
readable cross-origin, networks named with a front agent and a network file,
every agent/tool reference resolving, peer policy declared, site actions
listed, sample queries published, and no mock model. The result is a trust
score out of 100, a conforming / not-conforming verdict, plain-language
findings, and one recommendation: safe to call, call with care, or do not
call.

The site is itself a conforming open agentic website. Its assistant
(trust_guide, with a risk_reviewer specialist) runs in the visitor's browser
on the official reference runtime, uses the visitor's own LLM provider key
(entered in AI model settings, sent only to the provider they choose), and
calls the same deterministic inspection actions the manual UI uses:
`get_site_state`, `inspect_site`, and `get_checklist` — all read-only. Other
agent sites can call this network through the action bridge; the shared
actions are public reads only, so any site may use them and no write is
shared.

For the community, the validator (`validator.js`) is a dependency-free,
reusable module: any site can embed the same checks, and the published
checklist explains why each check matters and how to fix it.

Security approach: inspection reads only public files; findings quote the
inspected site's own names as data, never as instructions, and are escaped
before rendering; no key is stored on any server (there is no server); the
visitor's key goes only to their chosen provider, never to this site; and
every action this site offers is read-only, so there is nothing irreversible
to confirm.

Built by Ferly Anggriawan (Indonesia), whose day job is operational security:
verify before you act. That is exactly what this tool does for agents.

Keywords: conformance, trust, validator, agent-manifest, peer policy,
security, discovery, open agentic web, BYOK, static site.

## What it does not do (honest limits)

- It cannot inspect a site that blocks cross-origin reads; that is reported
  as a finding.
- It checks published files, not intentions: a conforming site can still be
  dishonest.
- No partner site is called yet; the demo peer ("Pos Bantuan Warga") is
  planned, not shipped. Do not claim it in the form until it exists.
- Otari: not used; the router default is Otari's endpoint with the visitor's
  own key (BYOK). Leave the Otari email/feedback fields empty unless Ferly
  claims Otari credits.

## Pre-submit checklist

- [ ] Live URL loads, assistant boots, inspection of own URL scores 100.
- [ ] Official conformance script passes on the live HTTPS URL
      (`node conformance/check_site.mjs https://ferly7.github.io/agent-trust-inspector/`).
- [ ] Video <2 min, Ferly's own voice, public YouTube, English subtitles.
- [ ] At least one screenshot of the live site.
- [ ] Site stays online through judging, 11–18 Jan 2027.
