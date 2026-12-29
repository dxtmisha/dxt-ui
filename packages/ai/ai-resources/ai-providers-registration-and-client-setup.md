---
name: ai-providers-registration-and-client-setup
description: Register cloud and CLI providers in AiProviders and configure AiSingle, AiChat, and createAiByConfig options. Use when setting up AI providers (OpenAI, Claude, Gemini, DeepSeek, CLIs) or configuring retries, timeouts, image compression, and loggers.
---

# Providers & Setup (`@dxtmisha/ai`)

Practical guide for explicitly registering AI providers, configuring `AiSingle` / `AiChat` options, and initializing `@dxtmisha/ai` across Node.js, SSR, and browser environments.

> **Mandatory Explicit Registration**: `@dxtmisha/ai` does **not** bundle or auto-register provider SDKs. Register only the required provider wrappers in `AiProviders` before calling `AiSingle` or `AiChat` generation methods. Never import CLI/agent providers or `@dxtmisha/ai/config` in browser bundles.

---

## 1. Mandatory Rule: Explicit Provider Registration

`@dxtmisha/ai` does **not** bundle or auto-register provider SDKs. You **MUST** register only the required provider wrappers in `AiProviders` before calling `AiSingle` or `AiChat` generation methods.

```typescript
import {
  AiProviders,
  aiProviderOpenAi,
  aiProviderClaude,
  aiProviderGoogle,
  aiProviderDeepSeek
} from '@dxtmisha/ai'

// Register one by one
AiProviders.add('openai', aiProviderOpenAi)

// Or register multiple at once
AiProviders.addList({
  claude: aiProviderClaude,
  gemini: aiProviderGoogle,
  deepseek: aiProviderDeepSeek
})
```

- Provider SDKs (`@ai-sdk/openai`, `@ai-sdk/anthropic`, etc.) are dynamically imported only when first invoked and cached in an LRU cache (max `128` entries) keyed by `{ id, provider, key, baseURL, headers, options.providerOptions }`.
- If the SDK of a cloud provider cannot be loaded, the wrapper throws `ErrorCenterError` (`group: 'ai-providers'`, `code: 'sdkUnavailable'`) naming the package to install; the original import error is in `cause`.
- Other `AiProviders` helpers: `has(name)`, `get(name)`, `getAll()`, `getNames()`, `remove(name)`, `reset()`.

---

## 2. Cloud API Providers

| Wrapper | Peer Dependency | Default Base URL | Fallback Env Variable |
| :--- | :--- | :--- | :--- |
| `aiProviderOpenAi` | `@ai-sdk/openai` | OpenAI default | `OPENAI_API_KEY` |
| `aiProviderClaude` | `@ai-sdk/anthropic` | Anthropic default | `ANTHROPIC_API_KEY` |
| `aiProviderGoogle` | `@ai-sdk/google` | Google default | `GOOGLE_GENERATIVE_AI_API_KEY` |
| `aiProviderXai` | `@ai-sdk/xai` | xAI default | `XAI_API_KEY` |
| `aiProviderDeepSeek` | `@ai-sdk/openai` | `https://api.deepseek.com` | `DEEPSEEK_API_KEY` |
| `aiProviderGroq` | `@ai-sdk/openai` | `https://api.groq.com/openai/v1` | `GROQ_API_KEY` |
| `aiProviderOpenRouter` | `@ai-sdk/openai` | `https://openrouter.ai/api/v1` | `OPENROUTER_API_KEY` |
| `aiProviderQwen` | `@ai-sdk/openai` | `https://dashscope-intl.aliyuncs.com/compatible-mode/v1` | `DASHSCOPE_API_KEY` / `QWEN_API_KEY` |
| `aiProviderZai` | `@ai-sdk/openai` | `https://api.z.ai/api/paas/v4` | `ZAI_API_KEY` / `ZHIPU_API_KEY` |

> **Key Isolation**: OpenAI-compatible wrappers (`DeepSeek`, `Groq`, `OpenRouter`, `Qwen`, `Z.ai`) strictly isolate their API key lookup and **never** fall back to `OPENAI_API_KEY`.

---

## 3. Local CLI & Agent Providers (Node.js Only)

