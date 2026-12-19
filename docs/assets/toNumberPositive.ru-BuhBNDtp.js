import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberPositive - Преобразование в конечное положительное число`}),`
`,c.jsx(n.h1,{id:`tonumberpositive`,children:c.jsx(n.code,{children:`toNumberPositive`})}),`
`,c.jsxs(n.p,{children:[`Преобразует входное значение в конечное положительное число (`,c.jsx(n.code,{children:`> 0`}),`). Если значение не является валидным положительным числом, возвращает значение по умолчанию (по умолчанию `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue: number = 0`}),` — Значение по умолчанию, если преобразование невозможно или число не является положительным.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Положительное число (`,c.jsx(n.code,{children:`> 0`}),`) или значение по умолчанию.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberPositive } from '@dxtmisha/functional-basic'

console.log(toNumberPositive(15)) // 15
console.log(toNumberPositive('10')) // 10
console.log(toNumberPositive(-5)) // 0
console.log(toNumberPositive('invalid', 1)) // 1
console.log(toNumberPositive(undefined, 1)) // 1
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};