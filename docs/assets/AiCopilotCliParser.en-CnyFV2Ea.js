import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCopilotCliParser - GitHub Copilot CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aicopilotcliparser-class`,children:`AiCopilotCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCopilotCliParser`}),` class extends `,c.jsx(n.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by GitHub Copilot CLI (`,c.jsx(n.code,{children:`copilot -p ... --output-format json`}),`) and Copilot token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deduplicated NDJSON Stream Mapping`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` maps `,c.jsx(n.code,{children:`session.start`}),` (with non-empty `,c.jsx(n.code,{children:`sessionId`}),`), incremental `,c.jsx(n.code,{children:`assistant.message_delta`}),` chunks (`,c.jsx(n.code,{children:`text-delta`}),`), final `,c.jsx(n.code,{children:`assistant.message`}),` fallback responses (`,c.jsx(n.code,{children:`result.response`}),`), `,c.jsx(n.code,{children:`session.error`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),`, `,c.jsx(n.code,{children:`session.shutdown`}),`, and `,c.jsx(n.code,{children:`result`}),` events into `,c.jsx(n.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(n.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single-Pass Generation Aggregation`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` parses each NDJSON line once via `,c.jsx(n.code,{children:`parseStreamEvent()`}),` + `,c.jsx(n.code,{children:`parseEventAction()`}),`, prioritizes non-empty `,c.jsx(n.code,{children:`assistant.message_delta`}),` chunks, falls back to `,c.jsx(n.code,{children:`assistant.message`}),` blocks when no non-empty deltas were emitted, and preserves plain text when no Copilot events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` converts both camelCase (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`, `,c.jsx(n.code,{children:`cacheReadTokens`}),`, `,c.jsx(n.code,{children:`cacheWriteTokens`}),`) and snake_case (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) counters into `,c.jsx(n.code,{children:`AiCliUsage`}),`, preserving `,c.jsx(n.code,{children:`0`}),` and filtering non-finite values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — maps `,c.jsx(n.code,{children:`session.error`}),` and non-zero `,c.jsx(n.code,{children:`result.exitCode`}),` events to terminal error details, preserves `,c.jsx(n.code,{children:`'error'`}),` finish status across subsequent shutdown events, and reports empty failed generations to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'copilot-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCopilotCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized Copilot events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCopilotCliUsage> | null): AiCliUsage`}),` — Converts raw Copilot CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCopilotCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aicopilotcliusage`,children:`AiCopilotCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens?: number`}),` — Input tokens count (`,c.jsx(n.code,{children:`inputTokens`}),` variant).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens?: number`}),` — Output tokens count (`,c.jsx(n.code,{children:`outputTokens`}),` variant).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheReadTokens?: number`}),` — Cached read tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cacheWriteTokens?: number`}),` — Cached write tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Input tokens count (`,c.jsx(n.code,{children:`input_tokens`}),` variant).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count (`,c.jsx(n.code,{children:`output_tokens`}),` variant).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclieventdata`,children:`AiCopilotCliEventData`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — Session identifier in `,c.jsx(n.code,{children:`session.start`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedModel?: string`}),` — Selected model identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — Complete assistant message text in `,c.jsx(n.code,{children:`assistant.message`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`deltaContent?: string`}),` — Incremental delta text in `,c.jsx(n.code,{children:`assistant.message_delta`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Error message in `,c.jsx(n.code,{children:`session.error`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`summary?: string`}),` — Summary text in `,c.jsx(n.code,{children:`session.task_complete`}),` events.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicopilotclistreamevent`,children:`AiCopilotCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Unique event identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'session.start'`}),`, `,c.jsx(n.code,{children:`'assistant.message'`}),`, `,c.jsx(n.code,{children:`'assistant.message_delta'`}),`, `,c.jsx(n.code,{children:`'session.task_complete'`}),`, `,c.jsx(n.code,{children:`'session.shutdown'`}),`, `,c.jsx(n.code,{children:`'session.error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: string`}),` — ISO-8601 timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: AiCopilotCliEventData`}),` — Event-specific payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`exitCode?: number`}),` — Process exit code in `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCopilotCliUsage`}),` — Token usage metrics in `,c.jsx(n.code,{children:`result`}),`, `,c.jsx(n.code,{children:`session.task_complete`}),`, or `,c.jsx(n.code,{children:`session.shutdown`}),` events.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};