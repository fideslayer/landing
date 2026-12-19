import { useState } from "react";
import copyIcon from "../icons/copy.svg";
import { Icon } from "./icon";

export const MCP_URL = "https://mcp.fideslayer.com/mcp";

export const AGENT_PROMPT = `Connect the FidesLayer MCP server at ${MCP_URL}. For this pull request, list the FidesLayer Flows, pick the ones that cover the change, run each in my environment, and submit the step results with evidence. Then report the GO or NO-GO verdict from the validation check.`;

type CopyState = "idle" | "copied" | "failed";

const STATUS_TEXT: Record<CopyState, string> = {
  idle: "",
  copied: "Agent prompt copied to the clipboard.",
  failed: "Copy failed. Select the MCP address and copy it instead.",
};

export function CopyAgentPrompt() {
  const [state, setState] = useState<CopyState>("idle");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <span className="copy-control">
      <button type="button" className="copy-button" onClick={copyPrompt}>
        <Icon src={copyIcon} width={16} height={16} />
        <span className="label">
          {state === "copied" ? "Copied" : "For developers: copy agent prompt"}
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {STATUS_TEXT[state]}
      </span>
    </span>
  );
}
