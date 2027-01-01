import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/getStepValue - Calculate absolute step value`}),`
`,c.jsx(t.h1,{id:`getstepvalue`,children:c.jsx(t.code,{children:`getStepValue`})}),`
`,c.jsxs(t.p,{children:[`Calculates the absolute value of one percent (`,c.jsx(t.code,{children:`1%`}),`) of the total range (the difference between the minimum and maximum values). This function is useful for determining by how much a slider's or a progress bar's coordinate should be updated when shifted by 1%.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min?: number | null`}),` — The minimum value of the range. If `,c.jsx(t.code,{children:`undefined`}),` or `,c.jsx(t.code,{children:`null`}),` is passed, `,c.jsx(t.code,{children:`0`}),` is used.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max?: number | null`}),` — The maximum value of the range.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`number`}),` — One percent of an increasing range: `,c.jsx(t.code,{children:`(max - min) / 100`}),`. A missing or null maximum, NaN, or a non-increasing range returns `,c.jsx(t.code,{children:`0`}),`. Arithmetic follows JavaScript number semantics; an increasing range with an infinite difference returns `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Range from 0 to 500, so 1% corresponds to 5 units
console.log(getStepValue(0, 500)) // 5

// Range from 50 to 150 (difference 100), 1% is 1 unit
console.log(getStepValue(50, 150)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};