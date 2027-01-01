import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiEndpointParser - HTTP & SSE Response Parser`}),`
`,c.jsx(t.h1,{id:`aiendpointparser-class`,children:`AiEndpointParser Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiEndpointParser`}),` class parses non-streaming JSON or plain-text responses, raw Server-Sent Events (SSE) frames, SSE `,c.jsx(t.code,{children:`data:`}),` payloads, and simplified token usage objects returned by an `,c.jsx(t.code,{children:`AiEndpoint`}),` backend into normalized structures compatible with Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Non-Streaming Parsing`}),` — extracts response text from `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`content`}),`, or `,c.jsx(t.code,{children:`message`}),` fields (or plain strings), along with validated `,c.jsx(t.code,{children:`finishReason`}),`, optional `,c.jsx(t.code,{children:`reasoning`}),`, and `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`WHATWG-Compliant SSE Framing`}),` — splits `,c.jsx(t.code,{children:`event:`}),` and `,c.jsx(t.code,{children:`data:`}),` lines across LF/CRLF boundaries, joins multi-line `,c.jsx(t.code,{children:`data:`}),` blocks with `,c.jsx(t.code,{children:`\\n`}),`, and strips at most one leading space after `,c.jsx(t.code,{children:`data:`}),` so plain-text token whitespace is preserved.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified SSE Event Support`}),` — handles `,c.jsx(t.code,{children:`[DONE]`}),`, `,c.jsx(t.code,{children:`finish`}),` / `,c.jsx(t.code,{children:`done`}),`, `,c.jsx(t.code,{children:`reasoning`}),` / `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`error`}),`, text deltas (`,c.jsx(t.code,{children:`delta`}),` / `,c.jsx(t.code,{children:`text`}),` / `,c.jsx(t.code,{children:`content`}),`), JSON strings, and plain-text fallbacks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Hook Overrides`}),` — supports optional `,c.jsx(t.code,{children:`parseResponse`}),` and `,c.jsx(t.code,{children:`parseSseEvent`}),` hooks cloned defensively at construction time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR & Browser Isomorphic`}),` — pure TypeScript logic with zero DOM or Node-specific dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — optional custom parsing hooks forwarded from `,c.jsx(t.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`parsing--normalization`,children:`Parsing & Normalization`}),`
`,c.jsx(t.h4,{id:`parsegeneratepayload`,children:c.jsx(t.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(t.p,{children:[`Parses a non-streaming JSON or plain-text response body into a normalized `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: unknown`}),` — parsed JSON object or plain-text string returned by the backend.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiEndpointResponsePayload`}),` — normalized payload containing `,c.jsx(t.code,{children:`text`}),` and optional `,c.jsx(t.code,{children:`reasoning`}),`, validated `,c.jsx(t.code,{children:`finishReason`}),`, and `,c.jsx(t.code,{children:`usage`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Order confirmed',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(t.h4,{id:`parsessechunk`,children:c.jsx(t.code,{children:`parseSseChunk`})}),`
`,c.jsxs(t.p,{children:[`Parses a single SSE `,c.jsx(t.code,{children:`data:`}),` payload string into a normalized `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`reasoning`}),`, `,c.jsx(t.code,{children:`finish`}),`, or `,c.jsx(t.code,{children:`error`}),`), or `,c.jsx(t.code,{children:`undefined`}),` when empty or ignorable.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — raw SSE data payload string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: string`}),` — optional SSE `,c.jsx(t.code,{children:`event:`}),` name used as a fallback discriminator when JSON omits `,c.jsx(t.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — normalized stream chunk or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Thinking..."}')
// { type: 'reasoning', text: 'Thinking...' }
`})}),`
`,c.jsx(t.h4,{id:`parsesseframe`,children:c.jsx(t.code,{children:`parseSseFrame`})}),`
`,c.jsxs(t.p,{children:[`Parses a raw SSE frame containing `,c.jsx(t.code,{children:`event:`}),` and `,c.jsx(t.code,{children:`data:`}),` lines into a normalized `,c.jsx(t.code,{children:`AiEndpointStreamChunk`}),`. Ignores empty and comment-only frames without `,c.jsx(t.code,{children:`data:`}),` lines.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`frame: string`}),` — raw SSE frame text delimited by blank lines.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiEndpointStreamChunk | undefined`}),` — normalized stream chunk or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(t.h4,{id:`tosdkusage`,children:c.jsx(t.code,{children:`toSdkUsage`})}),`
`,c.jsxs(t.p,{children:[`Converts optional simplified endpoint token counts (`,c.jsx(t.code,{children:`inputTokens`}),`, `,c.jsx(t.code,{children:`outputTokens`}),`) into a normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) object via `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — optional endpoint token counts.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — normalized Vercel AI SDK v4 usage metrics.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiendpointresponsepayload`,children:c.jsx(t.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text: string`}),` — assistant response text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning?: string`}),` — optional reasoning text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — optional validated finish reason.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — optional token counts.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};