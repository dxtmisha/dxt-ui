import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberOrUndefined - Преобразование в конечное число или undefined`}),`
`,c.jsx(t.h1,{id:`tonumberorundefined`,children:c.jsx(t.code,{children:`toNumberOrUndefined`})}),`
`,c.jsxs(t.p,{children:[`Преобразует входное значение в конечное число (`,c.jsx(t.code,{children:`number`}),`) или возвращает `,c.jsx(t.code,{children:`undefined`}),`, если значение пустое, состоит из пробелов, имеет некорректный формат, не является числом, равно `,c.jsx(t.code,{children:`NaN`}),` или бесконечности (включая переполняющие строки и `,c.jsx(t.code,{children:`bigint`}),`). В отличие от `,c.jsx(t.code,{children:`toNumber()`}),`, сохраняет различие между числом `,c.jsx(t.code,{children:`0`}),` и отсутствующим/некорректным значением (`,c.jsx(t.code,{children:`undefined`}),`), что удобно для опциональных числовых границ (`,c.jsx(t.code,{children:`min`}),`, `,c.jsx(t.code,{children:`max`}),`). Безопасна для SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для преобразования (число, числовая/форматированная строка или `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number | undefined`}),` — Конечное число (с нормализацией `,c.jsx(t.code,{children:`-0`}),` в `,c.jsx(t.code,{children:`0`}),`) или `,c.jsx(t.code,{children:`undefined`}),`, если преобразование невозможно.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberOrUndefined } from '@dxtmisha/functional-basic'

toNumberOrUndefined(0) // 0
toNumberOrUndefined('0') // 0
toNumberOrUndefined('-5.5') // -5.5
toNumberOrUndefined('1 234,56') // 1234.56
toNumberOrUndefined('') // undefined
toNumberOrUndefined('   ') // undefined
toNumberOrUndefined('abc') // undefined
toNumberOrUndefined(NaN) // undefined
toNumberOrUndefined(undefined) // undefined
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};