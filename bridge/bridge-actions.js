// The actions this site shares with other agent sites, through its action
// bridge. All three are public reads: they return only what this site's
// public page shows, or public files of the inspected site, so every site
// may call them. No write is shared.
import { CHECKLIST } from "../validator.js";
import { SITE_INFO, inspectSiteUrl } from "../inspector.js";

class BridgeActions {
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.getSiteStateAction());
    actions.register(BridgeActions.inspectSiteAction());
    actions.register(BridgeActions.getChecklistAction());
  }

  static getSiteStateAction() {
    return {
      name: "get_site_state",
      description:
        "Read what Agent Trust Inspector does, what it cannot do, and whether a key is needed. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({ ...SITE_INFO, lastReport: null }),
    };
  }

  static inspectSiteAction() {
    return {
      name: "inspect_site",
      description:
        "Inspect a published agentic website by URL: fetch its agent-manifest.json and network JSON and validate them against the open agentic web spec. Returns a trust score out of 100, whether it conforms, its agents, findings, and a call recommendation. Read-only.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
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
      execute: (args) => inspectSiteUrl(args.url),
    };
  }

  static getChecklistAction() {
    return {
      name: "get_checklist",
      description:
        "Read the conformance checklist this inspector applies, with why each check matters.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({ checklist: CHECKLIST }),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
