import { TelegramService } from "./services/telegram";

/**
 * Builds a Telegram service bound to a specific bot token, so each route can
 * notify through its own bot. The matching chat id is passed per message.
 */
export type TelegramFactory = (botToken: string) => TelegramService;

export type Bindings = {
  Bindings: Env;
  Variables: { telegramFactory: TelegramFactory };
};
