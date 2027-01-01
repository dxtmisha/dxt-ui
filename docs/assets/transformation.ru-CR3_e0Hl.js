import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/transformation - Преобразование строки в тип данных`}),`
`,c.jsx(t.h1,{id:`transformation`,children:c.jsx(t.code,{children:`transformation`})}),`
`,c.jsxs(t.p,{children:[`Преобразует строковое значение в соответствующий ему тип данных (логический, числовой, JSON-объект/массив или `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`). Числовые строки в пределах безопасного целочисленного или конечного диапазона преобразуются в числа (значения за пределами безопасного диапазона остаются строками для предотвращения потери точности). Ошибки парсинга JSON передаются в `,c.jsx(t.code,{children:`ErrorCenter`}),` (в группу `,c.jsx(t.code,{children:`'transformation'`}),`). Если включен флаг `,c.jsx(t.code,{children:`isFunctionCheck`}),` и код выполняется в DOM-окружении, проверяет наличие функции с таким именем в глобальном объекте `,c.jsx(t.code,{children:`window`}),`. Нестроковые значения или строки, не подходящие под правила преобразования, возвращаются без изменений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для преобразования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFunctionCheck: boolean = false`}),` — Флаг проверки функции в глобальном объекте `,c.jsx(t.code,{children:`window`}),` (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`T`}),` — Преобразованное значение (`,c.jsx(t.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};