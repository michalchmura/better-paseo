import type { ComponentType } from "react";
// A namespace import: the SDK types this plugin builds against do not declare
// `AssistantMessage`, and a host without it injects the module without the key.
import * as HostUi from "@getpaseo/plugin/client/ui";

export interface HostAssistantMessageProps {
  text: string;
  /** The agent that wrote the reply; the renderers' actions reach it. */
  agentId: string;
}

/**
 * The host's `AssistantMessage`, or null on a host without it. It draws a reply
 * the way the agent's tab does: every installed plugin's timeline transformers
 * and renderers first (genui's ```ui cards), Markdown for the rest. A plugin
 * cannot do that itself, since the SDK does not expose other plugins' renderers.
 */
export function resolveAssistantMessage(runtime: unknown): ComponentType<HostAssistantMessageProps> | null {
  if (runtime === null || (typeof runtime !== "object" && typeof runtime !== "function")) return null;
  // `in` first: a module namespace that lacks the export may refuse the read.
  if (!("AssistantMessage" in runtime)) return null;
  const candidate = (runtime as Record<string, unknown>).AssistantMessage;
  return typeof candidate === "function" ? (candidate as ComponentType<HostAssistantMessageProps>) : null;
}

/** Read once: a host provides it for the whole session or not at all. */
export const HOST_ASSISTANT_MESSAGE = resolveAssistantMessage(HostUi);
