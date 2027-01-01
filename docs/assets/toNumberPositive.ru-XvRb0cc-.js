import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberPositive - Преобразование в конечное положительное число`}),`
`,c.jsx(t.h1,{id:`tonumberpositive`,children:c.jsx(t.code,{children:`toNumberPositive`})}),`
`,c.jsxs(t.p,{children:[`Преобразует входное значение в конечное положительное число (`,c.jsx(t.code,{children:`> 0`}),`). Если значение не является валидным положительным числом, возвращает значение по умолчанию (по умолчанию `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для преобразования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue: number = 0`}),` — Значение по умолчанию, если преобразование невозможно или число не является положительным.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Положительное число (`,c.jsx(t.code,{children:`> 0`}),`) или значение по умолчанию.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberPositive } from '@dxtmisha/functional-basic'

console.log(toNumberPositive(15)) // 15
console.log(toNumberPositive('10')) // 10
console.log(toNumberPositive(-5)) // 0
console.log(toNumberPositive('invalid', 1)) // 1
console.log(toNumberPositive(undefined, 1)) // 1
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};