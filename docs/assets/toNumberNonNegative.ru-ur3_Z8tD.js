import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberNonNegative - Преобразование в конечное неотрицательное число`}),`
`,c.jsx(t.h1,{id:`tonumbernonnegative`,children:c.jsx(t.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(t.p,{children:[`Преобразует входное значение в конечное неотрицательное число (`,c.jsx(t.code,{children:`>= 0`}),`) или возвращает `,c.jsx(t.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(t.code,{children:`0`}),`), если значение отрицательное, пустое, состоит из пробелов, не является числом, равно `,c.jsx(t.code,{children:`NaN`}),` или бесконечности. Сохраняет `,c.jsx(t.code,{children:`0`}),` и `,c.jsx(t.code,{children:`'0'`}),` как валидные значения, что удобно для таймаутов, задержек, смещений и счётчиков. Безопасна для SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для преобразования (число, числовая/форматированная строка или `,c.jsx(t.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue: number = 0`}),` — Значение по умолчанию, возвращаемое при невалидном или отрицательном значении.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Конечное неотрицательное число (`,c.jsx(t.code,{children:`>= 0`}),`) или `,c.jsx(t.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};