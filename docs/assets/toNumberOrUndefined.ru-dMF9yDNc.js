import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberOrUndefined - Преобразование в конечное число или undefined`}),`
`,c.jsx(n.h1,{id:`tonumberorundefined`,children:c.jsx(n.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(n.p,{children:[`Преобразует входное значение в конечное число (`,c.jsx(n.code,{children:`number`}),`) или возвращает `,c.jsx(n.code,{children:`undefined`}),`, если значение пустое, состоит из пробелов, имеет некорректный формат, не является числом, равно `,c.jsx(n.code,{children:`NaN`}),` или бесконечности (включая переполняющие строки и `,c.jsx(n.code,{children:`bigint`}),`). В отличие от `,c.jsx(n.code,{children:`toNumber()`}),`, сохраняет различие между числом `,c.jsx(n.code,{children:`0`}),` и отсутствующим/некорректным значением (`,c.jsx(n.code,{children:`undefined`}),`), что удобно для опциональных числовых границ (`,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`max`}),`). Безопасна для SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования (число, числовая/форматированная строка или `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number | undefined`}),` — Конечное число (с нормализацией `,c.jsx(n.code,{children:`-0`}),` в `,c.jsx(n.code,{children:`0`}),`) или `,c.jsx(n.code,{children:`undefined`}),`, если преобразование невозможно.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};