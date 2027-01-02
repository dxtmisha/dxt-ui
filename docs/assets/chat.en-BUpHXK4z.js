import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/3. Multi-Turn Chat (AiChat)`}),`
`,c.jsxs(t.h1,{id:`multi-turn-chat-aichat`,children:[`Multi-Turn Chat (`,c.jsx(t.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Use `,c.jsx(t.code,{children:`AiChat`}),` for stateful, multi-turn conversations. It automatically appends user and assistant messages to history, supports streaming turns, enforces configurable concurrency policies, and cleans up aborted/failed turns atomically.`]}),`
`,c.jsx(t.h2,{id:`basic-multi-turn-conversation`,children:`Basic Multi-Turn Conversation`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

chat.getPrompt().add('You are a helpful coding assistant.')

const first = await chat.send('Hi! My name is Alex.')
const second = await chat.send('What is my name?') // Remembers "Alex"
`})}),`
`,c.jsxs(t.h2,{id:`streaming-chat-turns-sendstream--sendfullstream`,children:[`Streaming Chat Turns (`,c.jsx(t.code,{children:`sendStream`}),` & `,c.jsx(t.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Write a short TypeScript debounce helper.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(t.p,{children:`For full typed events (reasoning, tool calls, final usage, and error events):`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Refactor the helper with AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Tool invoked:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nTurn usage:', event.result.usage)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`concurrency-policies`,children:`Concurrency Policies`}),`
`,c.jsx(t.p,{children:`Control what happens when a new turn is started while another turn is already in flight:`}),`
`,c.jsxs(t.p,{children:[`| Policy | Behavior |
| :--- | :--- |
| `,c.jsx(t.code,{children:`'reject'`}),` `,c.jsx(t.em,{children:`(default)`}),` | Rejects the overlapping turn immediately (`,c.jsx(t.code,{children:`status: 'error'`}),`). |
| `,c.jsx(t.code,{children:`'queue'`}),` | Serializes turns in FIFO order; each turn waits for the previous turn to finish. |
| `,c.jsx(t.code,{children:`'abort-previous'`}),` | Aborts the currently running turn and starts the new turn immediately. |
| `,c.jsx(t.code,{children:`'allow'`}),` | Runs overlapping turns concurrently (each stream tracks its own final result). |`]}),`
`,c.jsx(t.h2,{id:`aborting-active--queued-turns`,children:`Aborting Active & Queued Turns`}),`
`,c.jsxs(t.p,{children:[`Call `,c.jsx(t.code,{children:`chat.abort()`}),` to cancel the active turn (and any turns waiting in `,c.jsx(t.code,{children:`'queue'`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Generate a very long report...')

// User clicks "Stop"
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(t.h2,{id:`managing--persisting-history`,children:`Managing & Persisting History`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Read current conversation history (ModelMessage[])
const history = chat.getMessages().getList()

// Persist to database or localStorage
const serialized = JSON.stringify(history)

// Restore in a new session
const restoredChat = new AiChat({
  provider: 'claude',
  model: 'claude-sonnet-4-5',
  history: JSON.parse(serialized),
  logger: false
})

// Clear only conversation messages (keeps system prompt & tools)
restoredChat.clearHistory()

// Full reset (clears history, attachments, prompt, and contents)
restoredChat.reset()
`})}),`
`,c.jsx(t.h2,{id:`per-turn-attachments`,children:`Per-Turn Attachments`}),`
`,c.jsxs(t.p,{children:[`Images or files added via `,c.jsx(t.code,{children:`getImages()`}),` / `,c.jsx(t.code,{children:`getFiles()`}),` before `,c.jsx(t.code,{children:`send()`}),` or `,c.jsx(t.code,{children:`sendStream()`}),` are attached to that turn and automatically cleared afterward so they are not resent on subsequent turns:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Why is this dialog misaligned?')
// Next turn contains only text; the image is already recorded in history
const followUp = await chat.send('Give me the CSS fix.')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};