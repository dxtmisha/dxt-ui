import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiCodexCliParser - OpenAI Codex CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aicodexcliparser-class`,children:`AiCodexCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiCodexCliParser`}),` class extends `,c.jsx(t.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by OpenAI Codex CLI (`,c.jsx(t.code,{children:`codex exec --json`}),`) and Codex token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` converts `,c.jsx(t.code,{children:`thread.started`}),` (with non-empty `,c.jsx(t.code,{children:`thread_id`}),`), `,c.jsx(t.code,{children:`item.completed`}),` (`,c.jsx(t.code,{children:`agent_message`}),`), `,c.jsx(t.code,{children:`turn.completed`}),`, `,c.jsx(t.code,{children:`turn.failed`}),`, and top-level `,c.jsx(t.code,{children:`error`}),` events into `,c.jsx(t.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(t.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified NDJSON Generation Fallback`}),` — `,c.jsx(t.code,{children:`toGenerateResult()`}),` aggregates recognized NDJSON events into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` while preserving plain text, JSON arrays, and non-Codex JSON objects when no Codex events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` converts CLI `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cached_input_tokens`}),`, and `,c.jsx(t.code,{children:`output_tokens`}),` into `,c.jsx(t.code,{children:`AiCliUsage`}),` (with clamped `,c.jsx(t.code,{children:`noCache`}),` calculation, `,c.jsx(t.code,{children:`0`}),` preservation, and non-finite filtering).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — maps `,c.jsx(t.code,{children:`turn.failed`}),` and `,c.jsx(t.code,{children:`error`}),` events to terminal result error details and reports empty failed generations to `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(t.code,{children:`type`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized Codex events are present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Converts raw Codex CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

const parser = new AiCodexCliParser()

const stdout = [
  JSON.stringify({ type: 'thread.started', thread_id: 'thread-42' }),
  JSON.stringify({
    type: 'item.completed',
    item: { id: 'item_1', type: 'agent_message', text: 'Done.' }
  }),
  JSON.stringify({
    type: 'turn.completed',
    usage: { input_tokens: 100, cached_input_tokens: 40, output_tokens: 30 }
  })
].join('\\n')

const result = parser.toGenerateResult(stdout, 'gpt-5-codex')

const action = parser.parseStreamLine('{"type":"thread.started","thread_id":"thread-42"}')
// { type: 'metadata', id: 'thread-42' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Total input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached_input_tokens?: number`}),` — Cached input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Unique item identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Item kind (e.g. `,c.jsx(t.code,{children:`'agent_message'`}),`, `,c.jsx(t.code,{children:`'reasoning'`}),`, `,c.jsx(t.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — Text content for message or reasoning items.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Human-readable error message nested inside `,c.jsx(t.code,{children:`turn.failed`}),` events.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'thread.started'`}),`, `,c.jsx(t.code,{children:`'turn.started'`}),`, `,c.jsx(t.code,{children:`'item.completed'`}),`, `,c.jsx(t.code,{children:`'turn.completed'`}),`, `,c.jsx(t.code,{children:`'turn.failed'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thread_id?: string`}),` — Thread identifier in `,c.jsx(t.code,{children:`thread.started`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: AiCodexCliItem`}),` — Item payload in `,c.jsx(t.code,{children:`item.*`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCodexCliUsage`}),` — Token usage metrics in `,c.jsx(t.code,{children:`turn.completed`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiCodexCliTurnError`}),` — Error payload in `,c.jsx(t.code,{children:`turn.failed`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — Error message in top-level `,c.jsx(t.code,{children:`error`}),` events.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};