import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/random - Генерация случайного числа`}),`
`,c.jsx(r.h1,{id:`random`,children:c.jsx(r.code,{children:`random`})}),`
`,c.jsxs(r.p,{children:[`Генерирует и возвращает случайное целое число в заданном диапазоне от `,c.jsx(r.code,{children:`min`}),` до `,c.jsx(r.code,{children:`max`}),` (включительно).`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`min: number`}),` — Наименьшее возможное значение.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`max: number`}),` — Наибольшее возможное значение.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`number`}),` — Случайное целое число в диапазоне `,c.jsx(r.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Случайное целое число от 1 до 10 (включительно)
console.log(random(1, 10)) // например, 7

// Отрицательный диапазон или диапазон через ноль
console.log(random(-5, 5)) // например, -2

// Диапазон с одинаковыми min и max
console.log(random(42, 42)) // 42
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};