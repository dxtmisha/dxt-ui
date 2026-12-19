import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toLimit - Ограничение лимита списка`}),`
`,c.jsx(n.h1,{id:`tolimit`,children:c.jsx(n.code,{children:`toLimit`})}),`
`,c.jsxs(n.p,{children:[`Ограничивает и преобразует параметр количества записей на странице к целому положительному числу в диапазоне `,c.jsx(n.code,{children:`[1, maxLimit]`}),`. Если `,c.jsx(n.code,{children:`limit`}),` не задан или не является конечным числом (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`, `,c.jsx(n.code,{children:`-Infinity`}),`), возвращает `,c.jsx(n.code,{children:`defaultLimit`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — Запрошенное количество записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultLimit: number = 20`}),` — Лимит по умолчанию, если не задан или не является конечным числом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxLimit: number = 200`}),` — Максимально допустимый лимит.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Ограниченный целочисленный лимит.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toLimit } from '@dxtmisha/functional-basic'

console.log(toLimit()) // 20
console.log(toLimit(0)) // 1
console.log(toLimit(15.9)) // 15
console.log(toLimit(500)) // 200
console.log(toLimit(500, 10, 50)) // 50
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};