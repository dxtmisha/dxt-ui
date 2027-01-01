import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/toNumberNonNegative - Преобразование в конечное неотрицательное число`}),`
`,c.jsx(n.h1,{id:`tonumbernonnegative`,children:c.jsx(n.code,{children:`toNumberNonNegative`})}),`
`,c.jsxs(n.p,{children:[`Преобразует входное значение в конечное неотрицательное число (`,c.jsx(n.code,{children:`>= 0`}),`) или возвращает `,c.jsx(n.code,{children:`defaultValue`}),` (по умолчанию `,c.jsx(n.code,{children:`0`}),`), если значение отрицательное, пустое, состоит из пробелов, не является числом, равно `,c.jsx(n.code,{children:`NaN`}),` или бесконечности. Сохраняет `,c.jsx(n.code,{children:`0`}),` и `,c.jsx(n.code,{children:`'0'`}),` как валидные значения, что удобно для таймаутов, задержек, смещений и счётчиков. Безопасна для SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования (число, числовая/форматированная строка или `,c.jsx(n.code,{children:`bigint`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue: number = 0`}),` — Значение по умолчанию, возвращаемое при невалидном или отрицательном значении.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Конечное неотрицательное число (`,c.jsx(n.code,{children:`>= 0`}),`) или `,c.jsx(n.code,{children:`defaultValue`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toNumberNonNegative } from '@dxtmisha/functional-basic'

toNumberNonNegative(15) // 15
toNumberNonNegative(0, 640) // 0
toNumberNonNegative('450', 640) // 450
toNumberNonNegative('0', 640) // 0
toNumberNonNegative(-50, 640) // 640
toNumberNonNegative('', 640) // 640
toNumberNonNegative('invalid', 640) // 640
toNumberNonNegative(undefined, 640) // 640
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};