import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiMessages - Conversation History Manager`}),`
`,c.jsx(t.h1,{id:`aimessages-class`,children:`AiMessages Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiMessages`}),` class manages multi-turn conversation history (`,c.jsx(t.code,{children:`ModelMessage[]`}),` paired with serializable `,c.jsx(t.code,{children:`AiMessageEntry`}),` metadata) for `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` chat sessions. It supports defensive cloning, role helpers, user-turn lookup, rollback/branching, JSON serialization, and sliding-window truncation via `,c.jsx(t.code,{children:`maxMessages`}),` and `,c.jsx(t.code,{children:`trimToUserStart`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Defensive Cloning`}),` — clones incoming and outgoing `,c.jsx(t.code,{children:`ModelMessage`}),` objects and content part arrays so external mutations never corrupt stored history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Metadata Tracking`}),` — stores `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`createdAt`}),`, `,c.jsx(t.code,{children:`usage`}),`, and `,c.jsx(t.code,{children:`model`}),` per entry via `,c.jsx(t.code,{children:`AiMessageEntry`}),` and `,c.jsx(t.code,{children:`AiMessageMeta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sliding-Window Trimming`}),` — enforces `,c.jsx(t.code,{children:`maxMessages`}),` (positive finite integers), removes leading orphan `,c.jsx(t.code,{children:`'tool'`}),` messages, and optionally drops leading non-`,c.jsx(t.code,{children:`'user'`}),` turns when `,c.jsx(t.code,{children:`trimToUserStart`}),` is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Rollback & Serialization`}),` — supports `,c.jsx(t.code,{children:`removeLast()`}),`, `,c.jsx(t.code,{children:`updateAt()`}),`, `,c.jsx(t.code,{children:`truncateFrom()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, and `,c.jsx(t.code,{children:`fromJSON()`}),` for persistent multi-turn chat sessions.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiMessages(
  messages?: ModelMessage[],
  maxMessages?: number,
  trimToUserStart?: boolean
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: ModelMessage[] = []`}),` — initial conversation messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — optional sliding-window message limit (positive finite integers only).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart: boolean = false`}),` — whether trimming drops leading non-`,c.jsx(t.code,{children:`'user'`}),` messages.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isEmpty(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when the conversation history contains no messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTrimToUserStart(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when leading non-`,c.jsx(t.code,{children:`'user'`}),` messages are dropped during trimming.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`reading-history`,children:`Reading History`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): ModelMessage[]`}),` — Returns a defensive copy of all stored `,c.jsx(t.code,{children:`ModelMessage`}),` items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntries(): AiMessageEntry[]`}),` — Returns defensive copies of all stored `,c.jsx(t.code,{children:`AiMessageEntry`}),` records with metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEntry(index: number): AiMessageEntry | undefined`}),` — Returns a defensive copy of the entry at `,c.jsx(t.code,{children:`index`}),`, or `,c.jsx(t.code,{children:`undefined`}),` if out of bounds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLast(): ModelMessage | undefined`}),` — Returns a defensive copy of the most recent message, or `,c.jsx(t.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUserIndex(): number`}),` — Returns the zero-based index of the most recent `,c.jsx(t.code,{children:`'user'`}),` message, or `,c.jsx(t.code,{children:`-1`}),` if none exists.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLength(): number`}),` — Returns the current number of stored messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxMessages(): number | undefined`}),` — Returns the configured `,c.jsx(t.code,{children:`maxMessages`}),` limit, if set.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`updating--appending`,children:`Updating & Appending`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(messages?: ModelMessage[]): this`}),` — Replaces the entire history with cloned copies of `,c.jsx(t.code,{children:`messages`}),` (defaults to `,c.jsx(t.code,{children:`[]`}),`) and applies trimming.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setEntries(entries?: AiMessageEntry[]): this`}),` — Replaces the entire history with cloned copies of `,c.jsx(t.code,{children:`AiMessageEntry`}),` records (defaults to `,c.jsx(t.code,{children:`[]`}),`) and applies trimming.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMaxMessages(maxMessages?: number): this`}),` — Sets or clears the `,c.jsx(t.code,{children:`maxMessages`}),` limit and immediately trims history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTrimToUserStart(trimToUserStart: boolean): this`}),` — Enables or disables dropping leading non-`,c.jsx(t.code,{children:`'user'`}),` turns on trim and immediately trims history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(message: ModelMessage, meta?: AiMessageMeta): this`}),` — Appends a message with optional metadata and applies trimming.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addAssistant(content: string, meta?: AiMessageMeta): this`}),` — Appends an `,c.jsx(t.code,{children:`'assistant'`}),` text message with optional metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(messages: ModelMessage[], meta?: AiMessageMeta): this`}),` — Appends multiple messages (applying `,c.jsx(t.code,{children:`meta`}),` to the last message) and trims history.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addUser(content: string | Array<FilePart | TextPart>, meta?: AiMessageMeta): this`}),` — Appends a `,c.jsx(t.code,{children:`'user'`}),` text or multimodal message with optional metadata.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rollback--serialization`,children:`Rollback & Serialization`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeLast(): ModelMessage | undefined`}),` — Removes and returns a clone of the most recent message, or `,c.jsx(t.code,{children:`undefined`}),` if empty.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateAt(index: number, message: ModelMessage, meta?: AiMessageMeta): boolean`}),` — Replaces the message at `,c.jsx(t.code,{children:`index`}),`, preserving `,c.jsx(t.code,{children:`id`}),` and `,c.jsx(t.code,{children:`createdAt`}),` unless overridden in `,c.jsx(t.code,{children:`meta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all stored conversation messages.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`truncateFrom(index: number): this`}),` — Removes all messages starting from `,c.jsx(t.code,{children:`index`}),` (inclusive).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJSON(): AiMessagesSnapshot`}),` — Exports history entries and trimming settings as a JSON-serializable snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fromJSON(snapshot: AiMessagesSnapshot): this`}),` — Restores history entries and trimming settings from a serialized `,c.jsx(t.code,{children:`AiMessagesSnapshot`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiMessages } from '@dxtmisha/ai'

const history = new AiMessages([], 10, true)

history
  .addUser('Summarize TypeScript strict mode.')
  .addAssistant('Strict mode enables stronger type-checking flags.', { model: 'gpt-4.1' })

const snapshot = history.toJSON()
const restored = new AiMessages().fromJSON(snapshot)

console.log(restored.getLength()) // 2
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aimessagemeta`,children:`AiMessageMeta`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Optional unique message identifier (auto-generated if omitted).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: number`}),` — Optional creation timestamp in milliseconds (defaults to `,c.jsx(t.code,{children:`Date.now()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Optional token usage recorded for this message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Optional model identifier that produced this message.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessageentry`,children:`AiMessageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Unique message identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt: number`}),` — Creation timestamp in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: ModelMessage`}),` — Vercel AI SDK model message payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: LanguageModelUsage`}),` — Optional token usage recorded for this message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Optional model identifier that produced this message.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aimessagessnapshot`,children:`AiMessagesSnapshot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messages: AiMessageEntry[]`}),` — Stored message entries with metadata.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxMessages?: number`}),` — Optional sliding-window message limit.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trimToUserStart?: boolean`}),` — Whether trimming drops leading non-user messages.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};