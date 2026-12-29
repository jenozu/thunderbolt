// Request recorder: a stand-in for an AI model. It has no intelligence.
// It saves every chat request it receives, then returns fixed text.
// If the last message is from the user, contains "Draft", and the app offered the
// `skill` tool, it returns a scripted request for the volunteer-update skill.
// Usage: node recorder.mjs <output-folder> [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const out = path.resolve(process.argv[2] ?? 'captures');
const port = Number(process.argv[3] ?? 18993);
fs.mkdirSync(out, { recursive: true });
let n = 0;
http.createServer((req, res) => {
  let raw = '';
  req.on('data', (d) => (raw += d));
  req.on('end', () => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', '*');
    if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
    if (req.url.endsWith('/models')) {
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify({ object: 'list', data: [{ id: 'request-recorder', object: 'model' }] }));
    }
    const body = JSON.parse(raw || '{}');
    n += 1;
    fs.writeFileSync(path.join(out, `request-${String(n).padStart(2, '0')}.json`), JSON.stringify(body, null, 2));
    const base = { id: 'r' + n, object: 'chat.completion', created: 0, model: 'request-recorder' };
    const last = body.messages?.at(-1);
    const text = typeof last?.content === 'string' ? last.content : JSON.stringify(last?.content ?? '');
    const offered = (body.tools ?? []).map((t) => t.function?.name);
    const askForSkill = last?.role === 'user' && /Draft/.test(text) && offered.includes('skill');
    const reply = last?.role === 'tool'
      ? '[Recorder] The tool result came back to me, and I would now write the final answer.'
      : '[Recorder] Request received. I am a test stand-in, not an AI model.';
    if (!body.stream) {
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify({ ...base, choices: [{ index: 0, message: { role: 'assistant', content: reply }, finish_reason: 'stop' }], usage: { prompt_tokens: 1, completion_tokens: 1, total_tokens: 2 } }));
    }
    res.setHeader('content-type', 'text/event-stream');
    const send = (delta, finish_reason = null) => res.write('data: ' + JSON.stringify({ ...base, object: 'chat.completion.chunk', choices: [{ index: 0, delta, finish_reason }] }) + '\n\n');
    if (askForSkill) {
      send({ role: 'assistant', tool_calls: [{ index: 0, id: 'call_' + n, type: 'function', function: { name: 'skill', arguments: JSON.stringify({ name: 'volunteer-update' }) } }] });
      send({}, 'tool_calls');
    } else {
      send({ role: 'assistant', content: reply });
      send({}, 'stop');
    }
    res.end('data: [DONE]\n\n');
  });
}).listen(port, '127.0.0.1', () => console.log('Recorder on http://127.0.0.1:' + port + '/v1, saving to ' + out));
