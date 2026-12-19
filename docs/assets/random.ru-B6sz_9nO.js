import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/random - Генерация случайного числа`}),`
`,c.jsx(n.h1,{id:`random`,children:c.jsx(n.code,{children:`random`})}),`
`,c.jsxs(n.p,{children:[`Генерирует и возвращает случайное целое число в заданном диапазоне от `,c.jsx(n.code,{children:`min`}),` до `,c.jsx(n.code,{children:`max`}),` (включительно).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: number`}),` — Наименьшее возможное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: number`}),` — Наибольшее возможное значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Случайное целое число в диапазоне `,c.jsx(n.code,{children:`[min, max]`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { random } from '@dxtmisha/functional-basic'

// Случайное целое число от 1 до 10 (включительно)
console.log(random(1, 10)) // например, 7

// Отрицательный диапазон или диапазон через ноль
console.log(random(-5, 5)) // например, -2

// Диапазон с одинаковыми min и max
console.log(random(42, 42)) // 42
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};