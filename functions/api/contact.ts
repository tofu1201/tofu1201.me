interface Env {
  DISCORD_WEBHOOK_URL?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

export async function onRequestPost({ request, env }: { request: Request; env: Env }) {
  const data = await request.json().catch(() => null) as Record<string, unknown> | null;
  const field = (key: string) => typeof data?.[key] === 'string' ? data[key].trim() : '';
  const name = field('name');
  const email = field('email');
  const message = field('message');
  if (!name || name.length > 80 || !/^\S+@\S+$/.test(email) || email.length > 254 || !message || message.length > 1000) {
    return Response.json({ success: false, error: '請檢查留言欄位。' }, { status: 400 });
  }

  const deliveries: Promise<Response>[] = [];
  const post = (url: string, payload: unknown) => fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(10000),
  });

  if (env.DISCORD_WEBHOOK_URL) {
    deliveries.push(post(env.DISCORD_WEBHOOK_URL, {
      embeds: [{
        title: 'tofu1201.me 收到新留言',
        color: 0xffda52,
        fields: [
          { name: '姓名或暱稱', value: name },
          { name: '電子郵件', value: email },
          { name: '留言內容', value: message },
        ],
        timestamp: new Date().toISOString(),
      }],
    }));
  }
  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    deliveries.push(post(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      chat_id: env.TELEGRAM_CHAT_ID,
      text: `tofu1201.me 收到新留言\n姓名或暱稱　${name}\n電子郵件　${email}\n留言內容\n${message}`,
    }));
  }

  const results = await Promise.allSettled(deliveries);
  const success = results.some(result => result.status === 'fulfilled' && result.value.ok);
  return Response.json({ success }, { status: success ? 200 : 503 });
}
