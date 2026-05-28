import { Hono } from "hono";
import { HttpTelegramService } from "./services/telegram";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.post("/api/contact", async (c) => {
  const telegram = new HttpTelegramService(c.env.TELEGRAM_BOT_TOKEN);

  await telegram.sendMessage({ chatId: "...", text: "..." });

  return c.json({ ok: true });
});

export default app;
