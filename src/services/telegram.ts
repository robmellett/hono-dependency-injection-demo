export interface SendTelegramMessage {
  chatId: string;
  text: string;
}

export interface TelegramService {
  sendMessage(message: SendTelegramMessage): Promise<void>;
}

export class HttpTelegramService implements TelegramService {
  constructor(private readonly botToken: string) {}

  async sendMessage(message: SendTelegramMessage): Promise<void> {
    const res = await fetch(
      `https://api.telegram.org/bot${this.botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          chat_id: message.chatId,
          text: message.text,
        }),
      },
    );

    if (!res.ok) {
      throw new Error(
        `Telegram API request failed: ${res.status} ${res.statusText}`,
      );
    }
  }
}

export class FakeTelegramService implements TelegramService {
  readonly sent: SendTelegramMessage[] = [];

  async sendMessage(message: SendTelegramMessage): Promise<void> {
    this.sent.push(message);
  }
}
