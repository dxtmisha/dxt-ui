---
name: single-request
description: Execute stateless one-shot LLM text generation, streaming, structured JSON schema output (Zod/Standard Schema/JSONSchema7), multimodal attachments, tool calling, and AbortSignal cancellation using AiSingle in @dxtmisha/ai. Use when running single-turn AI prompts, extracting typed JSON objects, or calling tools without conversation history.
---

# Single-Request Client (`AiSingle`)

Practical guide for stateless one-shot text generation, streaming, structured JSON output, multimodal attachments, and tool calling using `AiSingle` in `@dxtmisha/ai`.

> **CRITICAL (`exitOnError`)**: `ai.generate(contents, exitOnError = true)` defaults `exitOnError` to `true`, terminating the Node.js process on unrecoverable errors. In **web apps, servers, and libraries**, always pass `false` as the 2nd argument or use `ai.generateResult()` instead.

---

## 1. Basic Usage

Use `AiSingle` for stateless, single-turn requests:

```typescript
import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

AiProviders.add('openai', aiProviderOpenAi)

const ai = new AiSingle({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o-mini',
  maxRetries: 2,
  timeoutMs: 30000,
  logger: false
})

const text = await ai.generate('Explain TypeScript generics briefly.', false)
```

---

## 2. Full Result & Token Usage (`generateResult`)

Use `generateResult(contents?, exitOnError = false, abortSignal?)` when you need status, token usage, finish reason, tool calls, or error details:

```typescript
const result = await ai.generateResult('Summarize this text.', false)

if (result.status === 'success') {
  // result.text, result.usage, result.finishReason, result.toolCalls, result.toolResults
} else {
  // result.status: 'error' | 'aborted' | 'no-model'
  // result.error contains the captured failure or abort reason
}
```

Cumulative token usage across requests is available via `ai.getTotalUsage()` (`{ inputTokens, outputTokens, totalTokens, requests }`), and the latest snapshot via `ai.getLastResult()`.

---

## 3. Streaming (`generateStream` & `generateFullStream`)

### Text-Only Stream
```typescript
for await (const chunk of ai.generateStream('Write a haiku about TypeScript.', abortSignal)) {
  process.stdout.write(chunk)
}
```

### Typed Event Stream (`AiStreamEvent`)
Emits `'text'`, `'reasoning'`, `'tool-call'`, `'tool-result'`, `'finish'`, and `'error'` events:

```typescript
for await (const event of ai.generateFullStream('Solve 17 * 24 step by step.', abortSignal)) {
  if (event.type === 'reasoning') {
    console.log('[thinking]', event.text)
  } else if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('\nUsage:', event.result.usage)
  } else if (event.type === 'error') {
    console.error('Stream error:', event.error)
  }
}
```

---

## 4. Structured JSON Output (`generateObject` & `generateObjectResult`)

Pass a **Zod**, **Standard Schema**, **Vercel AI SDK `Schema`**, **`JSONSchema7`**, or **`AiSchemaOptions`** (`{ schema, name?, description? }`) to receive a validated typed object:

```typescript
import { z } from 'zod'

const ReviewSchema = z.object({
  score: z.number(),
  summary: z.string(),
  issues: z.array(z.string())
})

const review = await ai.generateObject(ReviewSchema, 'Review this diff...', false)
// review: { score: number; summary: string; issues: string[] } | undefined

const fullResult = await ai.generateObjectResult(ReviewSchema, 'Review this diff...', false)
// fullResult.output contains the parsed object when fullResult.status === 'success'
```

---

## 5. System Prompt, Context, Attachments & Tools

`AiSingle` exposes dedicated managers inherited from `AiBase`:

```typescript
// System prompt (`AiPrompt`: add, get, reset, toSystem)
ai.getPrompt().add('You are a concise code reviewer.')

// Extra text context (`AiContents`: add, get, reset, toParts)
ai.getContents().add('File: src/auth.ts')

// Image attachments (`AiImages`: add, get, reset, compress, compressItem)
ai.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/screenshot.png'
})

// File attachments (`AiFiles`: add, get, reset, toParts)
ai.getFiles().add({
  mime: 'application/pdf',
  url: 'https://example.com/spec.pdf'
})

const reply = await ai.generate('Compare the screenshot against the spec.', false)

// Clear accumulated prompt, contents, images, and files before reusing the instance
ai.reset()
```

- **Manual Reset Required**: Unlike `AiChat`, `AiSingle` does **not** automatically clear `prompt`, `contents`, `images`, or `files` after `generate*()` — call `ai.reset()` (or `getImages().reset()`, etc.) before reusing the instance.
- **Image Compression & URL Validation**: When `compress` is enabled (default `1280px` max side), `AiImages` compresses via browser `resizeImage` before requests and gracefully falls back to the original image in SSR/Node. Invalid file/image URLs are reported to `ErrorCenter` (`group: 'ai-files'`, `code: 'invalidUrl'`) rather than throwing.

### Tool Calling (`getTools`)
```typescript
import { tool } from 'ai'
import { z } from 'zod'

ai.getTools()
  .add('getWeather', tool({
    description: 'Get current weather for a city',
    inputSchema: z.object({ city: z.string() }),
    execute: async ({ city }) => ({ city, temperatureC: 28, condition: 'sunny' })
  }))
  .setStopWhen(5) // Max tool-calling steps (defaults to AI_DEFAULT_TOOL_MAX_STEPS = 5)
  .setToolChoice('auto')

const answer = await ai.generate('What is the weather in Ho Chi Minh City?', false)
```

---

## 6. Cancellation (`AbortSignal`)

Pass an `AbortSignal` to any generation or streaming method to cancel in-flight requests and retries:

```typescript
const controller = new AbortController()
setTimeout(() => controller.abort(new Error('Timeout')), 5000)

const result = await ai.generateResult('Long analysis...', false, controller.signal)
// result.status === 'aborted'
```
