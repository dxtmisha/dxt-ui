import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/getStepPercent - Calculate percentage step`}),`
`,c.jsx(n.h1,{id:`getsteppercent`,children:c.jsx(n.code,{children:`getStepPercent`})}),`
`,c.jsx(n.p,{children:`Calculates what percentage of the total range (between the minimum and maximum values) corresponds to a single unit (or one step = 1). This function is helpful when positioning segments of sliders or progress bars using percentages.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number | null`}),` — The minimum value of the range. If `,c.jsx(n.code,{children:`undefined`}),` or `,c.jsx(n.code,{children:`null`}),` is passed, `,c.jsx(n.code,{children:`0`}),` is used.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number | null`}),` — The maximum value of the range.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — The percentage that one unit occupies: `,c.jsx(n.code,{children:`100 / (max - min)`}),`. It can exceed `,c.jsx(n.code,{children:`100`}),` when the range is shorter than one unit. A missing or null maximum, an invalid range, or a non-finite difference returns `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getStepPercent } from '@dxtmisha/functional-basic'

// Range from 0 to 200, so a step of 1 corresponds to 0.5%
console.log(getStepPercent(0, 200)) // 0.5

// Range from 50 to 150 (difference 100), a step is 1%
console.log(getStepPercent(50, 150)) // 1
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};