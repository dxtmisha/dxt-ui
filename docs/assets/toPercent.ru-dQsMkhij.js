import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toPercent - Вычисление процента от значения`}),`
`,c.jsx(r.h1,{id:`topercent`,children:c.jsx(r.code,{children:`toPercent`})}),`
`,c.jsx(r.p,{children:`Вычисляет долю текущего значения относительно максимального. Возвращает число в диапазоне от 0 до 1.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`maxValue: number`}),` — Максимально возможное значение (100%).`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: number`}),` — Текущее значение.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`number`}),` — Результат в виде десятичной дроби (например, `,c.jsx(r.code,{children:`0.5`}),` для 50%).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toPercent } from '@dxtmisha/functional-basic'

console.log(toPercent(200, 100)) // 0.5
console.log(toPercent(100, 25)) // 0.25
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};