import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/random - Генерация случайного числа`}),`
`,c.jsx(t.h1,{id:`random`,children:c.jsx(t.code,{children:`random`})}),`
`,c.jsxs(t.p,{children:[`Генерирует и возвращает случайное целое число в заданном диапазоне от `,c.jsx(t.code,{children:`min`}),` до `,c.jsx(t.code,{children:`max`}),` (включительно).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`min: number`}),` — Наименьшее возможное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`max: number`}),` — Наибольшее возможное значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Случайное целое число в диапазоне `,c.jsx(t.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Случайное целое число от 1 до 10 (включительно)
console.log(random(1, 10)) // например, 7

// Отрицательный диапазон или диапазон через ноль
console.log(random(-5, 5)) // например, -2

// Диапазон с одинаковыми min и max
console.log(random(42, 42)) // 42
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};