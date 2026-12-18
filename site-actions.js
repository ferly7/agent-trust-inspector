// Registers this website's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the
// names in "actions.agentTools" become model tools, called website_<name>.
// All three actions are read-only: inspection never changes the inspected
// site, and nothing here writes anywhere.
import { App } from "./app.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getSiteStateAction());
    actions.register(SiteActions.inspectSiteAction());
    actions.register(SiteActions.getChecklistAction());
  }

  static getSiteStateAction() {
    return {
      name: "get_site_state",
      description:
        "Read what Agent Trust Inspector does, what it cannot do, whether a key is needed, and the last inspection report on this page. Call it before answering about this site itself.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static inspectSiteAction() {
    return {
      name: "inspect_site",
      description:
        "Inspect a published agentic website by URL: fetch its agent-manifest.json and network JSON from the browser and validate them against the open agentic web spec. Returns a trust score out of 100, whether it conforms, its agents, findings, and a call recommendation. Read-only; needs no API key. Call it whenever the visitor gives a site URL or asks whether a site is safe to call.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["url"],
        properties: {
          url: {
            type: "string",
            minLength: 4,
            maxLength: 500,
            description: "The agentic website URL, for example https://example.org/.",
          },
        },
      },
      execute: (args) => App.page.inspect(args.url),
    };
  }

  static getChecklistAction() {
    return {
      name: "get_checklist",
      description:
        "Read the conformance checklist this inspector applies, with why each check matters. Call it when the visitor asks what is checked or how to make their own site conforming.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getChecklist(),
    };
  }
}

export const registerActions = SiteActions.registerActions;
