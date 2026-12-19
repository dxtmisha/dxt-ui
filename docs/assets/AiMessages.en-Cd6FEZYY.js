import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiMessages - Conversation History Manager`}),`
`,c.jsx(n.h1,{id:`aimessages-class`,children:`AiMessages Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiMessages`}),` class manages multi-turn conversation history (`,c.jsx(n.code,{children:`ModelMessage[]`}),` paired with serializable `,c.jsx(n.code,{children:`AiMessageEntry`}),` metadata) for `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` chat sessions. It supports defensive cloning, role helpers, user-turn lookup, rollback/branching, JSON serialization, and sliding-window truncation via `,c.jsx(n.code,{children:`maxMessages`}),` and `,c.jsx(n.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Defensive Cloning`}),` — clones incoming and outgoing `,c.jsx(n.code,{children:`ModelMessage`}),` objects and content part arrays so external mutations never corrupt stored history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Metadata Tracking`}),` — stores `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`createdAt`}),`, `,c.jsx(n.code,{children:`usage`}),`, and `,c.jsx(n.code,{children:`model`}),` per entry via `,c.jsx(n.code,{children:`AiMessageEntry`}),` and `,c.jsx(n.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sliding-Window Trimming`}),` — enforces `,c.jsx(n.code,{children:`maxMessages`}),` (positive finite integers), removes leading orphan `,c.jsx(n.code,{children:`'tool'`}),` messages, and optionally drops leading non-`,c.jsx(n.code,{children:`'user'`}),` turns when `,c.jsx(n.code,{children:`trimToUserStart`}),` is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Rollback & Serialization`}),` — supports `,c.jsx(n.code,{children:`removeLast()`}),`, `,c.jsx(n.code,{children:`updateAt()`}),`, `,c.jsx(n.code,{children:`truncateFrom()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, and `,c.jsx(n.code,{children:`fromJSON()`}),` for persistent multi-turn chat sessions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: ModelMessage[] = []`}),` — initial conversation messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — optional sliding-window message limit (positive finite integers only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart: boolean = false`}),` — whether trimming drops leading non-`,c.jsx(n.code,{children:`'user'`}),` messages.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isEmpty(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when the conversation history contains no messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTrimToUserStart(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when leading non-`,c.jsx(n.code,{children:`'user'`}),` messages are dropped during trimming.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`reading-history`,children:`Reading History`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): ModelMessage[]`}),` — Returns a defensive copy of all stored `,c.jsx(n.code,{children:`ModelMessage`}),` items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntries(): AiMessageEntry[]`}),` — Returns defensive copies of all stored `,c.jsx(n.code,{children:`AiMessageEntry`}),` records with metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Returns a defensive copy of the entry at `,c.jsx(n.code,{children:`index`}),`, or `,c.jsx(n.code,{children:`undefined`}),` if out of bounds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLast(): ModelMessage | undefined`}),` — Returns a defensive copy of the most recent message, or `,c.jsx(n.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUserIndex(): number`}),` — Returns the zero-based index of the most recent `,c.jsx(n.code,{children:`'user'`}),` message, or `,c.jsx(n.code,{children:`-1`}),` if none exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Returns the current number of stored messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxMessages(): number | undefined`}),` — Returns the configured `,c.jsx(n.code,{children:`maxMessages`}),` limit, if set.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`updating--appending`,children:`Updating & Appending`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(messages?: ModelMessage[]): this`}),` — Replaces the entire history with cloned copies of `,c.jsx(n.code,{children:`messages`}),` (defaults to `,c.jsx(n.code,{children:`[]`}),`) and applies trimming.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Replaces the entire history with cloned copies of `,c.jsx(n.code,{children:`AiMessageEntry`}),` records (defaults to `,c.jsx(n.code,{children:`[]`}),`) and applies trimming.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Sets or clears the `,c.jsx(n.code,{children:`maxMessages`}),` limit and immediately trims history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Enables or disables dropping leading non-`,c.jsx(n.code,{children:`'user'`}),` turns on trim and immediately trims history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Appends a message with optional metadata and applies trimming.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Appends an `,c.jsx(n.code,{children:`'assistant'`}),` text message with optional metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Appends multiple messages (applying `,c.jsx(n.code,{children:`meta`}),` to the last message) and trims history.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Appends a `,c.jsx(n.code,{children:`'user'`}),` text or multimodal message with optional metadata.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rollback--serialization`,children:`Rollback & Serialization`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeLast(): ModelMessage | undefined`}),` — Removes and returns a clone of the most recent message, or `,c.jsx(n.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Replaces the message at `,c.jsx(n.code,{children:`index`}),`, preserving `,c.jsx(n.code,{children:`id`}),` and `,c.jsx(n.code,{children:`createdAt`}),` unless overridden in `,c.jsx(n.code,{children:`meta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all stored conversation messages.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`truncateFrom(index: number): this`}),` — Removes all messages starting from `,c.jsx(n.code,{children:`index`}),` (inclusive).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Exports history entries and trimming settings as a JSON-serializable snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Restores history entries and trimming settings from a serialized `,c.jsx(n.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Summarize TypeScript strict mode.')
  .addAssistant('Strict mode enables stronger type-checking flags.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Optional unique message identifier (auto-generated if omitted).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: number`}),` — Optional creation timestamp in milliseconds (defaults to `,c.jsx(n.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Optional token usage recorded for this message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Optional model identifier that produced this message.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Unique message identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt: number`}),` — Creation timestamp in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message: ModelMessage`}),` — Vercel AI SDK model message payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: LanguageModelUsage`}),` — Optional token usage recorded for this message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Optional model identifier that produced this message.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messages: AiMessageEntry[]`}),` — Stored message entries with metadata.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trimToUserStart?: boolean`}),` — Whether trimming drops leading non-user messages.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};