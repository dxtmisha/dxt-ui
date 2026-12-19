import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/3. Multi-Turn Chat (AiChat)`}),`
`,c.jsxs(n.h1,{id:`multi-turn-chat-aichat`,children:[`Multi-Turn Chat (`,c.jsx(n.code,{children:`AiChat`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Use `,c.jsx(n.code,{children:`AiChat`}),` for stateful, multi-turn conversations. It automatically appends user and assistant messages to history, supports streaming turns, enforces configurable concurrency policies, and cleans up aborted/failed turns atomically.`]}),`
`,c.jsx(n.h2,{id:`basic-multi-turn-conversation`,children:`Basic Multi-Turn Conversation`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChat, AiProviders, aiProviderClaude } from '@dxtmisha/ai'

AiProviders.add('claude', aiProviderClaude)

const chat = new AiChat({
  provider: 'claude',
  key: process.env.ANTHROPIC_API_KEY,
  model: 'claude-sonnet-4-5',
  system: 'You are a helpful coding assistant.',
  maxMessages: 40,
  concurrency: 'queue',
  logger: false
})

const first = await chat.send('Hi! My name is Alex.')
const second = await chat.send('What is my name?') // Remembers "Alex"
`})}),`
`,c.jsxs(n.h2,{id:`streaming-chat-turns-sendstream--sendfullstream`,children:[`Streaming Chat Turns (`,c.jsx(n.code,{children:`sendStream`}),` & `,c.jsx(n.code,{children:`sendFullStream`}),`)`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const chunk of chat.sendStream('Write a short TypeScript debounce helper.')) {
  process.stdout.write(chunk)
}
`})}),`
`,c.jsx(n.p,{children:`For full typed events (reasoning, tool calls, final usage, and error events):`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`for await (const event of chat.sendFullStream('Refactor the helper with AbortSignal.')) {
  if (event.type === 'text') {
    process.stdout.write(event.text)
  } else if (event.type === 'tool-call') {
    console.log('Tool invoked:', event.toolName)
  } else if (event.type === 'finish') {
    console.log('\\nTurn usage:', event.result.usage)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`concurrency-policies`,children:`Concurrency Policies`}),`
`,c.jsx(n.p,{children:`Control what happens when a new turn is started while another turn is already in flight:`}),`
`,c.jsxs(n.p,{children:[`| Policy | Behavior |
| :--- | :--- |
| `,c.jsx(n.code,{children:`'reject'`}),` `,c.jsx(n.em,{children:`(default)`}),` | Rejects the overlapping turn immediately (`,c.jsx(n.code,{children:`status: 'error'`}),`). |
| `,c.jsx(n.code,{children:`'queue'`}),` | Serializes turns in FIFO order; each turn waits for the previous turn to finish. |
| `,c.jsx(n.code,{children:`'abort-previous'`}),` | Aborts the currently running turn and starts the new turn immediately. |
| `,c.jsx(n.code,{children:`'allow'`}),` | Runs overlapping turns concurrently (each stream tracks its own final result). |`]}),`
`,c.jsx(n.h2,{id:`aborting-active--queued-turns`,children:`Aborting Active & Queued Turns`}),`
`,c.jsxs(n.p,{children:[`Call `,c.jsx(n.code,{children:`chat.abort()`}),` to cancel the active turn (and any turns waiting in `,c.jsx(n.code,{children:`'queue'`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pending = chat.sendResult('Generate a very long report...')

// User clicks "Stop"
chat.abort()

const result = await pending
// result.status === 'aborted'
`})}),`
`,c.jsx(n.h2,{id:`managing--persisting-history`,children:`Managing & Persisting History`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Read current conversation history (ModelMessage[])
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
`,c.jsx(n.h2,{id:`per-turn-attachments`,children:`Per-Turn Attachments`}),`
`,c.jsxs(n.p,{children:[`Images or files added via `,c.jsx(n.code,{children:`getImages()`}),` / `,c.jsx(n.code,{children:`getFiles()`}),` before `,c.jsx(n.code,{children:`send()`}),` or `,c.jsx(n.code,{children:`sendStream()`}),` are attached to that turn and automatically cleared afterward so they are not resent on subsequent turns:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`chat.getImages().add({
  mime: 'image/png',
  url: 'https://example.com/error-dialog.png'
})

const diagnosis = await chat.send('Why is this dialog misaligned?')
// Next turn contains only text; the image is already recorded in history
const followUp = await chat.send('Give me the CSS fix.')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};