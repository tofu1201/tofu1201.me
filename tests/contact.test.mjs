import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/contact.ts';

const message = { name: '測試', email: 'tofu@example.com', message: '測試訊息' };
const discord = { DISCORD_WEBHOOK_URL: 'https://example.org/mock' };
const telegram = { TELEGRAM_BOT_TOKEN: 'mock', TELEGRAM_CHAT_ID: 'mock' };

function submit(env, body = message) {
  const request = new Request('https://example.org/api/contact', {
    method: 'POST', body: JSON.stringify(body),
  });
  return onRequestPost({ request, env });
}

test('Invalid input and missing delivery configuration cannot report success', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => new Response());
  assert.equal((await submit(discord, { ...message, message: '  ' })).status, 400);
  assert.equal((await submit({})).status, 503);
  assert.equal(send.mock.callCount(), 0);
});

test('At least one notification service must accept the message', async t => {
  t.mock.method(globalThis, 'fetch', async url => {
    if (url === discord.DISCORD_WEBHOOK_URL) return new Response(null, { status: 429 });
    return Response.json({ ok: true });
  });
  assert.equal((await submit(discord)).status, 503);
  const result = await submit({ ...discord, ...telegram });
  assert.equal(result.status, 200);
  assert.deepEqual(await result.json(), { success: true });
});
