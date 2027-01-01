import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiGeminiCliParser - Gemini CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aigeminicliparser-class`,children:`AiGeminiCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` class extends `,c.jsx(t.code,{children:`AiCliParser`}),` to parse JSON result envelopes (`,c.jsx(t.code,{children:`gemini --output-format json`}),`), NDJSON streaming lines (`,c.jsx(t.code,{children:`gemini --output-format stream-json`}),`), and Gemini CLI token usage statistics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Envelope vs User JSON Discrimination`}),` — validates own properties and value types (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`stats`}),`) to distinguish genuine Gemini CLI result envelopes from plain text, JSON arrays, or arbitrary user-generated JSON objects without losing content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` converts `,c.jsx(t.code,{children:`init`}),` (`,c.jsx(t.code,{children:`session_id`}),` / `,c.jsx(t.code,{children:`sessionId`}),`), assistant `,c.jsx(t.code,{children:`message`}),` deltas, `,c.jsx(t.code,{children:`error`}),` (ignoring `,c.jsx(t.code,{children:`severity: 'warning'`}),`), and `,c.jsx(t.code,{children:`result`}),` events into `,c.jsx(t.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(t.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multi-Format Token Usage Normalization`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` supports flat `,c.jsx(t.code,{children:`stats`}),` fields (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`cached`}),`), nested `,c.jsx(t.code,{children:`stats.tokens`}),` (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`candidates`}),`, `,c.jsx(t.code,{children:`cached`}),`, `,c.jsx(t.code,{children:`thoughts`}),`), and automatic aggregation across `,c.jsx(t.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — reports JSON error envelopes to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) and throws a formatted `,c.jsx(t.code,{children:`Error`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains a string `,c.jsx(t.code,{children:`type`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(t.code,{children:`stdout`}),` is not a Gemini CLI result envelope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Converts raw Gemini CLI statistics into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

const parser = new AiGeminiCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    session_id: 'session-1',
    response: 'Done.',
    stats: {
      models: {
        'gemini-2.5-pro': {
          tokens: { prompt: 100, candidates: 40, cached: 20, thoughts: 10 }
        }
      }
    }
  }),
  'gemini-2.5-pro'
)

const action = parser.parseStreamLine('{"type":"init","session_id":"session-1"}')
// { type: 'metadata', id: 'session-1' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt?: number`}),` — Prompt / input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`candidates?: number`}),` — Generated candidate / output tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — Total tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — Cached input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thoughts?: number`}),` — Reasoning / thoughts tokens count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Total input tokens in stream-json `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Total output tokens in stream-json `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — Total tokens in stream-json `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — Cached input tokens in stream-json `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — Aggregated token counts in JSON output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — Per-model token statistics in JSON output.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`duration_ms?: number`}),` — Execution duration in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`latencyMs?: number`}),` — API latency in milliseconds.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — Generated response text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — Token usage and latency statistics.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — Error details when execution fails.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'message'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'tool_result'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — Session identifier (`,c.jsx(t.code,{children:`session_id`}),` variant).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — Session identifier (`,c.jsx(t.code,{children:`sessionId`}),` variant).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Active model identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role?: string`}),` — Message author role (`,c.jsx(t.code,{children:`'assistant'`}),` or `,c.jsx(t.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — Message text content or delta.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delta?: boolean`}),` — Whether `,c.jsx(t.code,{children:`content`}),` is an incremental delta.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — Terminal execution status (`,c.jsx(t.code,{children:`'success'`}),` or `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — Optional final response text in `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — Token usage and latency statistics in `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — Error payload in `,c.jsx(t.code,{children:`result`}),` or `,c.jsx(t.code,{children:`error`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Error or warning message in `,c.jsx(t.code,{children:`error`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`severity?: string`}),` — Severity level in `,c.jsx(t.code,{children:`error`}),` events (`,c.jsx(t.code,{children:`'warning'`}),` or `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};