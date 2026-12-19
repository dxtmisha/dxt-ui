import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCodexCliParser - OpenAI Codex CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aicodexcliparser-class`,children:`AiCodexCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCodexCliParser`}),` class extends `,c.jsx(n.code,{children:`AiCliParser`}),` to parse NDJSON event streams emitted by OpenAI Codex CLI (`,c.jsx(n.code,{children:`codex exec --json`}),`) and Codex token usage metrics into standardized Vercel AI SDK v4 data structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized NDJSON Stream Mapping`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` converts `,c.jsx(n.code,{children:`thread.started`}),` (with non-empty `,c.jsx(n.code,{children:`thread_id`}),`), `,c.jsx(n.code,{children:`item.completed`}),` (`,c.jsx(n.code,{children:`agent_message`}),`), `,c.jsx(n.code,{children:`turn.completed`}),`, `,c.jsx(n.code,{children:`turn.failed`}),`, and top-level `,c.jsx(n.code,{children:`error`}),` events into `,c.jsx(n.code,{children:`AiCliStreamAction`}),` records, returning `,c.jsx(n.code,{children:`undefined`}),` for plain-text lines.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified NDJSON Generation Fallback`}),` — `,c.jsx(n.code,{children:`toGenerateResult()`}),` aggregates recognized NDJSON events into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` while preserving plain text, JSON arrays, and non-Codex JSON objects when no Codex events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Usage Normalization`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` converts CLI `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cached_input_tokens`}),`, and `,c.jsx(n.code,{children:`output_tokens`}),` into `,c.jsx(n.code,{children:`AiCliUsage`}),` (with clamped `,c.jsx(n.code,{children:`noCache`}),` calculation, `,c.jsx(n.code,{children:`0`}),` preservation, and non-finite filtering).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — maps `,c.jsx(n.code,{children:`turn.failed`}),` and `,c.jsx(n.code,{children:`error`}),` events to terminal result error details and reports empty failed generations to `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'codex-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCodexCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw NDJSON `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no recognized Codex events are present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCodexCliUsage> | null): AiCliUsage`}),` — Converts raw Codex CLI token counters into normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` metrics.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCodexCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aicodexcliusage`,children:`AiCodexCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Total input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached_input_tokens?: number`}),` — Cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliitem`,children:`AiCodexCliItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Unique item identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Item kind (e.g. `,c.jsx(n.code,{children:`'agent_message'`}),`, `,c.jsx(n.code,{children:`'reasoning'`}),`, `,c.jsx(n.code,{children:`'command_execution'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Text content for message or reasoning items.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexcliturnerror`,children:`AiCodexCliTurnError`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Human-readable error message nested inside `,c.jsx(n.code,{children:`turn.failed`}),` events.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicodexclistreamevent`,children:`AiCodexCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'thread.started'`}),`, `,c.jsx(n.code,{children:`'turn.started'`}),`, `,c.jsx(n.code,{children:`'item.completed'`}),`, `,c.jsx(n.code,{children:`'turn.completed'`}),`, `,c.jsx(n.code,{children:`'turn.failed'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thread_id?: string`}),` — Thread identifier in `,c.jsx(n.code,{children:`thread.started`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: AiCodexCliItem`}),` — Item payload in `,c.jsx(n.code,{children:`item.*`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCodexCliUsage`}),` — Token usage metrics in `,c.jsx(n.code,{children:`turn.completed`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiCodexCliTurnError`}),` — Error payload in `,c.jsx(n.code,{children:`turn.failed`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — Error message in top-level `,c.jsx(n.code,{children:`error`}),` events.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};