---
name: ai-multi-turn-chat-streaming-and-session-persistence
description: Stateful multi-turn conversations with AiChat, streaming, concurrency policies, message editing, AiChatCallbacks, and JSON session persistence. Use when building chat UIs, multi-turn LLM history, or abortable/queued chat turns. For stateless prompts use @dxtmisha/ai:ai-single-request-generation-and-structured-output.md.
---

# Multi-Turn Chat Client (`AiChat`)

Practical guide for stateful multi-turn conversations, streaming, concurrency control, message editing/regeneration, lifecycle callbacks, and session persistence using `AiChat` in `@dxtmisha/ai`.

> Use `AiChat` for stateful multi-turn conversations (use `AiSingle` for stateless one-shot requests). Per-turn images, files, and contents are **automatically cleared** after each `send*()` call.

---

## 1. Initialization (`AiChatConfigOptions`)

`AiChat` extends `AiBase` with conversation history (`AiMessages`), concurrency control (`AiChatLifecycle`), lifecycle callbacks, and session serialization.

```typescript
import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  maxMessages: 40,
  trimToUserStart: true,
  concurrency: 'queue', // 'reject' (default) | 'abort-previous' | 'queue' | 'allow'
  commitPartialOnAbort: false,
  logger: false
})

chat.getPrompt().add('You are a helpful coding assistant.')

const first = await chat.send('Hi! My name is Alex.')
const second = await chat.send('What is my name?') // Remembers "Alex"
```

---

## 2. Sending Turns & Streaming

- `send(contents?, exitOnError = false, abortSignal?)`: Returns `Promise<string>`.
- `sendResult(contents?, exitOnError = false, abortSignal?)`: Returns `Promise<AiGenerateResult>`.
- `sendObject<TOutput>(schema, contents?, exitOnError = false, abortSignal?)`: Returns `Promise<TOutput | undefined>`.
- `sendObjectResult<TOutput>(schema, contents?, exitOnError = false, abortSignal?)`: Returns `Promise<AiGenerateResult<TOutput>>`.
- `sendStream(contents?, abortSignal?)`: Async generator yielding text chunks (`string`).
- `sendFullStream(contents?, abortSignal?)`: Async generator yielding `AiStreamEvent` (`'text'`, `'reasoning'`, `'tool-call'`, `'tool-result'`, `'finish'`, `'error'`).

```typescript
for await (const event of chat.sendFullStream('Refactor this helper.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'finish') {
    console.log('Usage:', event.result.usage)
  }
}
```

### Per-Turn Attachments & Atomic History
- **Attachments**: Images, files, and contents added via `chat.getImages()`, `chat.getFiles()`, and `chat.getContents()` before a `send*()` call are attached to that user turn and **automatically cleared on commit** so they are not re-sent on subsequent turns.
- **Atomic Updates**: Failed or aborted `send*()`, `regenerate*()`, and `editMessage*()` turns leave `AiMessages` untouched (except partial streamed text when `commitPartialOnAbort: true`). Unlike `AiSingle.generate()`, `AiChat.send()` defaults `exitOnError` to `false`.

---

## 3. Concurrency Policies & Aborting

Control overlapping `send*()`, `regenerate*()`, and `editMessage*()` calls:

| Policy | Behavior |
| :--- | :--- |
| `'reject'` *(default)* | Rejects the overlapping call immediately (`status: 'error'`). |
| `'queue'` | Serializes turns in FIFO order. |
| `'abort-previous'` | Aborts the active turn and starts the new one immediately. |
| `'allow'` | Runs overlapping turns concurrently. |

Use `chat.abort(reason?)` to cancel the active turn (and any queued turns). Set `commitPartialOnAbort: true` (or `chat.setCommitPartialOnAbort(true)`) if partial streamed assistant text should be saved to history on abort.

---

## 4. Regenerating & Editing Messages

- `regenerate(exitOnError = false, abortSignal?)` / `regenerateResult(...)` / `regenerateStream(abortSignal?)` / `regenerateFullStream(abortSignal?)`: Removes the last assistant response and re-runs the last user turn atomically on success.
- `editMessage(index, contents, exitOnError = false, abortSignal?)` / `editMessageResult(...)` / `editMessageStream(index, contents, abortSignal?)` (there is no full-stream variant): Truncates history after `index`, updates the user message at `index`, and generates a fresh assistant response atomically on success.

---

## 5. Headless Lifecycle Callbacks (`AiChatCallbacks`)

Observe chat state in reactive UI frameworks (Vue, React, etc.) without tight coupling:

```typescript
chat.setCallbacks({
  onMessagesChange: (messages, entries) => { /* sync UI list */ },
  onStatusChange: (status) => { /* 'idle' | 'loading' | 'streaming' | 'error' */ },
  onToolCall: (toolCall) => { /* tool started */ },
  onToolResult: (toolResult) => { /* tool finished */ },
  onFinish: (result) => { /* turn finished */ },
  onError: (error) => { /* handle error */ }
})
```

Inspect state directly via `chat.getStatus()`, `chat.isGenerating()`, and `chat.getMessages()` (supports `getEntries()` with `id`, `createdAt`, `usage`, `model`, plus `getLastUserIndex()`).

---

## 6. Session Persistence & Reset

Serialize and restore the full chat session (`AiChatSnapshot`: `version`, `system`, `messages`, `maxMessages`, `trimToUserStart`, `totalUsage`):

```typescript
// Save session
const snapshot = chat.toJSON()
localStorage.setItem('chat-session', JSON.stringify(snapshot))

// Restore session
const restored = new AiChat({ provider: 'claude', model: 'claude-sonnet-4-5', logger: false })
restored.fromJSON(JSON.parse(localStorage.getItem('chat-session')!))

// Clear only conversation messages (keeps system prompt & tools)
restored.resetMessages()

// Full reset (clears messages, system prompt, contents, images, files)
restored.reset()
```
