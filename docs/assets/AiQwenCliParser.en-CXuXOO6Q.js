import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiQwenCliParser - Qwen Code CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aiqwencliparser-class`,children:`AiQwenCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiQwenCliParser`}),` class extends `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (which inherits from `,c.jsx(n.code,{children:`AiCliParser`}),`) and binds `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` to parse single JSON result envelopes or JSON arrays of event objects (`,c.jsx(n.code,{children:`qwen --output-format json`}),`), NDJSON streaming lines (`,c.jsx(n.code,{children:`qwen --output-format stream-json --include-partial-messages`}),`), and prompt-cache token metrics into standardized Vercel AI SDK v4 structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Stream-JSON Inheritance`}),` — specializes `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiQwenCliStreamEvent, AiQwenCliResultPayload, AiQwenCliUsage>`}),` with `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Qwen Code CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single Envelope & Event-Array Resolution`}),` — overrides `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` to match either a standalone `,c.jsx(n.code,{children:`type: 'result'`}),` envelope or scan backward through a JSON event array (such as `,c.jsx(n.code,{children:`[system, assistant, result]`}),`) to extract the latest `,c.jsx(n.code,{children:`result`}),` envelope while preserving plain text and arbitrary user JSON arrays/objects as response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Stream-Event Parsing`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` extracts `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` metadata (when `,c.jsx(n.code,{children:`session_id`}),` is non-empty), nested `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) chunks, and terminal `,c.jsx(n.code,{children:`result`}),` payloads (including `,c.jsx(n.code,{children:`is_error`}),` detection).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Cache Usage Aggregation`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` computes total input tokens by summing `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, and `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),` while preserving `,c.jsx(n.code,{children:`0`}),` values, accepting `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` inputs, and rejecting non-finite numbers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — routes `,c.jsx(n.code,{children:`is_error: true`}),` and empty non-`,c.jsx(n.code,{children:`success`}),` subtypes through `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiQwenCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` (single JSON result envelope or JSON array of events) into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when no Qwen CLI result envelope is found (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`, using the overridden `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiQwenCliUsage> | null): AiCliUsage`}),` — Converts Qwen CLI token counters (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) into normalized `,c.jsx(n.code,{children:`AiCliUsage`}),` (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiQwenCliParser } from '@dxtmisha/ai'

const parser = new AiQwenCliParser()

const result = parser.toGenerateResult(
  JSON.stringify([
    { type: 'system', subtype: 'init', session_id: 'qwen-sess-1' },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      session_id: 'qwen-sess-1',
      result: 'Done.',
      usage: {
        input_tokens: 90,
        cache_read_input_tokens: 20,
        cache_creation_input_tokens: 5,
        output_tokens: 35
      }
    }
  ]),
  'qwen3-coder-plus'
)

const action = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-sess-1"}')
// { type: 'metadata', id: 'qwen-sess-1' }
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiqwencliusage`,children:`AiQwenCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — Cache read input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — Cache creation input tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwencliresultpayload`,children:`AiQwenCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_during_execution'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether the execution ended with an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Generated response text or error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — Raw token usage metrics.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwenclistreamevent`,children:`AiQwenCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Event subtype (e.g. `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether a terminal `,c.jsx(n.code,{children:`result`}),` event indicates an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Final result text in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — Token usage metrics in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiQwenCliStreamInnerEvent`}),` — Nested stream event for `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};