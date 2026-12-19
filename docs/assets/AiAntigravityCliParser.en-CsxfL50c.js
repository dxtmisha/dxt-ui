import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiAntigravityCliParser - Antigravity CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aiantigravitycliparser-class`,children:`AiAntigravityCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiAntigravityCliParser`}),` class extends `,c.jsx(n.code,{children:`AiCliParser`}),` to parse JSON result envelopes (`,c.jsx(n.code,{children:`agy --output-format json`}),`), NDJSON streaming lines (`,c.jsx(n.code,{children:`agy --output-format stream-json`}),`), and Antigravity token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Envelope vs User JSON Discrimination`}),` — validates own properties and value types (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`status`}),`, `,c.jsx(n.code,{children:`conversation_id`}),`, `,c.jsx(n.code,{children:`usage`}),`) to distinguish genuine CLI result envelopes from plain text, JSON arrays, or arbitrary user-generated JSON objects without losing content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` converts `,c.jsx(n.code,{children:`init`}),` (with non-empty `,c.jsx(n.code,{children:`conversation_id`}),`), `,c.jsx(n.code,{children:`step_update`}),` (`,c.jsx(n.code,{children:`agent_response`}),`), and `,c.jsx(n.code,{children:`result`}),` events into `,c.jsx(n.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(n.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` converts CLI `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`thinking_tokens`}),`, and `,c.jsx(n.code,{children:`cache_read_tokens`}),` into `,c.jsx(n.code,{children:`AiCliUsage`}),` (with clamped `,c.jsx(n.code,{children:`text`}),` vs `,c.jsx(n.code,{children:`reasoning`}),` breakdown).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — reports non-`,c.jsx(n.code,{children:`SUCCESS`}),` empty CLI statuses to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'antigravity-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiAntigravityCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains a string `,c.jsx(n.code,{children:`event`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(n.code,{children:`stdout`}),` is not a CLI result envelope.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiAntigravityCliUsage> | null): AiCliUsage`}),` — Converts raw CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiAntigravityCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiantigravitycliusage`,children:`AiAntigravityCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thinking_tokens?: number`}),` — Reasoning/thinking tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_tokens?: number`}),` — Cache read tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — Total tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravitycliresultpayload`,children:`AiAntigravityCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — Session conversation identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — CLI execution status (e.g. `,c.jsx(n.code,{children:`'SUCCESS'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — Generated response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiAntigravityCliUsage`}),` — Raw CLI token usage metrics.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiantigravityclistreamevent`,children:`AiAntigravityCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — Event kind (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'step_update'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conversation_id?: string`}),` — Session conversation identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step_update?: { step_type?: string; text_delta?: string }`}),` — Incremental step update payload.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: AiAntigravityCliResultPayload`}),` — Terminal result payload.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};