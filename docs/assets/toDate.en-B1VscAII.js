import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Datetime/toDate - Converting a value to a Date object`}),`
`,c.jsx(n.h1,{id:`todate`,children:c.jsx(n.code,{children:`toDate`})}),`
`,c.jsxs(n.p,{children:[`Converts the input value (date, number, or string) into a `,c.jsx(n.code,{children:`Date`}),` object. Supports various string formats, including ISO-like strings without delimiters.`]}),`
`,c.jsxs(n.p,{children:[`For strings, an offset in the input takes precedence over `,c.jsx(n.code,{children:`Geo.setTimezone()`}),`. With neither specified, the runtime uses the local time zone for the input date, including its daylight saving offset.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — The input value (`,c.jsx(n.code,{children:`T extends Date | number | string`}),`: a `,c.jsx(n.code,{children:`Date`}),` object, timestamp in milliseconds, or a date string).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`(T & Date) | Date`}),` — The resulting date object. If the value is not provided or is `,c.jsx(n.code,{children:`null`}),`, the current date is returned.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toDate } from '@dxtmisha/functional-basic'

console.log(toDate('20231027Z').toISOString()) // '2023-10-27T00:00:00.000Z'
console.log(toDate(1672531200000).toISOString()) // '2023-01-01T00:00:00.000Z'
console.log(toDate('12:00Z').toISOString()) // '2000-01-01T12:00:00.000Z'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};