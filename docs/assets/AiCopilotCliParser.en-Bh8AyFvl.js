import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCopilotCliParser - GitHub Copilot CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aicopilotcliparser-class`,children:`AiCopilotCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCopilotCliParser`}),` class extends `,c.jsx(t.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by GitHub Copilot CLI (`,c.jsx(t.code,{children:`copilot -p ... --output-format json`}),`) and Copilot token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deduplicated NDJSON Stream Mapping`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` maps `,c.jsx(t.code,{children:`session.start`}),` (with non-empty `,c.jsx(t.code,{children:`sessionId`}),`), incremental `,c.jsx(t.code,{children:`assistant.message_delta`}),` chunks (`,c.jsx(t.code,{children:`text-delta`}),`), final `,c.jsx(t.code,{children:`assistant.message`}),` fallback responses (`,c.jsx(t.code,{children:`result.response`}),`), `,c.jsx(t.code,{children:`session.error`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),`, `,c.jsx(t.code,{children:`session.shutdown`}),`, and `,c.jsx(t.code,{children:`result`}),` events into `,c.jsx(t.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(t.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single-Pass Generation Aggregation`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` parses each NDJSON line once via `,c.jsx(t.code,{children:`parseStreamEvent()`}),` + `,c.jsx(t.code,{children:`parseEventAction()`}),`, prioritizes non-empty `,c.jsx(t.code,{children:`assistant.message_delta`}),` chunks, falls back to `,c.jsx(t.code,{children:`assistant.message`}),` blocks when no non-empty deltas were emitted, and preserves plain text when no Copilot events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` converts both camelCase (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`, `,c.jsx(t.code,{children:`cacheReadTokens`}),`, `,c.jsx(t.code,{children:`cacheWriteTokens`}),`) and snake_case (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`) counters into `,c.jsx(t.code,{children:`AiCliUsage`}),`, preserving `,c.jsx(t.code,{children:`0`}),` and filtering non-finite values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — maps `,c.jsx(t.code,{children:`session.error`}),` and non-zero `,c.jsx(t.code,{children:`result.exitCode`}),` events to terminal error details, preserves `,c.jsx(t.code,{children:`'error'`}),` finish status across subsequent shutdown events, and reports empty failed generations to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(t.code,{children:`type`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized Copilot events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Converts raw Copilot CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

const parser = new AiCopilotCliParser()

const stdout = [
  JSON.stringify({ type: 'session.start', data: { sessionId: 'copilot-sess-1' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Hello ' } }),
  JSON.stringify({ type: 'assistant.message_delta', data: { deltaContent: 'Copilot' } }),
  JSON.stringify({ type: 'assistant.message', data: { content: 'Hello Copilot' } }),
  JSON.stringify({
    type: 'result',
    exitCode: 0,
    usage: { inputTokens: 120, cacheReadTokens: 40, outputTokens: 35 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5')

const action = parser.parseStreamLine('{"type":"assistant.message","data":{"content":"Hello Copilot"}}')
// { type: 'result', response: 'Hello Copilot' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens?: number`}),` — Input tokens count (`,c.jsx(t.code,{children:`inputTokens`}),` variant).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens?: number`}),` — Output tokens count (`,c.jsx(t.code,{children:`outputTokens`}),` variant).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheReadTokens?: number`}),` — Cached read tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cacheWriteTokens?: number`}),` — Cached write tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Input tokens count (`,c.jsx(t.code,{children:`input_tokens`}),` variant).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Output tokens count (`,c.jsx(t.code,{children:`output_tokens`}),` variant).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — Session identifier in `,c.jsx(t.code,{children:`session.start`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selectedModel?: string`}),` — Selected model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — Complete assistant message text in `,c.jsx(t.code,{children:`assistant.message`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`deltaContent?: string`}),` — Incremental delta text in `,c.jsx(t.code,{children:`assistant.message_delta`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Error message in `,c.jsx(t.code,{children:`session.error`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`summary?: string`}),` — Summary text in `,c.jsx(t.code,{children:`session.task_complete`}),` events.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Unique event identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'session.start'`}),`, `,c.jsx(t.code,{children:`'assistant.message'`}),`, `,c.jsx(t.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(t.code,{children:`'session.task_complete'`}),`, `,c.jsx(t.code,{children:`'session.shutdown'`}),`, `,c.jsx(t.code,{children:`'session.error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: string`}),` — ISO-8601 timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: AiCopilotCliEventData`}),` — Event-specific payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`exitCode?: number`}),` — Process exit code in `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCopilotCliUsage`}),` — Token usage metrics in `,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`session.task_complete`}),`, or `,c.jsx(t.code,{children:`session.shutdown`}),` events.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};