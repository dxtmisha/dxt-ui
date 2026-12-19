import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiOpenCodeCliParser - OpenCode CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aiopencodecliparser-class`,children:`AiOpenCodeCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiOpenCodeCliParser`}),` class extends `,c.jsx(n.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by OpenCode CLI (`,c.jsx(n.code,{children:`opencode run --format json`}),`) and OpenCode token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` converts `,c.jsx(n.code,{children:`step_start`}),` (with non-empty `,c.jsx(n.code,{children:`sessionID`}),`), `,c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`part.text`}),`), `,c.jsx(n.code,{children:`step_finish`}),` (ignoring intermediate `,c.jsx(n.code,{children:`'tool-calls'`}),` steps), and `,c.jsx(n.code,{children:`error`}),` events into `,c.jsx(n.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(n.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified NDJSON Generation Fallback`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` aggregates recognized NDJSON events into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` while preserving plain text, JSON arrays, and non-OpenCode JSON objects when no OpenCode events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` converts CLI `,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`output`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, and `,c.jsx(n.code,{children:`cache`}),` (`,c.jsx(n.code,{children:`read`}),` / `,c.jsx(n.code,{children:`write`}),`) counters into `,c.jsx(n.code,{children:`AiCliUsage`}),` with combined `,c.jsx(n.code,{children:`inputTokens.total`}),` and `,c.jsx(n.code,{children:`outputTokens.total`}),`, `,c.jsx(n.code,{children:`0`}),` preservation, and non-finite filtering.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — extracts nested error details (`,c.jsx(n.code,{children:`error`}),` string, `,c.jsx(n.code,{children:`error.data.message`}),`, `,c.jsx(n.code,{children:`error.message`}),`, or top-level `,c.jsx(n.code,{children:`message`}),`) and reports empty failed generations to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'opencode-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiOpenCodeCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized OpenCode events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(tokens?: Readonly<AiOpenCodeCliTokens> | null): AiCliUsage`}),` — Converts raw OpenCode CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiOpenCodeCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiopencodeclicacheusage`,children:`AiOpenCodeCliCacheUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write?: number`}),` — Cached input tokens written.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclitokens`,children:`AiOpenCodeCliTokens`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — Total tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output?: number`}),` — Output text tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: number`}),` — Reasoning tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: AiOpenCodeCliCacheUsage`}),` — Cache read/write token counts.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclierror`,children:`AiOpenCodeCliError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: string`}),` — Error class or name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: { message?: string }`}),` — Nested error data payload with a detailed message.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclipart`,children:`AiOpenCodeCliPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Unique part identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`messageID?: string`}),` — Message identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Part kind (`,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'step-start'`}),`, `,c.jsx(n.code,{children:`'step-finish'`}),`, `,c.jsx(n.code,{children:`'tool'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Generated text content in `,c.jsx(n.code,{children:`text`}),` parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: string`}),` — Step completion reason (`,c.jsx(n.code,{children:`'stop'`}),`, `,c.jsx(n.code,{children:`'tool-calls'`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiOpenCodeCliTokens`}),` — Token usage breakdown in `,c.jsx(n.code,{children:`step-finish`}),` parts.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiopencodeclistreamevent`,children:`AiOpenCodeCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'step_start'`}),`, `,c.jsx(n.code,{children:`'text'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'step_finish'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timestamp?: number`}),` — Unix timestamp in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionID?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`part?: AiOpenCodeCliPart`}),` — Event part payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiOpenCodeCliError | string`}),` — Error payload or message in `,c.jsx(n.code,{children:`error`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Top-level error message.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};