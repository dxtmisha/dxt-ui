import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/roundDecimal - Rounding floating-point drift by reference precision`}),`
`,c.jsx(t.h1,{id:`rounddecimal`,children:c.jsx(t.code,{children:`roundDecimal`})}),`
`,c.jsxs(t.p,{children:[`Rounds a floating-point number according to the maximum decimal precision of reference operands to eliminate IEEE-754 arithmetic drift (such as `,c.jsx(t.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Supports scientific notation, normalizes `,c.jsx(t.code,{children:`-0`}),` to `,c.jsx(t.code,{children:`0`}),`, clamps decimal precision to 15 digits, and is safe for SSR environments.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — The numeric value to round.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Reference operands used to determine the target decimal precision (`,c.jsx(t.code,{children:`undefined`}),` and non-finite entries are ignored).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — The rounded finite number (with `,c.jsx(t.code,{children:`-0`}),` normalized to `,c.jsx(t.code,{children:`0`}),`), or the original value if non-finite.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};