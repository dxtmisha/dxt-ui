# Multi-Turn Chat Client (`AiChat`)

Guidance for AI coding assistants on using `AiChat` for stateful multi-turn conversations, streaming, concurrency control, message editing/regeneration, lifecycle callbacks, and session persistence.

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

- `send(contents?, abortSignal?)`: Returns `Promise<string>`.
- `sendResult(contents?, exitOnError?, abortSignal?)`: Returns `Promise<AiGenerateResult>`.
- `sendObject<TOutput>(schema, contents?, exitOnError?, abortSignal?)`: Returns `Promise<TOutput | undefined>`.
- `sendObjectResult<TOutput>(schema, contents?, exitOnError?, abortSignal?)`: Returns `Promise<AiGenerateResult<TOutput>>`.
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

### Per-Turn Attachments
Images, files, and contents added via `chat.getImages()`, `chat.getFiles()`, and `chat.getContents()` before a `send*()` call are attached to that user turn and **automatically cleared** afterward so they are not re-sent on subsequent turns.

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

- `regenerate(abortSignal?)` / `regenerateResult(...)` / `regenerateStream(...)` / `regenerateFullStream(...)`: Removes the last assistant response and re-runs the last user turn.
- `editMessage(index, newContent, abortSignal?)` / `editMessageResult(...)` / `editMessageStream(...)`: Truncates history after `index`, updates the user message at `index`, and generates a fresh assistant response.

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

Inspect state directly via `chat.getStatus()`, `chat.isGenerating()`, and `chat.getMessages()`.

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
