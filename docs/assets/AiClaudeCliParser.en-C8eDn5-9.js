import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiClaudeCliParser - Claude Code CLI Output Parser`}),`
`,c.jsx(t.h1,{id:`aiclaudecliparser-class`,children:`AiClaudeCliParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiClaudeCliParser`}),` class extends `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` (which inherits from `,c.jsx(t.code,{children:`AiCliParser`}),`) and binds `,c.jsx(t.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` to parse JSON result envelopes (`,c.jsx(t.code,{children:`claude --output-format json`}),`), NDJSON streaming lines (`,c.jsx(t.code,{children:`claude --output-format stream-json --verbose --include-partial-messages`}),`), and Anthropic prompt-cache token metrics into standardized Vercel AI SDK v4 structures.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Stream-JSON Inheritance`}),` — specializes `,c.jsx(t.code,{children:`AiStreamJsonCliParser<AiClaudeCliStreamEvent, AiClaudeCliResultPayload, AiClaudeCliUsage>`}),` with `,c.jsx(t.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'claude-cli'`}),`, `,c.jsx(t.code,{children:`displayName: 'Claude Code CLI'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Envelope vs User JSON Discrimination`}),` — matches genuine Claude `,c.jsx(t.code,{children:`type: 'result'`}),` envelopes carrying own envelope keys while preserving plain text, JSON arrays, and arbitrary user-generated JSON objects as response text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested Anthropic SSE Stream Parsing`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` extracts `,c.jsx(t.code,{children:`system`}),`/`,c.jsx(t.code,{children:`init`}),` metadata (when `,c.jsx(t.code,{children:`session_id`}),` is non-empty), nested `,c.jsx(t.code,{children:`stream_event`}),` (`,c.jsx(t.code,{children:`content_block_delta`}),` / `,c.jsx(t.code,{children:`text_delta`}),`) chunks, and terminal `,c.jsx(t.code,{children:`result`}),` payloads (including `,c.jsx(t.code,{children:`is_error`}),` detection).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prompt Cache Usage Aggregation`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` computes total input tokens by summing `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),`, and `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),` while preserving `,c.jsx(t.code,{children:`0`}),` values, accepting `,c.jsx(t.code,{children:`Readonly`}),` / `,c.jsx(t.code,{children:`null`}),` inputs, and rejecting non-finite numbers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Centralized Error Routing`}),` — routes `,c.jsx(t.code,{children:`is_error: true`}),` and empty non-`,c.jsx(t.code,{children:`success`}),` subtypes through `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'claude-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiClaudeCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(t.code,{children:`type`}),` field, returning `,c.jsx(t.code,{children:`undefined`}),` for plain text or non-event JSON (inherited from `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(t.code,{children:`undefined`}),` for plain text fallback (inherited from `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(t.code,{children:`stdout`}),` into `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(t.code,{children:`stdout`}),` is not a Claude CLI result envelope (inherited from `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiClaudeCliUsage> | null): AiCliUsage`}),` — Converts Claude CLI token counters (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`) into normalized `,c.jsx(t.code,{children:`AiCliUsage`}),` (inherited from `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiClaudeCliParser } from '@dxtmisha/ai'

const parser = new AiClaudeCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'sess-1',
    result: 'Done.',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 25,
      cache_creation_input_tokens: 15,
      output_tokens: 30
    }
  }),
  'claude-sonnet-4-5'
)

const action = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"sess-1"}')
// { type: 'metadata', id: 'sess-1' }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiclaudecliusage`,children:`AiClaudeCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — Cache read input tokens count.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — Cache creation input tokens count.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclaudecliresultpayload`,children:`AiClaudeCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_during_execution'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — Whether the execution ended with an error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — Generated response text or error message.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiClaudeCliUsage`}),` — Raw token usage metrics.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiclaudeclistreamevent`,children:`AiClaudeCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — Event type (`,c.jsx(t.code,{children:`'system'`}),`, `,c.jsx(t.code,{children:`'stream_event'`}),`, `,c.jsx(t.code,{children:`'assistant'`}),`, `,c.jsx(t.code,{children:`'user'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — Event subtype (e.g. `,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — Whether a terminal `,c.jsx(t.code,{children:`result`}),` event indicates an error.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — Final result text in terminal `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiClaudeCliUsage`}),` — Token usage metrics in terminal `,c.jsx(t.code,{children:`result`}),` events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: AiClaudeCliStreamInnerEvent`}),` — Nested Anthropic SSE event for `,c.jsx(t.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};