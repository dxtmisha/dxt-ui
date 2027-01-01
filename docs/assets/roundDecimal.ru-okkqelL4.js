import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/roundDecimal - Округление погрешности IEEE-754 по точности операндов`}),`
`,c.jsx(t.h1,{id:`rounddecimal`,children:c.jsx(t.code,{children:`roundDecimal`})}),`
`,c.jsxs(t.p,{children:[`Округляет число с плавающей запятой по максимальной десятичной точности опорных операндов, устраняя погрешность арифметики IEEE-754 (например, `,c.jsx(t.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Поддерживает научную нотацию, нормализует `,c.jsx(t.code,{children:`-0`}),` в `,c.jsx(t.code,{children:`0`}),`, ограничивает точность 15 знаками и безопасна для SSR.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Числовое значение для округления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Опорные операнды, по которым определяется целевая десятичная точность (`,c.jsx(t.code,{children:`undefined`}),` и не-конечные значения игнорируются).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — Округлённое конечное число (с нормализацией `,c.jsx(t.code,{children:`-0`}),` в `,c.jsx(t.code,{children:`0`}),`) или исходное значение, если оно не является конечным.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};