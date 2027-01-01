import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiAntigravityCliParser - Antigravity CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aiantigravitycliparser-class`,children:`AiAntigravityCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiAntigravityCliParser`}),` class extends `,c.jsx(t.code,{children:`AiCliParser`}),` to parse JSON result envelopes (`,c.jsx(t.code,{children:`agy --output-format json`}),`), NDJSON streaming lines (`,c.jsx(t.code,{children:`agy --output-format stream-json`}),`), and Antigravity token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Envelope vs User JSON Discrimination`}),` — validates own properties and value types (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`status`}),`, `,c.jsx(t.code,{children:`conversation_id`}),`, `,c.jsx(t.code,{children:`usage`}),`) to distinguish genuine CLI result envelopes from plain text, JSON arrays, or arbitrary user-generated JSON objects without losing content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` converts `,c.jsx(t.code,{children:`init`}),` (with non-empty `,c.jsx(t.code,{children:`conversation_id`}),`), `,c.jsx(t.code,{children:`step_update`}),` (`,c.jsx(t.code,{children:`agent_response`}),`), and `,c.jsx(t.code,{children:`result`}),` events into `,c.jsx(t.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(t.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` converts CLI `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`thinking_tokens`}),`, and `,c.jsx(t.code,{children:`cache_read_tokens`}),` into `,c.jsx(t.code,{children:`AiCliUsage`}),` (with clamped `,c.jsx(t.code,{children:`text`}),` vs `,c.jsx(t.code,{children:`reasoning`}),` breakdown).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — reports non-`,c.jsx(t.code,{children:`SUCCESS`}),` empty CLI statuses to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains a string `,c.jsx(t.code,{children:`event`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(t.code,{children:`stdout`}),` is not a CLI result envelope.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Converts raw CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

const parser = new AiAntigravityCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    conversation_id: 'conv-1',
    status: 'SUCCESS',
    response: 'Done.',
    usage: { input_tokens: 20, output_tokens: 5, thinking_tokens: 2 }
  }),
  'gemini-4-hydrogen'
)

const action = parser.parseStreamLine('{"event":"init","conversation_id":"conv-1"}')
// { type: 'metadata', id: 'conv-1' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thinking_tokens?: number`}),` — Reasoning/thinking tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_tokens?: number`}),` — Cache read tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — Total tokens count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — Session conversation identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — CLI execution status (e.g. `,c.jsx(t.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — Generated response text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiAntigravityCliUsage`}),` — Raw CLI token usage metrics.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — Event kind (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'step_update'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conversation_id?: string`}),` — Session conversation identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — Incremental step update payload.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: AiAntigravityCliResultPayload`}),` — Terminal result payload.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};