These wrappers spawn local CLI tools via `node:child_process` or wrap `@anthropic-ai/claude-agent-sdk` as Vercel AI SDK v4 `LanguageModel` instances. Never use them in browser bundles.

| Wrapper | Executable / SDK | `options.providerOptions` Key |
| :--- | :--- | :--- |
| `aiProviderAntigravity` | `agy` | `antigravity` |
| `aiProviderClaudeCli` | `claude` | `claudeCli` |
| `aiProviderClaudeAgent` | `@anthropic-ai/claude-agent-sdk` | `claudeAgent` |
| `aiProviderCodexCli` | `codex` | `codexCli` |
| `aiProviderCopilotCli` | `copilot` | `copilotCli` |
| `aiProviderCursorCli` | `agent` | `cursorCli` |
| `aiProviderGeminiCli` | `gemini` | `geminiCli` |
| `aiProviderOpenCodeCli` | `opencode` | `openCodeCli` |
| `aiProviderQwenCli` | `qwen` | `qwenCli` |

### CLI Provider Configuration Example

```typescript
import { AiSingle, AiProviders, aiProviderClaudeCli } from '@dxtmisha/ai'

AiProviders.add('claude-cli', aiProviderClaudeCli)

const ai = new AiSingle({
  provider: 'claude-cli',
  model: 'claude-sonnet-4-5',
  options: {
    providerOptions: {
      claudeCli: {
        cwd: process.cwd(),
        timeoutMs: 60000
      }
    }
  }
})
```

- **Claude Agent SDK (`aiProviderClaudeAgent`)**: `options.providerOptions.claudeAgent` also supports `cwd`, `permissionMode`, `allowDangerouslySkipPermissions`, `maxTurns`, `allowedTools`, `disallowedTools`, and `env` (automatically blocks `__proto__`, `constructor`, `prototype`).

---

## 4. Client Configuration (`AiConfigOptions` & `AiBaseConfigOptions`)

Both `AiSingle` and `AiChat` accept `AiBaseConfigOptions`:

- `id?: string` — optional cache key discriminator in `AiProviders` to isolate separate client instances with otherwise identical settings.
- `provider?: string` — name registered in `AiProviders`.
- `key?: string` — API key (overrides env fallback).
- `model?: string` — model identifier (e.g. `'gpt-4o-mini'`, `'claude-sonnet-4-5'`).
- `baseURL?: string` — custom API or endpoint URL.
- `headers?: Record<string, string>` — custom HTTP headers.
- `maxRetries?: number` — retry attempts on failure (defaults to `0`).
- `timeoutMs?: number` — request timeout in milliseconds.
- `compress?: AiImageCompressOptions | boolean` — image compression (`{ maxSize?: number; mime?: string }` or `true`/`false`).
- `logger?: boolean | AiLoggerHandler` — `true` (default console), `false` (disabled), or custom `(level, message, ...args) => void`.
- `options?: AiCallOptions` — Vercel AI SDK `CallSettings` (excluding `headers`) and `providerOptions`.
- `tools?: ToolSet`, `toolChoice?: ToolChoice<ToolSet>`, `stopWhen?: AiStopWhen` — initial tool configuration.

Runtime updates are available via `client.getConfig()` (`setProvider()`, `setKey()`, `setModel()`, `setBaseURL()`, `setHeaders()`, `setMaxRetries()`, `setTimeoutMs()`, `setCompress()`, `setLogger()`, `setOptions()`). Updating provider/key/baseURL/headers automatically invalidates the cached model client.

---

## 5. `design.config.json` Initialization (Node.js Only)

For Node.js CLI scripts and build tools using `@dxtmisha/config`, import `createAiByConfig` from the dedicated `@dxtmisha/ai/config` entry point:

```typescript
import { AiProviders, aiProviderAntigravity } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('antigravity-cli', aiProviderAntigravity)

const ai = createAiByConfig()
const result = await ai.generateResult('Summarize changes.', false)
```

> **Important**:
> - `@dxtmisha/ai/config` is separated from the main `@dxtmisha/ai` entry so `@dxtmisha/config` (`node:fs`) is never bundled into browser builds.
> - `createAiByConfig()` reads `aiType`, `aiKey`, `aiModel`, and `aiConfig` from `design.config.json`, but does **not** register providers in `AiProviders` automatically.
