import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/transformation - Преобразование строки в тип данных`}),`
`,c.jsx(n.h1,{id:`transformation`,children:c.jsx(n.code,{children:`transformation`})}),`
`,c.jsxs(n.p,{children:[`Преобразует строковое значение в соответствующий ему тип данных (логический, числовой, JSON-объект/массив или `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`). Числовые строки в пределах безопасного целочисленного или конечного диапазона преобразуются в числа (значения за пределами безопасного диапазона остаются строками для предотвращения потери точности). Ошибки парсинга JSON передаются в `,c.jsx(n.code,{children:`ErrorCenter`}),` (в группу `,c.jsx(n.code,{children:`'transformation'`}),`). Если включен флаг `,c.jsx(n.code,{children:`isFunctionCheck`}),` и код выполняется в DOM-окружении, проверяет наличие функции с таким именем в глобальном объекте `,c.jsx(n.code,{children:`window`}),`. Нестроковые значения или строки, не подходящие под правила преобразования, возвращаются без изменений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Входное значение для преобразования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFunctionCheck: boolean = false`}),` — Флаг проверки функции в глобальном объекте `,c.jsx(n.code,{children:`window`}),` (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T`}),` — Преобразованное значение (`,c.jsx(n.code,{children:`T = unknown`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { transformation } from '@dxtmisha/functional-basic'

console.log(transformation('true')) // true
console.log(transformation('12.5')) // 12.5
console.log(transformation('{"a":1}')) // { a: 1 }
console.log(transformation('null')) // null
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};