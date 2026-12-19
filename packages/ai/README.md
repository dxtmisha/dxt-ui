# @dxtmisha/ai

[![npm version](https://badge.fury.io/js/@dxtmisha%2Fai.svg)](https://www.npmjs.com/package/@dxtmisha/ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)

`@dxtmisha/ai` is a unified, provider-agnostic TypeScript AI client layer built on the Vercel AI SDK. It supports stateless single-request generation, stateful multi-turn conversations, streaming, structured JSON outputs, tool calling, multimodal attachments, and lazy adapters for cloud LLM APIs, local coding CLIs, and browser-safe HTTP/SSE proxy backends.

## Why this library?

Integrating multiple LLM providers, managing conversation history, compressing multimodal attachments, handling retries/timeouts, and proxying browser requests without exposing API keys often leads to duplicated boilerplate and brittle provider-specific code.

`@dxtmisha/ai` solves this with clean, modular abstractions (`AiSingle`, `AiChat`, `AiProviders`, `AiEndpoint`, and `createAiByConfig`). Providers are registered explicitly on demand so your bundle only includes the adapters you actually use, while request state, concurrency policies, and token usage tracking work uniformly across Node.js, SSR, and browser runtimes.

## What does it do?

For **single-request generation (`AiSingle`)** — executes stateless prompts with `generate()`, `generateResult()`, `generateStream()`, and schema-validated `generateObject()` (Zod / JSON Schema), with built-in support for `AbortSignal`, retries, timeouts, image/file attachments, and tool calling.

For **multi-turn conversations (`AiChat`)** — manages stateful chat sessions with message history, rollback/editing, response regeneration, concurrency policies, lifecycle callbacks (`AiChatCallbacks`), and JSON session serialization.

For **explicit provider registration (`AiProviders`)** — lazy-registers cloud adapters (`aiProviderOpenAi`, `aiProviderClaude`, `aiProviderGoogle`, `aiProviderDeepSeek`, `aiProviderXai`, `aiProviderGroq`, `aiProviderOpenRouter`, `aiProviderQwen`, `aiProviderZai`), Agent SDK, and local CLI providers without bundling unused SDKs.

For **server-side isolation & browser proxy (`AiEndpoint` / `aiProviderEndpoint`)** — proxies browser AI requests over HTTP JSON/SSE streams to backend handlers while keeping provider API keys strictly on the server.

## Installation

```bash
npm install @dxtmisha/ai
```

## Quick Start

```typescript
import { AiSingle, AiProviders, aiProviderOpenAi } from '@dxtmisha/ai'

// 1. Register only the providers you need
AiProviders.add('openai', aiProviderOpenAi)

// 2. Initialize the client
const ai = new AiSingle({
  provider: 'openai',
  key: process.env.OPENAI_API_KEY,
  model: 'gpt-4o-mini',
  maxRetries: 2,
  timeoutMs: 30000
})

// 3. Generate a response (pass exitOnError = false in apps/servers)
const result = await ai.generateResult('Explain TypeScript generics briefly.', false)

if (result.status === 'success') {
  console.log(result.text)
}
```

## Principles

- **Explicit Registration** — zero automatic SDK bundling; register only the provider adapters your environment uses.
- **Provider-Agnostic API** — switch between OpenAI, Claude, Gemini, DeepSeek, local CLIs, or SSE proxies without rewriting application logic.
- **SSR & Browser Safety** — per-request isolation on servers and key-free HTTP/SSE proxy support on the client.
- **TypeScript-First** — strict typing across options, messages, schemas, stream chunks, and token usage metadata.

## Documentation

Full API reference, examples, and guides:

**[📖 https://dxtmisha.github.io/dxt-ui/](https://dxtmisha.github.io/dxt-ui/)**

## License

[MIT](LICENSE)
