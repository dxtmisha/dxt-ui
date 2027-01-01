import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Functions/toAiUsage - Normalize Token Usage Metrics`}),`
`,c.jsx(t.h1,{id:`toaiusage`,children:c.jsx(t.code,{children:`toAiUsage`})}),`
`,c.jsxs(t.p,{children:[`Builds a normalized Vercel AI SDK v4 `,c.jsx(t.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(t.code,{children:`AiCliUsage`}),`) object from optional token usage counters. Used across CLI and HTTP/SSE endpoint parsers to guarantee a consistent, strictly validated usage shape.`]}),`
`,c.jsx(t.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Accepts an optional or nullable `,c.jsx(t.code,{children:`Readonly<AiUsageInput>`}),` object (when omitted, `,c.jsx(t.code,{children:`undefined`}),`, or `,c.jsx(t.code,{children:`null`}),`, all token fields default to `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Validates every metric through `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`toFiniteNumber()`})}),`, preserving valid `,c.jsx(t.code,{children:`0`}),` counters while converting `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`, `,c.jsx(t.code,{children:`-Infinity`}),`, and non-numeric runtime values to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Never mutates caller input and always allocates fresh `,c.jsx(t.code,{children:`inputTokens`}),` and `,c.jsx(t.code,{children:`outputTokens`}),` objects so repeated calls remain completely isolated.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Optional partial token usage counts:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTotal?: number`}),` — Total input tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputNoCache?: number`}),` — Non-cached input tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheRead?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputCacheWrite?: number`}),` — Input tokens written to cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTotal?: number`}),` — Total output tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputText?: number`}),` — Text output tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputReasoning?: number`}),` — Reasoning output tokens.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`AiCliUsage`}),` — Normalized Vercel AI SDK v4 usage object:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens`}),`: `,c.jsx(t.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` for each field).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens`}),`: `,c.jsx(t.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(t.code,{children:`number | undefined`}),` for each field).`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`helper-tofinitenumber`,children:[`Helper: `,c.jsx(t.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(t.p,{children:[`Returns the numeric value as-is when `,c.jsx(t.code,{children:`typeof value === 'number'`}),` and `,c.jsx(t.code,{children:`Number.isFinite(value)`}),` is `,c.jsx(t.code,{children:`true`}),`, otherwise returns `,c.jsx(t.code,{children:`undefined`}),`. Does `,c.jsx(t.strong,{children:`not`}),` coerce strings, booleans, or `,c.jsx(t.code,{children:`bigint`}),` values.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Arbitrary value to validate.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — Finite number (including `,c.jsx(t.code,{children:`0`}),` and negative numbers) or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

const usage = toAiUsage({
  inputTotal: 1500,
  inputNoCache: 1200,
  inputCacheRead: 300,
  outputTotal: 420,
  outputText: 320,
  outputReasoning: 100
})

// {
//   inputTokens: { total: 1500, noCache: 1200, cacheRead: 300, cacheWrite: undefined },
//   outputTokens: { total: 420, text: 320, reasoning: 100 }
// }

const empty = toAiUsage()
// All fields in inputTokens and outputTokens are undefined

toFiniteNumber(0)         // 0
toFiniteNumber(Number.NaN) // undefined
toFiniteNumber('42')      // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};