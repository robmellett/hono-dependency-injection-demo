// apps/api/src/schemas/telegram.ts
import { z } from "zod";

export const SendMessageRequest = z.object({
  chatId: z.string().min(1),
  text: z.string().min(1).max(4096), // Telegram's per-message limit
});

export type SendMessageRequest = z.infer<typeof SendMessageRequest>;
