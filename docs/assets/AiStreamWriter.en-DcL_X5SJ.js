import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiStreamWriter - AI SDK v4 Stream Writer`}),`
`,c.jsx(t.h1,{id:`aistreamwriter-class`,children:`AiStreamWriter Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiStreamWriter`}),` class is a stateful writer over a Web Streams `,c.jsx(t.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),` implementing the Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModel`}),` streaming protocol. It manages automatic block lifecycle transitions (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`text-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`error`}),`, and `,c.jsx(t.code,{children:`finish`}),`), idempotent terminal completion, and closed-stream safety guards for custom providers such as `,c.jsx(t.code,{children:`AiEndpoint`}),` and `,c.jsx(t.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Block Transitions`}),` — opens `,c.jsx(t.code,{children:`reasoning`}),` and `,c.jsx(t.code,{children:`text`}),` blocks lazily on the first non-empty delta and automatically closes the active opposite block when switching between reasoning and text chunks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Empty Delta Filtering`}),` — skips empty `,c.jsx(t.code,{children:`''`}),` strings without opening or closing blocks, while preserving meaningful whitespace tokens (`,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'\\n'`}),`, `,c.jsx(t.code,{children:`'\\t'`}),`) and falsy-looking strings such as `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Idempotent Completion & Safe Termination`}),` — emits the terminal `,c.jsx(t.code,{children:`finish`}),` part at most once, allows a follow-up `,c.jsx(t.code,{children:`finish(..., true)`}),` call to close the stream without duplicating `,c.jsx(t.code,{children:`finish`}),`, and guards every enqueue/close operation once the stream is closed, failed, or marked closed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Consumer Cancellation Support`}),` — provides `,c.jsx(t.code,{children:`markClosed()`}),` for `,c.jsx(t.code,{children:`ReadableStream`}),` `,c.jsx(t.code,{children:`cancel()`}),` handlers so subsequent producer writes become safe no-ops without throwing on a cancelled controller.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Chaining & SSR Isolation`}),` — every mutating method returns `,c.jsx(t.code,{children:`this`}),`, and all state is strictly instance-scoped with zero globals or DOM dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — underlying Web Streams controller that receives Vercel AI SDK v4 stream parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string = 'text-0'`}),` — identifier attached to `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, and `,c.jsx(t.code,{children:`text-end`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — identifier attached to `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),`, and `,c.jsx(t.code,{children:`reasoning-end`}),` events.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isClosed(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the underlying stream controller has been closed, errored, or marked closed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFinished(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if a terminal `,c.jsx(t.code,{children:`finish`}),` event has already been emitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if at least one non-empty text delta has been emitted.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`writing-stream-parts`,children:`Writing Stream Parts`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start(): this`}),` — Emits the initial `,c.jsx(t.code,{children:`{ type: 'stream-start', warnings: [] }`}),` part if the stream is open.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata(modelId: string, id?: string): this`}),` — Emits a `,c.jsx(t.code,{children:`response-metadata`}),` part with `,c.jsx(t.code,{children:`modelId`}),`, current `,c.jsx(t.code,{children:`timestamp: new Date()`}),`, and optional non-empty `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning(delta: string): this`}),` — Skips empty deltas; otherwise closes any active text block, lazily emits `,c.jsx(t.code,{children:`reasoning-start`}),`, and enqueues `,c.jsx(t.code,{children:`reasoning-delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text(delta: string): this`}),` — Skips empty deltas; otherwise closes any active reasoning block, lazily emits `,c.jsx(t.code,{children:`text-start`}),`, marks `,c.jsx(t.code,{children:`hasEmittedText()`}),`, and enqueues `,c.jsx(t.code,{children:`text-delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeBlocks(): this`}),` — Closes any currently open reasoning or text block (`,c.jsx(t.code,{children:`reasoning-end`}),` / `,c.jsx(t.code,{children:`text-end`}),`) without closing the stream controller (safe no-op if already closed).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Emits an `,c.jsx(t.code,{children:`{ type: 'error', error }`}),` part; when `,c.jsx(t.code,{children:`closeStream`}),` is `,c.jsx(t.code,{children:`true`}),` (defaults to `,c.jsx(t.code,{children:`false`}),`), closes open blocks first and closes the stream controller afterwards.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`completing--closing-the-stream`,children:`Completing & Closing the Stream`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Closes open blocks and emits the terminal `,c.jsx(t.code,{children:`finish`}),` part once (defaulting to `,c.jsx(t.code,{children:`{ unified: 'stop', raw: undefined }`}),` and `,c.jsx(t.code,{children:`toAiUsage()`}),`). When `,c.jsx(t.code,{children:`closeStream`}),` is `,c.jsx(t.code,{children:`true`}),` (defaults to `,c.jsx(t.code,{children:`false`}),`), also closes the stream controller even if `,c.jsx(t.code,{children:`finish`}),` was already emitted earlier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`close(): this`}),` — Closes the underlying `,c.jsx(t.code,{children:`controller`}),` once and marks the writer as closed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fail(error: unknown): this`}),` — Fails the underlying `,c.jsx(t.code,{children:`controller`}),` via `,c.jsx(t.code,{children:`controller.error(error)`}),` once and marks the writer as closed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`markClosed(): this`}),` — Marks the writer as closed without invoking `,c.jsx(t.code,{children:`controller.close()`}),` (intended for `,c.jsx(t.code,{children:`ReadableStream`}),` `,c.jsx(t.code,{children:`cancel()`}),` hooks).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

let writer: AiStreamWriter | undefined

const stream = new ReadableStream<AiCliStreamPart>({
  start: (controller) => {
    writer = new AiStreamWriter(controller)

    writer
      .start()
      .metadata('gpt-4o', 'session-42')
      .reasoning('Analyzing request...')
      .text('Hello, ')
      .text('world!')
      .finish(
        { unified: 'stop', raw: 'stop' },
        toAiUsage({ inputTotal: 12, outputTotal: 8 }),
        true
      )
  },
  cancel: () => {
    writer?.markClosed()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Union of Vercel AI SDK v4 stream part objects produced by `,c.jsx(t.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`reasoning-end`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),`, and related parts).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Normalized input token counts (built via `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Normalized output token counts (built via `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};