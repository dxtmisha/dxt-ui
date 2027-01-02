import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/getStepPercent - Calculate percentage step`}),`
`,c.jsx(t.h1,{id:`getsteppercent`,children:c.jsx(t.code,{children:`getStepPercent`})}),`
`,c.jsx(t.p,{children:`Calculates what percentage of the total range (between the minimum and maximum values) corresponds to a single unit (or one step = 1). This function is helpful when positioning segments of sliders or progress bars using percentages.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — The minimum value of the range. If `,c.jsx(t.code,{children:`undefined`}),` or `,c.jsx(t.code,{children:`null`}),` is passed, `,c.jsx(t.code,{children:`0`}),` is used.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — The maximum value of the range.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — The percentage that one unit occupies: `,c.jsx(t.code,{children:`100 / (max - min)`}),`. It can exceed `,c.jsx(t.code,{children:`100`}),` when the range is shorter than one unit. A missing or null maximum, an invalid range, or a non-finite difference returns `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepPercent } from '@dxtmisha/functional-basic'

// Range from 0 to 200, so a step of 1 corresponds to 0.5%
console.log(getStepPercent(0, 200)) // 0.5

// Range from 50 to 150 (difference 100), a step is 1%
console.log(getStepPercent(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};