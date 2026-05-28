import { describe, expect, it } from "vitest";
import type { Env } from "./bindings";
import { createApp } from "./index";
import { FakeTelegramService } from "./services/telegram";

describe("POST /api/contact", () => {
  it("sends the message via the Telegram service and returns ok", async () => {
    const telegram = new FakeTelegramService();
    const app = createApp({ telegramFactory: () => telegram });

    const res = await app.request(
      "/api/contact",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ chatId: "123", text: "hello" }),
      },
      { TELEGRAM_WEBHOOK_BOT_TOKEN: "test-token" } satisfies Env,
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
    expect(telegram.sent).toEqual([{ chatId: "123", text: "hello" }]);
  });

  it("rejects an invalid body without sending anything", async () => {
    const telegram = new FakeTelegramService();
    const app = createApp({ telegramFactory: () => telegram });

    const res = await app.request("/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ chatId: "", text: "" }),
    });

    expect(res.status).toBe(400);
    expect(telegram.sent).toEqual([]);
  });
});
