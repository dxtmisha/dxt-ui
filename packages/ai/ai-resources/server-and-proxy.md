---
name: server-and-proxy
description: Securely isolate server-side LLM requests per HTTP request, abort upstream streams on disconnect, and proxy browser AI requests over HTTP JSON/SSE using aiProviderEndpoint and AiEndpoint in @dxtmisha/ai. Use when building backend AI proxy endpoints or connecting browser AiChat/AiSingle clients without exposing API keys.
---

# Server-Side Usage & Browser Proxy (`AiEndpoint`)

Practical guide for keeping API keys secure on the server, isolating concurrent SSR/HTTP AI requests, and connecting browser clients via `aiProviderEndpoint` / `AiEndpoint` in `@dxtmisha/ai`.

> **Security & SSR Isolation**: Never expose real provider API keys or private system prompts in browser bundles (use `aiProviderEndpoint` on the client). Register providers once at server startup, instantiate a fresh `AiSingle` / `AiChat` **per HTTP request**, always pass `exitOnError: false`, and forward `request.signal` to cancel aborted streams.

---

## 1. Mandatory Security & SSR Isolation Rules

- **Never expose API keys or private system prompts in browser bundles**: Keep real provider credentials strictly on the server (or in environment variables). Use `aiProviderEndpoint` in browser code.
- **Register providers once, instantiate clients per request**: Call `AiProviders.add(...)` / `AiProviders.addList(...)` once at server startup. Create a new `AiSingle` or `AiChat` instance **inside each HTTP request handler** so concurrent users never share conversation history, prompts, or attachments.
- **Always pass `exitOnError: false`**: Prevent `ai.generate()` / `ai.generateResult()` from calling `process.exit()` on transient provider errors.
- **Forward `request.signal`**: Pass `request.signal` into generation/streaming methods so aborted HTTP connections immediately cancel upstream LLM requests and CLI processes.

---

## 2. Connecting Browser Clients (`aiProviderEndpoint`)

`AiEndpoint` implements the Vercel AI SDK v4 `LanguageModel` contract over HTTP JSON and Server-Sent Events (`text/event-stream`).

```typescript
import { AiChat, AiProviders, aiProviderEndpoint } from '@dxtmisha/ai'

AiProviders.add('endpoint', aiProviderEndpoint)

const chat = new AiChat({
  provider: 'endpoint',
  model: 'gpt-4o-mini',
  baseURL: '/api/chat',
  logger: false,
  options: {
    providerOptions: {
      endpoint: {
        credentials: 'include',
        headers: { 'x-client-version': '1.0.0' }
      }
    }
  }
})

for await (const chunk of chat.sendStream('Hello!')) {
  // Update UI state
}
```

### `AiEndpointOptions`
Can be passed via `options.providerOptions.endpoint` (or directly to `new AiEndpoint(config)`):
- `endpoint?: string` — backend URL (falls back to `AiConfigOptions.baseURL`).
- `method?: string` — HTTP method (defaults to `'POST'`).
- `credentials?: RequestCredentials` — e.g. `'include'` for session cookies.
- `headers?: Record<string, string>` — merged with `AiConfigOptions.headers`.
- `fetch?: typeof fetch` — custom fetch implementation (useful for SSR or tests).
- `buildBody?: (payload: AiEndpointRequestPayload) => unknown` — customize outgoing request body.
- `parseResponse?: (data: unknown) => AiEndpointResponsePayload` — customize non-streaming JSON response parsing.
- `parseSseEvent?: (data: string, event?: string) => AiEndpointStreamChunk | undefined` — customize SSE chunk parsing.

---

## 3. Backend Endpoint Protocol

### Request Payload (`AiEndpointRequestPayload`)
`AiEndpoint` sends JSON with:
```typescript
{
  model: string       // Resolved model ID (or 'default')
  stream: boolean     // true for streamText / sendStream, false for generateText / send
  prompt: unknown[]   // Serialized Vercel AI SDK v4 prompt messages
  options?: Record<string, unknown>
}
```

### Non-Streaming Response (`AiEndpointResponsePayload`)
Return `application/json` (or `text/plain`):
```json
{
  "text": "Assistant reply",
  "reasoning": "Optional thinking text",
  "finishReason": "stop",
  "usage": {
    "inputTokens": 12,
    "outputTokens": 24,
    "totalTokens": 36
  }
}
```

### Streaming Response (`text/event-stream`)
Emit SSE `data:` lines matching `AiEndpointStreamChunk`, ending with `data: [DONE]\n\n`:
```text
data: {"type":"reasoning","text":"Thinking..."}

data: {"type":"text","text":"Hello"}

data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":10,"outputTokens":5,"totalTokens":15}}

data: [DONE]
```
Error chunks use `{"type":"error","error":"..."}`.
