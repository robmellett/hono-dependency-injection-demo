import { Hono } from "hono";
import { HttpTelegramService } from "./services/telegram";
import { SendMessageRequest } from "./schemas/telegram";
import { zValidator } from "@hono/zod-validator";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/api/contact", zValidator("json", SendMessageRequest), async (c) => {
  const telegram = new HttpTelegramService(c.env.TELEGRAM_BOT_TOKEN);

  await telegram.sendMessage({ chatId: "...", text: "..." });

  return c.json({ ok: true });
});

export default app;
