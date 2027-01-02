import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/toNumber - Converting a value to a number`}),`
`,l.jsx(t.h1,{id:`tonumber`,children:l.jsx(t.code,{children:`toNumber`})}),`
`,l.jsx(t.p,{children:`Converts a value into a finite floating-point number. The function is designed to handle various formatting styles, including thousands separators and different decimal markers.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — The input value for conversion.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`number`}),` — The parsed float number or `,l.jsx(t.code,{children:`0`}),` if conversion fails or the value is non-finite.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toNumber } from '@dxtmisha/functional-basic'

// 1. Handling various separators
toNumber('1 250,50')       // 1250.5
toNumber('1,000,000.99')   // 1000000.99
toNumber('1.250,50')       // 1250.5

// 2. Stripping non-numeric characters
toNumber('abc-12.5')       // -12.5
toNumber('$1,234.56')      // 1234.56

// 3. Numbers and special values
toNumber(123.45)           // 123.45
toNumber(-0)               // 0 (normalized)
toNumber(Infinity)         // 0
toNumber(undefined)        // 0
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};