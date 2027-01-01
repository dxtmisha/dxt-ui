import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/toDate - Converting a value to a Date object`}),`
`,c.jsx(t.h1,{id:`todate`,children:c.jsx(t.code,{children:`toDate`})}),`
`,c.jsxs(t.p,{children:[`Converts the input value (date, number, or string) into a `,c.jsx(t.code,{children:`Date`}),` object. Supports various string formats, including ISO-like strings without delimiters.`]}),`
`,c.jsxs(t.p,{children:[`For strings, an offset in the input takes precedence over `,c.jsx(t.code,{children:`Geo.setTimezone()`}),`. With neither specified, the runtime uses the local time zone for the input date, including its daylight saving offset.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — The input value (`,c.jsx(t.code,{children:`T extends Date | number | string`}),`: a `,c.jsx(t.code,{children:`Date`}),` object, timestamp in milliseconds, or a date string).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`(T & Date) | Date`}),` — The resulting date object. If the value is not provided or is `,c.jsx(t.code,{children:`null`}),`, the current date is returned.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};