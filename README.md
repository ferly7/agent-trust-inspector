# Agent Trust Inspector

Open Agentic Web Challenge entry by Ferly Anggriawan. Check whether a
published agentic website conforms to the open agentic web spec before your
agent calls it.

Live site: https://ferly7.github.io/agent-trust-inspector/
Repo: https://github.com/ferly7/agent-trust-inspector

Status (18 Dec 2026): spec-compliant preparation done. The site in `site/`
is built with the official agentify-website skill: reference runtime copied
unchanged (Apache-2.0, see `site/runtime/LICENSE.txt`), network built with
the official build script, manifest + links + bridge + discovery files
generated. Official conformance file check passes locally; see
`docs/SUBMISSION-DRAFT.md` for the pre-submit checklist. Not yet submitted
to Devpost; deadline 11 Jan 2027 23:00 WIB.

Layout:
- `site/` — the public website (inspector UI, agent network, validator)
- `demo-peer/` — planned peer demo, not built yet
- `docs/` — video script and Devpost submission draft
- `PLAN.md` — verified rules, concept, architecture, schedule

Run locally:

```shell
node <agentic-web>/skills/agentify-website/scripts/serve_site.mjs site --port 8080
node --test "site/tests/*.test.mjs"
node <agentic-web>/conformance/check_site.mjs http://localhost:8080/ --local-site
```
