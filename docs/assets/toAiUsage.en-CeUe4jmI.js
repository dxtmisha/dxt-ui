import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Functions/toAiUsage - Normalize Token Usage Metrics`}),`
`,c.jsx(n.h1,{id:`toaiusage`,children:c.jsx(n.code,{children:`toAiUsage`})}),`
`,c.jsxs(n.p,{children:[`Builds a normalized Vercel AI SDK v4 `,c.jsx(n.code,{children:`LanguageModelV4Usage`}),` (`,c.jsx(n.code,{children:`AiCliUsage`}),`) object from optional token usage counters. Used across CLI and HTTP/SSE endpoint parsers to guarantee a consistent, strictly validated usage shape.`]}),`
`,c.jsx(n.h2,{id:`how-it-works`,children:`How it works`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Accepts an optional or nullable `,c.jsx(n.code,{children:`Readonly<AiUsageInput>`}),` object (when omitted, `,c.jsx(n.code,{children:`undefined`}),`, or `,c.jsx(n.code,{children:`null`}),`, all token fields default to `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Validates every metric through `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`toFiniteNumber()`})}),`, preserving valid `,c.jsx(n.code,{children:`0`}),` counters while converting `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, `,c.jsx(n.code,{children:`-Infinity`}),`, and non-numeric runtime values to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Never mutates caller input and always allocates fresh `,c.jsx(n.code,{children:`inputTokens`}),` and `,c.jsx(n.code,{children:`outputTokens`}),` objects so repeated calls remain completely isolated.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metrics?: Readonly<AiUsageInput> | null`}),` — Optional partial token usage counts:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTotal?: number`}),` — Total input tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputNoCache?: number`}),` — Non-cached input tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheRead?: number`}),` — Cached input tokens read.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputCacheWrite?: number`}),` — Input tokens written to cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTotal?: number`}),` — Total output tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputText?: number`}),` — Text output tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputReasoning?: number`}),` — Reasoning output tokens.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`AiCliUsage`}),` — Normalized Vercel AI SDK v4 usage object:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens`}),`: `,c.jsx(n.code,{children:`{ total, noCache, cacheRead, cacheWrite }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` for each field).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens`}),`: `,c.jsx(n.code,{children:`{ total, text, reasoning }`}),` (`,c.jsx(n.code,{children:`number | undefined`}),` for each field).`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`helper-tofinitenumber`,children:[`Helper: `,c.jsx(n.code,{children:`toFiniteNumber`})]}),`
`,c.jsxs(n.p,{children:[`Returns the numeric value as-is when `,c.jsx(n.code,{children:`typeof value === 'number'`}),` and `,c.jsx(n.code,{children:`Number.isFinite(value)`}),` is `,c.jsx(n.code,{children:`true`}),`, otherwise returns `,c.jsx(n.code,{children:`undefined`}),`. Does `,c.jsx(n.strong,{children:`not`}),` coerce strings, booleans, or `,c.jsx(n.code,{children:`bigint`}),` values.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Arbitrary value to validate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Finite number (including `,c.jsx(n.code,{children:`0`}),` and negative numbers) or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toAiUsage, toFiniteNumber } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};