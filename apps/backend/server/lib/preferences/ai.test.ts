import { expect, test } from "bun:test";
import { merge } from "./migrate";
import { aiSchema } from "./schema";

test("AI preferences preserve old accounts and other settings", () => {
  expect(merge({}).ai.provider).toBe("off");
  for (const provider of ["off", "openai", "claude"] as const) {
    const prefs = merge({ ai: { provider }, reminders: { enabled: false } });
    expect(prefs.ai.provider).toBe(provider);
    expect(prefs.reminders.enabled).toBe(false);
  }
  expect(aiSchema.safeParse({ provider: "unknown" }).success).toBe(false);
});
