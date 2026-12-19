import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiStreamWriter - AI SDK v4 Stream Writer`}),`
`,c.jsx(n.h1,{id:`aistreamwriter-class`,children:`AiStreamWriter Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiStreamWriter`}),` class is a stateful writer over a Web Streams `,c.jsx(n.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),` implementing the Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModel`}),` streaming protocol. It manages automatic block lifecycle transitions (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`text-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`error`}),`, and `,c.jsx(n.code,{children:`finish`}),`), idempotent terminal completion, and closed-stream safety guards for custom providers such as `,c.jsx(n.code,{children:`AiEndpoint`}),` and `,c.jsx(n.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Block Transitions`}),` — opens `,c.jsx(n.code,{children:`reasoning`}),` and `,c.jsx(n.code,{children:`text`}),` blocks lazily on the first non-empty delta and automatically closes the active opposite block when switching between reasoning and text chunks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Empty Delta Filtering`}),` — skips empty `,c.jsx(n.code,{children:`''`}),` strings without opening or closing blocks, while preserving meaningful whitespace tokens (`,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'\\n'`}),`, `,c.jsx(n.code,{children:`'\\t'`}),`) and falsy-looking strings such as `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Idempotent Completion & Safe Termination`}),` — emits the terminal `,c.jsx(n.code,{children:`finish`}),` part at most once, allows a follow-up `,c.jsx(n.code,{children:`finish(..., true)`}),` call to close the stream without duplicating `,c.jsx(n.code,{children:`finish`}),`, and guards every enqueue/close operation once the stream is closed, failed, or marked closed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Consumer Cancellation Support`}),` — provides `,c.jsx(n.code,{children:`markClosed()`}),` for `,c.jsx(n.code,{children:`ReadableStream`}),` `,c.jsx(n.code,{children:`cancel()`}),` handlers so subsequent producer writes become safe no-ops without throwing on a cancelled controller.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Chaining & SSR Isolation`}),` — every mutating method returns `,c.jsx(n.code,{children:`this`}),`, and all state is strictly instance-scoped with zero globals or DOM dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — underlying Web Streams controller that receives Vercel AI SDK v4 stream parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string = 'text-0'`}),` — identifier attached to `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, and `,c.jsx(n.code,{children:`text-end`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — identifier attached to `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),`, and `,c.jsx(n.code,{children:`reasoning-end`}),` events.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isClosed(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the underlying stream controller has been closed, errored, or marked closed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFinished(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if a terminal `,c.jsx(n.code,{children:`finish`}),` event has already been emitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if at least one non-empty text delta has been emitted.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`writing-stream-parts`,children:`Writing Stream Parts`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Emits the initial `,c.jsx(n.code,{children:`{ type: 'stream-start', warnings: [] }`}),` part if the stream is open.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata(modelId: string, id?: string): this`}),` — Emits a `,c.jsx(n.code,{children:`response-metadata`}),` part with `,c.jsx(n.code,{children:`modelId`}),`, current `,c.jsx(n.code,{children:`timestamp: new Date()`}),`, and optional non-empty `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning(delta: string): this`}),` — Skips empty deltas; otherwise closes any active text block, lazily emits `,c.jsx(n.code,{children:`reasoning-start`}),`, and enqueues `,c.jsx(n.code,{children:`reasoning-delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text(delta: string): this`}),` — Skips empty deltas; otherwise closes any active reasoning block, lazily emits `,c.jsx(n.code,{children:`text-start`}),`, marks `,c.jsx(n.code,{children:`hasEmittedText()`}),`, and enqueues `,c.jsx(n.code,{children:`text-delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeBlocks(): this`}),` — Closes any currently open reasoning or text block (`,c.jsx(n.code,{children:`reasoning-end`}),` / `,c.jsx(n.code,{children:`text-end`}),`) without closing the stream controller (safe no-op if already closed).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Emits an `,c.jsx(n.code,{children:`{ type: 'error', error }`}),` part; when `,c.jsx(n.code,{children:`closeStream`}),` is `,c.jsx(n.code,{children:`true`}),` (defaults to `,c.jsx(n.code,{children:`false`}),`), closes open blocks first and closes the stream controller afterwards.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`completing--closing-the-stream`,children:`Completing & Closing the Stream`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Closes open blocks and emits the terminal `,c.jsx(n.code,{children:`finish`}),` part once (defaulting to `,c.jsx(n.code,{children:`{ unified: 'stop', raw: undefined }`}),` and `,c.jsx(n.code,{children:`toAiUsage()`}),`). When `,c.jsx(n.code,{children:`closeStream`}),` is `,c.jsx(n.code,{children:`true`}),` (defaults to `,c.jsx(n.code,{children:`false`}),`), also closes the stream controller even if `,c.jsx(n.code,{children:`finish`}),` was already emitted earlier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`close(): this`}),` — Closes the underlying `,c.jsx(n.code,{children:`controller`}),` once and marks the writer as closed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fail(error: unknown): this`}),` — Fails the underlying `,c.jsx(n.code,{children:`controller`}),` via `,c.jsx(n.code,{children:`controller.error(error)`}),` once and marks the writer as closed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`markClosed(): this`}),` — Marks the writer as closed without invoking `,c.jsx(n.code,{children:`controller.close()`}),` (intended for `,c.jsx(n.code,{children:`ReadableStream`}),` `,c.jsx(n.code,{children:`cancel()`}),` hooks).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Union of Vercel AI SDK v4 stream part objects produced by `,c.jsx(n.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`reasoning-end`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),`, and related parts).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Normalized input token counts (built via `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Normalized output token counts (built via `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};