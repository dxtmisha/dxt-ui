import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiEndpointParser - HTTP & SSE Response Parser`}),`
`,c.jsx(n.h1,{id:`aiendpointparser-class`,children:`AiEndpointParser Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiEndpointParser`}),` class parses non-streaming JSON or plain-text responses, raw Server-Sent Events (SSE) frames, SSE `,c.jsx(n.code,{children:`data:`}),` payloads, and simplified token usage objects returned by an `,c.jsx(n.code,{children:`AiEndpoint`}),` backend into normalized structures compatible with Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Non-Streaming Parsing`}),` — extracts response text from `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`content`}),`, or `,c.jsx(n.code,{children:`message`}),` fields (or plain strings), along with validated `,c.jsx(n.code,{children:`finishReason`}),`, optional `,c.jsx(n.code,{children:`reasoning`}),`, and `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`WHATWG-Compliant SSE Framing`}),` — splits `,c.jsx(n.code,{children:`event:`}),` and `,c.jsx(n.code,{children:`data:`}),` lines across LF/CRLF boundaries, joins multi-line `,c.jsx(n.code,{children:`data:`}),` blocks with `,c.jsx(n.code,{children:`\\n`}),`, and strips at most one leading space after `,c.jsx(n.code,{children:`data:`}),` so plain-text token whitespace is preserved.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified SSE Event Support`}),` — handles `,c.jsx(n.code,{children:`[DONE]`}),`, `,c.jsx(n.code,{children:`finish`}),` / `,c.jsx(n.code,{children:`done`}),`, `,c.jsx(n.code,{children:`reasoning`}),` / `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`error`}),`, text deltas (`,c.jsx(n.code,{children:`delta`}),` / `,c.jsx(n.code,{children:`text`}),` / `,c.jsx(n.code,{children:`content`}),`), JSON strings, and plain-text fallbacks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Hook Overrides`}),` — supports optional `,c.jsx(n.code,{children:`parseResponse`}),` and `,c.jsx(n.code,{children:`parseSseEvent`}),` hooks cloned defensively at construction time.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR & Browser Isomorphic`}),` — pure TypeScript logic with zero DOM or Node-specific dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiEndpointParser(
  options?: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'>
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: Pick<AiEndpointOptions, 'parseResponse' | 'parseSseEvent'> = {}`}),` — optional custom parsing hooks forwarded from `,c.jsx(n.code,{children:`AiEndpointOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`parsing--normalization`,children:`Parsing & Normalization`}),`
`,c.jsx(n.h4,{id:`parsegeneratepayload`,children:c.jsx(n.code,{children:`parseGeneratePayload`})}),`
`,c.jsxs(n.p,{children:[`Parses a non-streaming JSON or plain-text response body into a normalized `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: unknown`}),` — parsed JSON object or plain-text string returned by the backend.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiEndpointResponsePayload`}),` — normalized payload containing `,c.jsx(n.code,{children:`text`}),` and optional `,c.jsx(n.code,{children:`reasoning`}),`, validated `,c.jsx(n.code,{children:`finishReason`}),`, and `,c.jsx(n.code,{children:`usage`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parser = new AiEndpointParser()
const payload = parser.parseGeneratePayload({
  text: 'Order confirmed',
  finishReason: 'stop',
  usage: { inputTokens: 15, outputTokens: 6 }
})
`})}),`
`,c.jsx(n.h4,{id:`parsessechunk`,children:c.jsx(n.code,{children:`parseSseChunk`})}),`
`,c.jsxs(n.p,{children:[`Parses a single SSE `,c.jsx(n.code,{children:`data:`}),` payload string into a normalized `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),` (`,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`reasoning`}),`, `,c.jsx(n.code,{children:`finish`}),`, or `,c.jsx(n.code,{children:`error`}),`), or `,c.jsx(n.code,{children:`undefined`}),` when empty or ignorable.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — raw SSE data payload string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: string`}),` — optional SSE `,c.jsx(n.code,{children:`event:`}),` name used as a fallback discriminator when JSON omits `,c.jsx(n.code,{children:`type`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — normalized stream chunk or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseChunk('{"type":"reasoning-delta","delta":"Thinking..."}')
// { type: 'reasoning', text: 'Thinking...' }
`})}),`
`,c.jsx(n.h4,{id:`parsesseframe`,children:c.jsx(n.code,{children:`parseSseFrame`})}),`
`,c.jsxs(n.p,{children:[`Parses a raw SSE frame containing `,c.jsx(n.code,{children:`event:`}),` and `,c.jsx(n.code,{children:`data:`}),` lines into a normalized `,c.jsx(n.code,{children:`AiEndpointStreamChunk`}),`. Ignores empty and comment-only frames without `,c.jsx(n.code,{children:`data:`}),` lines.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`frame: string`}),` — raw SSE frame text delimited by blank lines.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiEndpointStreamChunk | undefined`}),` — normalized stream chunk or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const chunk = parser.parseSseFrame('event: finish\\ndata: {"finishReason":"stop"}')
// { type: 'finish', finishReason: 'stop' }
`})}),`
`,c.jsx(n.h4,{id:`tosdkusage`,children:c.jsx(n.code,{children:`toSdkUsage`})}),`
`,c.jsxs(n.p,{children:[`Converts optional simplified endpoint token counts (`,c.jsx(n.code,{children:`inputTokens`}),`, `,c.jsx(n.code,{children:`outputTokens`}),`) into a normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) object via `,c.jsx(n.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiEndpointResponsePayload['usage']`}),` — optional endpoint token counts.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — normalized Vercel AI SDK v4 usage metrics.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const usage = parser.toSdkUsage({ inputTokens: 10, outputTokens: 4 })
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiendpointresponsepayload`,children:c.jsx(n.code,{children:`AiEndpointResponsePayload`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text: string`}),` — assistant response text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning?: string`}),` — optional reasoning text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finishReason?: 'stop' | 'length' | 'content-filter' | 'tool-calls' | 'error' | 'other'`}),` — optional validated finish reason.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: { inputTokens?: number; outputTokens?: number; totalTokens?: number }`}),` — optional token counts.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};