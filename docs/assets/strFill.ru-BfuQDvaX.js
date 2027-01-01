import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/strFill - Создание строки, заполненной значением`}),`
`,c.jsx(t.h1,{id:`strfill`,children:c.jsx(t.code,{children:`strFill`})}),`
`,c.jsxs(t.p,{children:[`Возвращает строковое представление `,c.jsx(t.code,{children:`value`}),`, повторённое `,c.jsx(t.code,{children:`count`}),` раз. `,c.jsx(t.code,{children:`count`}),` задаёт число повторений, поэтому `,c.jsx(t.code,{children:`strFill('ab', 3)`}),` возвращает `,c.jsx(t.code,{children:`'ababab'`}),` длиной 6.`]}),`
`,c.jsxs(t.p,{children:[`Nullish-значения дают пустую строку; остальные преобразуются через `,c.jsx(t.code,{children:`String()`}),`. Число повторений по умолчанию — `,c.jsx(t.code,{children:`0`}),`. Дробные значения count усекаются к нулю, а `,c.jsx(t.code,{children:`NaN`}),` действует как `,c.jsx(t.code,{children:`0`}),`. Как и в нативном `,c.jsx(t.code,{children:`String.prototype.repeat`}),`, отрицательное после усечения или бесконечное число повторений вызывает `,c.jsx(t.code,{children:`RangeError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — значение для преобразования в строку и повторения; nullish-значения дают `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`count?: number`}),` — число повторений; по умолчанию `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — строка, заполненная указанным значением.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { strFill } from '@dxtmisha/functional-basic'

const string = strFill('a', 3)
console.log(string) // 'aaa'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};