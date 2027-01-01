import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Numbers & Math/getStepValue - Calculate absolute step value`}),`
`,c.jsx(n.h1,{id:`getstepvalue`,children:c.jsx(n.code,{children:`getStepValue`})}),`
`,c.jsxs(n.p,{children:[`Calculates the absolute value of one percent (`,c.jsx(n.code,{children:`1%`}),`) of the total range (the difference between the minimum and maximum values). This function is useful for determining by how much a slider's or a progress bar's coordinate should be updated when shifted by 1%.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number | null`}),` — The minimum value of the range. If `,c.jsx(n.code,{children:`undefined`}),` or `,c.jsx(n.code,{children:`null`}),` is passed, `,c.jsx(n.code,{children:`0`}),` is used.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max?: number | null`}),` — The maximum value of the range.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`number`}),` — One percent of an increasing range: `,c.jsx(n.code,{children:`(max - min) / 100`}),`. A missing or null maximum, NaN, or a non-increasing range returns `,c.jsx(n.code,{children:`0`}),`. Arithmetic follows JavaScript number semantics; an increasing range with an infinite difference returns `,c.jsx(n.code,{children:`Infinity`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getStepValue } from '@dxtmisha/functional-basic'

// Range from 0 to 500, so 1% corresponds to 5 units
console.log(getStepValue(0, 500)) // 5

// Range from 50 to 150 (difference 100), 1% is 1 unit
console.log(getStepValue(50, 150)) // 1
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};