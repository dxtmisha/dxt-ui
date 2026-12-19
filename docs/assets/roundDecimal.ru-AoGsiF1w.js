import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Числа и вычисления/roundDecimal - Округление погрешности IEEE-754 по точности операндов`}),`
`,c.jsx(n.h1,{id:`rounddecimal`,children:c.jsx(n.code,{children:`roundDecimal`})}),`
`,c.jsxs(n.p,{children:[`Округляет число с плавающей запятой по максимальной десятичной точности опорных операндов, устраняя погрешность арифметики IEEE-754 (например, `,c.jsx(n.code,{children:`0.1 + 0.2 === 0.30000000000000004`}),`). Поддерживает научную нотацию, нормализует `,c.jsx(n.code,{children:`-0`}),` в `,c.jsx(n.code,{children:`0`}),`, ограничивает точность 15 знаками и безопасна для SSR.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Числовое значение для округления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...referenceValues: readonly (number | undefined)[]`}),` — Опорные операнды, по которым определяется целевая десятичная точность (`,c.jsx(n.code,{children:`undefined`}),` и не-конечные значения игнорируются).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Округлённое конечное число (с нормализацией `,c.jsx(n.code,{children:`-0`}),` в `,c.jsx(n.code,{children:`0`}),`) или исходное значение, если оно не является конечным.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { roundDecimal } from '@dxtmisha/functional-basic'

roundDecimal(0.1 + 0.2, 0.1, 0.2) // 0.3
roundDecimal(0.3 - 0.1, 0.3, 0.1) // 0.2
roundDecimal(0.1 - 0.1, 0.1, 0.1) // 0
roundDecimal(1.005 + 0.01, 1.005, 0.01) // 1.015
roundDecimal(1e-7 + 1e-7, 1e-7, 1e-7) // 2e-7
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};