import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/getCurrentDate - Get current date`}),`
`,c.jsx(t.h1,{id:`getcurrentdate`,children:c.jsx(t.code,{children:`getCurrentDate`})}),`
`,c.jsxs(t.p,{children:[`Returns the current date in the specified format. The function is a wrapper around the `,c.jsx(t.code,{children:`Datetime`}),` class and allows you to quickly get a formatted string of the current time.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Warning (SSR):`}),` Using this function for rendering in SSR may lead to hydration mismatches because the time or time zone on the server may differ from the time on the client. It is recommended to use this function inside client-side hooks only (e.g., `,c.jsx(t.code,{children:`onMounted`}),` in Vue or `,c.jsx(t.code,{children:`useEffect`}),` in React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: GeoDate`}),` — type of date format for output (default `,c.jsx(t.code,{children:`'datetime'`}),`). Supports values: `,c.jsx(t.code,{children:`'date'`}),`, `,c.jsx(t.code,{children:`'time'`}),`, `,c.jsx(t.code,{children:`'datetime'`}),`, `,c.jsx(t.code,{children:`'full'`}),`, and others.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeZone?: boolean`}),` — add time zone (default: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`string`}),` — Current date in the specified format.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Standard format (datetime with timezone offset)
const now = getCurrentDate()
// Result: "2024-03-15T14:30:00+03:00"

// Without timezone offset
const local = getCurrentDate('datetime', false)
// Result: "2024-03-15T14:30:00"

// Date only
const date = getCurrentDate('date')
// Result: "2024-03-15"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};