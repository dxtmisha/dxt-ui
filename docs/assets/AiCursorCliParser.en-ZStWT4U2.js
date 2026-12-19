import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiCursorCliParser - Cursor Agent CLI Output Parser`}),`
`,c.jsx(n.h1,{id:`aicursorcliparser-class`,children:`AiCursorCliParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiCursorCliParser`}),` class extends `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (which inherits from `,c.jsx(n.code,{children:`AiCliParser`}),`) and binds `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` to parse Cursor Agent CLI JSON result envelopes (`,c.jsx(n.code,{children:`agent --output-format json`}),`), NDJSON streaming lines (`,c.jsx(n.code,{children:`agent --output-format stream-json --stream-partial-output`}),`), Cursor-specific `,c.jsx(n.code,{children:`assistant`}),` message content blocks, and token usage metrics into standardized Vercel AI SDK v4 structures.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Stream-JSON Inheritance`}),` — specializes `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiCursorCliStreamEvent, AiCursorCliResultPayload, AiCursorCliUsage>`}),` with `,c.jsx(n.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Cursor Agent CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cursor `,c.jsx(n.code,{children:`assistant`}),` Event Extraction`]}),` — overrides `,c.jsx(n.code,{children:`parseExtraStreamEvent()`}),` to extract non-empty `,c.jsx(n.code,{children:`text-delta`}),` chunks from `,c.jsx(n.code,{children:`type: 'assistant'`}),` events, supporting both plain string `,c.jsx(n.code,{children:`message.content`}),` and arrays of `,c.jsx(n.code,{children:`{ type: 'text', text }`}),` content blocks while safely skipping non-text or malformed entries.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Dual Stream Delta Support`}),` — handles both Cursor `,c.jsx(n.code,{children:`assistant`}),` message payloads and Anthropic-style `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) events alongside `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` session metadata and terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Envelope vs User JSON Discrimination`}),` — matches genuine Cursor `,c.jsx(n.code,{children:`type: 'result'`}),` envelopes carrying own envelope keys while preserving plain text, JSON arrays, and arbitrary user-generated JSON objects as response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Cache Usage Aggregation`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` computes total input tokens by summing `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, and `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),` while preserving `,c.jsx(n.code,{children:`0`}),` values, accepting `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` inputs, and rejecting non-finite numbers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Error Routing`}),` — routes `,c.jsx(n.code,{children:`is_error: true`}),` and empty non-`,c.jsx(n.code,{children:`success`}),` subtypes through `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'cursor-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Builds a normalized `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiCursorCliStreamEvent | undefined`}),` — Parses a single NDJSON line when it contains an own string `,c.jsx(n.code,{children:`type`}),` field, returning `,c.jsx(n.code,{children:`undefined`}),` for plain text or non-event JSON (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Maps a single trimmed NDJSON line into a normalized `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, or `,c.jsx(n.code,{children:`undefined`}),` for plain text fallback (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Returns an empty normalized Vercel AI SDK v4 token usage object (inherited from `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Parses raw `,c.jsx(n.code,{children:`stdout`}),` into `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, falling back to plain text when `,c.jsx(n.code,{children:`stdout`}),` is not a Cursor Agent CLI result envelope (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiCursorCliUsage> | null): AiCliUsage`}),` — Converts Cursor Agent CLI token counters (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) into normalized `,c.jsx(n.code,{children:`AiCliUsage`}),` (inherited from `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`protected-methods`,children:`Protected Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseExtraStreamEvent(event: AiCursorCliStreamEvent): AiCliStreamAction | undefined`}),` — Intercepts Cursor `,c.jsx(n.code,{children:`type === 'assistant'`}),` stream events and emits `,c.jsx(n.code,{children:`{ type: 'text-delta', delta }`}),` when extracted text is non-empty.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string`}),` — Extracts and concatenates text from a Cursor `,c.jsx(n.code,{children:`assistant`}),` message payload (`,c.jsx(n.code,{children:`string`}),` or `,c.jsx(n.code,{children:`{ type: 'text', text }`}),` content parts), returning `,c.jsx(n.code,{children:`''`}),` for nullish, empty, or non-text inputs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCursorCliParser } from '@dxtmisha/ai'

const parser = new AiCursorCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'cursor-sess-1',
    result: 'Cursor response',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 30,
      cache_creation_input_tokens: 10,
      output_tokens: 45
    }
  }),
  'gpt-5'
)

const action = parser.parseStreamLine(
  JSON.stringify({
    type: 'assistant',
    message: {
      role: 'assistant',
      content: [{ type: 'text', text: 'Hello Cursor!' }]
    }
  })
)
// { type: 'text-delta', delta: 'Hello Cursor!' }
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aicursorcliusage`,children:`AiCursorCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — Non-cached input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — Output tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — Cache read input tokens count.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — Cache creation input tokens count.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliresultpayload`,children:`AiCursorCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Result subtype (e.g. `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether the execution ended with an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Generated response text or error message.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — Raw token usage metrics.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclimessagecontentpart`,children:`AiCursorCliMessageContentPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Content part type (e.g. `,c.jsx(n.code,{children:`'text'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Text content.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorcliassistantmessage`,children:`AiCursorCliAssistantMessage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — Message role (`,c.jsx(n.code,{children:`'assistant'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: AiCursorCliMessageContentPart[] | string`}),` — Content parts array or direct text string.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamdelta`,children:`AiCursorCliStreamDelta`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Delta kind (e.g. `,c.jsx(n.code,{children:`'text_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text?: string`}),` — Incremental text chunk.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreaminnerevent`,children:`AiCursorCliStreamInnerEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Inner event type (e.g. `,c.jsx(n.code,{children:`'content_block_delta'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: AiCursorCliStreamDelta`}),` — Incremental delta payload.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicursorclistreamevent`,children:`AiCursorCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — Event type (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'thinking'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'tool_call'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — Event subtype (e.g. `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — Session identifier.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — Whether a terminal `,c.jsx(n.code,{children:`result`}),` event indicates an error.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — Final result text in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiCursorCliUsage`}),` — Token usage metrics in terminal `,c.jsx(n.code,{children:`result`}),` events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: AiCursorCliAssistantMessage`}),` — Assistant message payload for `,c.jsx(n.code,{children:`type === 'assistant'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiCursorCliStreamInnerEvent`}),` — Nested stream event for `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};