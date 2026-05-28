import type { TelegramService } from "./services/telegram";

// Re-export the generated global `Env` so the rest of the app imports bindings
// from one place. Regenerate with `pnpm cf-typegen` after editing wrangler.jsonc
// or .dev.vars.
export type { Env };

/**
 * Builds a Telegram service bound to a specific bot token, so each route can
 * notify through its own bot. The matching chat id is passed per message.
 */
export type TelegramFactory = (botToken: string) => TelegramService;

export type Bindings = {
  Bindings: Env;
  Variables: { telegramFactory: TelegramFactory };
};
