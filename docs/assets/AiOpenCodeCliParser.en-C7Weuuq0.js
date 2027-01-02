import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiOpenCodeCliParser - OpenCode CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aiopencodecliparser-class`,children:`AiOpenCodeCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiOpenCodeCliParser`}),` class extends `,c.jsx(t.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by OpenCode CLI (`,c.jsx(t.code,{children:`opencode run --format json`}),`) and OpenCode token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` converts `,c.jsx(t.code,{children:`step_start`}),` (with non-empty `,c.jsx(t.code,{children:`sessionID`}),`), `,c.jsx(t.code,{children:`text`}),` (`,c.jsx(t.code,{children:`part.text`}),`), `,c.jsx(t.code,{children:`step_finish`}),` (ignoring intermediate `,c.jsx(t.code,{children:`'tool-calls'`}),` steps), and `,c.jsx(t.code,{children:`error`}),` events into `,c.jsx(t.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(t.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified NDJSON Generation Fallback`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` aggregates recognized NDJSON events into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` while preserving plain text, JSON arrays, and non-OpenCode JSON objects when no OpenCode events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` converts CLI `,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`output`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, and `,c.jsx(t.code,{children:`cache`}),` (`,c.jsx(t.code,{children:`read`}),` / `,c.jsx(t.code,{children:`write`}),`) counters into `,c.jsx(t.code,{children:`AiCliUsage`}),` with combined `,c.jsx(t.code,{children:`inputTokens.total`}),` and `,c.jsx(t.code,{children:`outputTokens.total`}),`, `,c.jsx(t.code,{children:`0`}),` preservation, and non-finite filtering.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — extracts nested error details (`,c.jsx(t.code,{children:`error`}),` string, `,c.jsx(t.code,{children:`error.data.message`}),`, `,c.jsx(t.code,{children:`error.message`}),`, or top-level `,c.jsx(t.code,{children:`message`}),`) and reports empty failed generations to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(t.code,{children:`type`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized OpenCode events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Converts raw OpenCode CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

const parser = new AiOpenCodeCliParser()

const stdout = [
  JSON.stringify({ type: 'step_start', sessionID: 'ses_123' }),
  JSON.stringify({
    type: 'text',
    sessionID: 'ses_123',
    part: { type: 'text', text: 'Done.' }
  }),
  JSON.stringify({
    type: 'step_finish',
    sessionID: 'ses_123',
    part: {
      reason: 'stop',
      tokens: { input: 200, output: 50, reasoning: 10, cache: { read: 100, write: 20 } }
    }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'openai/gpt-4o-mini')

const action = parser.parseStreamLine('{"type":"step_start","sessionID":"ses_123"}')
// { type: 'metadata', id: 'ses_123' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write?: number`}),` — Cached input tokens written.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — Total tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output?: number`}),` — Output text tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: number`}),` — Reasoning tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — Cache read/write token counts.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: string`}),` — Error class or name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Error message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: { message?: string }`}),` — Nested error data payload with a detailed message.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Unique part identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`messageID?: string`}),` — Message identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Part kind (`,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'step-start'`}),`, `,c.jsx(t.code,{children:`'step-finish'`}),`, `,c.jsx(t.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Generated text content in `,c.jsx(t.code,{children:`text`}),` parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: string`}),` — Step completion reason (`,c.jsx(t.code,{children:`'stop'`}),`, `,c.jsx(t.code,{children:`'tool-calls'`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — Token usage breakdown in `,c.jsx(t.code,{children:`step-finish`}),` parts.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'step_start'`}),`, `,c.jsx(t.code,{children:`'text'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'step_finish'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timestamp?: number`}),` — Unix timestamp in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionID?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`part?: AiOpenCodeCliPart`}),` — Event part payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiOpenCodeCliError | string`}),` — Error payload or message in `,c.jsx(t.code,{children:`error`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Top-level error message.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};