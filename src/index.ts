import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import type { Bindings, TelegramFactory } from "./bindings";
import { SendMessageRequest } from "./schemas/telegram";
import { HttpTelegramService } from "./services/telegram";

export type AppOptions = {
  telegramFactory?: TelegramFactory;
};

const defaultTelegramFactory: TelegramFactory = (botToken) =>
  new HttpTelegramService(botToken);

export const createApp = ({
  telegramFactory = defaultTelegramFactory,
}: AppOptions = {}) => {
  const app = new Hono<Bindings>();

  // Register the factory once; all downstream routes read it from hono's c.var.
  app.use("*", async (c, next) => {
    c.set("telegramFactory", telegramFactory);
    await next();
  });

  app.post(
    "/api/contact",
    zValidator("json", SendMessageRequest),
    async (c) => {
      const { chatId, text } = c.req.valid("json");

      await c.var
        .telegramFactory(c.env.TELEGRAM_WEBHOOK_BOT_TOKEN)
        .sendMessage({
          chatId,
          text,
        });

      return c.json({ ok: true });
    },
  );

  return app;
};

export default createApp();
