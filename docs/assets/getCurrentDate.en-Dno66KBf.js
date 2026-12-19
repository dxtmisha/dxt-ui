import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/getCurrentDate - Get current date`}),`
`,c.jsx(n.h1,{id:`getcurrentdate`,children:c.jsx(n.code,{children:`getCurrentDate`})}),`
`,c.jsxs(n.p,{children:[`Returns the current date in the specified format. The function is a wrapper around the `,c.jsx(n.code,{children:`Datetime`}),` class and allows you to quickly get a formatted string of the current time.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Warning (SSR):`}),` Using this function for rendering in SSR may lead to hydration mismatches because the time or time zone on the server may differ from the time on the client. It is recommended to use this function inside client-side hooks only (e.g., `,c.jsx(n.code,{children:`onMounted`}),` in Vue or `,c.jsx(n.code,{children:`useEffect`}),` in React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: GeoDate`}),` — type of date format for output (default `,c.jsx(n.code,{children:`'datetime'`}),`). Supports values: `,c.jsx(n.code,{children:`'date'`}),`, `,c.jsx(n.code,{children:`'time'`}),`, `,c.jsx(n.code,{children:`'datetime'`}),`, `,c.jsx(n.code,{children:`'full'`}),`, and others.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeZone?: boolean`}),` — add time zone (default: `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`string`}),` — Current date in the specified format.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getCurrentDate } from '@dxtmisha/functional-basic'

// Standard format (datetime with timezone offset)
const now = getCurrentDate()
// Result: "2024-03-15T14:30:00+03:00"

// Without timezone offset
const local = getCurrentDate('datetime', false)
// Result: "2024-03-15T14:30:00"

// Date only
const date = getCurrentDate('date')
// Result: "2024-03-15"
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};