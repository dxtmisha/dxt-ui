import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiClaudeCliParser - Claude Code CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aiclaudecliparser-class`,children:`AiClaudeCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiClaudeCliParser`}),` class extends `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (which inherits from `,c.jsx(n.code,{children:`AiCliParser`}),`) and binds `,c.jsx(n.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` to parse JSON result envelopes (`,c.jsx(n.code,{children:`claude --output-format json`}),`), NDJSON streaming lines (`,c.jsx(n.code,{children:`claude --output-format stream-json --verbose --include-partial-messages`}),`), and Anthropic prompt-cache token metrics into standardized Vercel AI SDK v4 structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Stream-JSON Inheritance`}),` — specializes `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiClaudeCliStreamEvent, AiClaudeCliResultPayload, AiClaudeCliUsage>`}),` with `,c.jsx(n.code,{children:`AI_CLAUDE_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'claude-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Claude Code CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Envelope vs User JSON Discrimination`}),` — matches genuine Claude `,c.jsx(n.code,{children:`type: 'result'`}),` envelopes carrying own envelope keys while preserving plain text, JSON arrays, and arbitrary user-generated JSON objects as response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Anthropic SSE Stream Parsing`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` extracts `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` metadata (when `,c.jsx(n.code,{children:`session_id`}),` is non-empty), nested `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) chunks, and terminal `,c.jsx(n.code,{children:`result`}),` payloads (including `,c.jsx(n.code,{children:`is_error`}),` detection).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Cache Usage Aggregation`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` computes total input tokens by summing `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, and `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),` while preserving `,c.jsx(n.code,{children:`0`}),` values, accepting `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` inputs, and rejecting non-finite numbers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — routes `,c.jsx(n.code,{children:`is_error: true`}),` and empty non-`,c.jsx(n.code,{children:`success`}),` subtypes through `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'claude-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiClaudeCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(n.code,{children:`stdout`}),` is not a Claude CLI result envelope (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiClaudeCliUsage> | null): AiCliUsage`}),` — Converts Claude CLI token counters (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) into normalized `,c.jsx(n.code,{children:`AiCliUsage`}),` (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiClaudeCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiclaudecliusage`,children:`AiClaudeCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — Cache read input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — Cache creation input tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclaudecliresultpayload`,children:`AiClaudeCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_during_execution'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether the execution ended with an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Generated response text or error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiClaudeCliUsage`}),` — Raw token usage metrics.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiclaudeclistreamevent`,children:`AiClaudeCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Event subtype (e.g. `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether a terminal `,c.jsx(n.code,{children:`result`}),` event indicates an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Final result text in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiClaudeCliUsage`}),` — Token usage metrics in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiClaudeCliStreamInnerEvent`}),` — Nested Anthropic SSE event for `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};