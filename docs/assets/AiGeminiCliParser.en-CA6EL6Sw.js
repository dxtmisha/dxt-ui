import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiGeminiCliParser - Gemini CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aigeminicliparser-class`,children:`AiGeminiCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` class extends `,c.jsx(n.code,{children:`AiCliParser`}),` to parse JSON result envelopes (`,c.jsx(n.code,{children:`gemini --output-format json`}),`), NDJSON streaming lines (`,c.jsx(n.code,{children:`gemini --output-format stream-json`}),`), and Gemini CLI token usage statistics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Envelope vs User JSON Discrimination`}),` — validates own properties and value types (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`stats`}),`) to distinguish genuine Gemini CLI result envelopes from plain text, JSON arrays, or arbitrary user-generated JSON objects without losing content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` converts `,c.jsx(n.code,{children:`init`}),` (`,c.jsx(n.code,{children:`session_id`}),` / `,c.jsx(n.code,{children:`sessionId`}),`), assistant `,c.jsx(n.code,{children:`message`}),` deltas, `,c.jsx(n.code,{children:`error`}),` (ignoring `,c.jsx(n.code,{children:`severity: 'warning'`}),`), and `,c.jsx(n.code,{children:`result`}),` events into `,c.jsx(n.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(n.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multi-Format Token Usage Normalization`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` supports flat `,c.jsx(n.code,{children:`stats`}),` fields (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`cached`}),`), nested `,c.jsx(n.code,{children:`stats.tokens`}),` (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`candidates`}),`, `,c.jsx(n.code,{children:`cached`}),`, `,c.jsx(n.code,{children:`thoughts`}),`), and automatic aggregation across `,c.jsx(n.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — reports JSON error envelopes to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`) and throws a formatted `,c.jsx(n.code,{children:`Error`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains a string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(n.code,{children:`stdout`}),` is not a Gemini CLI result envelope.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Converts raw Gemini CLI statistics into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt?: number`}),` — Prompt / input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`candidates?: number`}),` — Generated candidate / output tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — Total tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — Cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thoughts?: number`}),` — Reasoning / thoughts tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Total input tokens in stream-json `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Total output tokens in stream-json `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — Total tokens in stream-json `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — Cached input tokens in stream-json `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — Aggregated token counts in JSON output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — Per-model token statistics in JSON output.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`duration_ms?: number`}),` — Execution duration in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`latencyMs?: number`}),` — API latency in milliseconds.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — Generated response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — Token usage and latency statistics.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — Error details when execution fails.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'message'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'tool_result'`}),`, `,c.jsx(n.code,{children:`'error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier (`,c.jsx(n.code,{children:`session_id`}),` variant).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — Session identifier (`,c.jsx(n.code,{children:`sessionId`}),` variant).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Active model identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — Message author role (`,c.jsx(n.code,{children:`'assistant'`}),` or `,c.jsx(n.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — Message text content or delta.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: boolean`}),` — Whether `,c.jsx(n.code,{children:`content`}),` is an incremental delta.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — Terminal execution status (`,c.jsx(n.code,{children:`'success'`}),` or `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — Optional final response text in `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — Token usage and latency statistics in `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — Error payload in `,c.jsx(n.code,{children:`result`}),` or `,c.jsx(n.code,{children:`error`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Error or warning message in `,c.jsx(n.code,{children:`error`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`severity?: string`}),` — Severity level in `,c.jsx(n.code,{children:`error`}),` events (`,c.jsx(n.code,{children:`'warning'`}),` or `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};