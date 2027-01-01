import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isNull - Проверка на null или undefined`}),`
`,c.jsx(t.h1,{id:`isnull`,children:c.jsx(t.code,{children:`isNull`})}),`
`,c.jsxs(t.p,{children:[`Конкретная и строгая проверка значения на соответствие исключительно `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.p,{children:[`В отличие от обычной проверки `,c.jsx(t.code,{children:`!value`}),` (где строка `,c.jsx(t.code,{children:`''`}),`, число `,c.jsx(t.code,{children:`0`}),` и булево `,c.jsx(t.code,{children:`false`}),` также приведут к прохождению условия), эта функция отфильтрует все ложные (falsy) значения и оставит только те, которые фактически не определены.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T`}),` — Любое проверяемое значение (необязательно).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` (`,c.jsx(t.code,{children:`value is T & Undefined`}),`) — Вернет `,c.jsx(t.code,{children:`true`}),`, если переменная равна `,c.jsx(t.code,{children:`null`}),` либо `,c.jsx(t.code,{children:`undefined`}),`. Функция также выступает как type guard TypeScript, сужающий тип переменной до `,c.jsx(t.code,{children:`T & Undefined`}),` (`,c.jsx(t.code,{children:`null | undefined`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isNull } from '@dxtmisha/functional-basic'

console.log(isNull(null)) // true
console.log(isNull(undefined)) // true

// Другие falsy значения возвращают false
console.log(isNull(0)) // false
console.log(isNull('')) // false
console.log(isNull(false)) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};