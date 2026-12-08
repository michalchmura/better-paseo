/**
 * The Tasks reply hands a ```ui reply to the host's AssistantMessage, which
 * runs genui's renderers. On a host without it nothing is resolved and the
 * reply stays Markdown.
 */
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.doUnmock("@getpaseo/plugin/client/ui");
});

async function load(withComponent: boolean) {
  vi.resetModules();
  const AssistantMessage = vi.fn(() => null);
  vi.doMock("@getpaseo/plugin/client/ui", () =>
    withComponent ? { Icon: () => null, AssistantMessage } : { Icon: () => null },
  );
  const module = await import("../../client/ui/host-assistant-message");
  return { module, AssistantMessage };
}

describe("host assistant message", () => {
  it("is absent on a host without AssistantMessage", async () => {
    const { module } = await load(false);
    expect(module.HOST_ASSISTANT_MESSAGE).toBeNull();
  });

  it("is the host's component when it provides one", async () => {
    const { module, AssistantMessage } = await load(true);
    expect(module.HOST_ASSISTANT_MESSAGE).toBe(AssistantMessage);
  });

  it("ignores a non-component value", async () => {
    const { module } = await load(false);
    expect(module.resolveAssistantMessage({ AssistantMessage: "nope" })).toBeNull();
    expect(module.resolveAssistantMessage(null)).toBeNull();
  });
});
