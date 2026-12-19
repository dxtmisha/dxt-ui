import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/roundDecimal - Rounding floating-point drift by reference precision`}),`
`,c.jsx(n.h1,{id:`rounddecimal`,children:c.jsx(n.code,{children:`roundDecimal`})}),`
`,c.jsxs(n.p,{children:[`Rounds a floating-point number according to the maximum decimal precision of reference operands to eliminate IEEE-754 arithmetic drift (such as `,c.jsx(n.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Supports scientific notation, normalizes `,c.jsx(n.code,{children:`-0`}),` to `,c.jsx(n.code,{children:`0`}),`, clamps decimal precision to 15 digits, and is safe for SSR environments.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — The numeric value to round.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Reference operands used to determine the target decimal precision (`,c.jsx(n.code,{children:`undefined`}),` and non-finite entries are ignored).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — The rounded finite number (with `,c.jsx(n.code,{children:`-0`}),` normalized to `,c.jsx(n.code,{children:`0`}),`), or the original value if non-finite.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};