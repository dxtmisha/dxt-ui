import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isNull - Проверка на null или undefined`}),`
`,c.jsx(n.h1,{id:`isnull`,children:c.jsx(n.code,{children:`isNull`})}),`
`,c.jsxs(n.p,{children:[`Конкретная и строгая проверка значения на соответствие исключительно `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.p,{children:[`В отличие от обычной проверки `,c.jsx(n.code,{children:`!value`}),` (где строка `,c.jsx(n.code,{children:`''`}),`, число `,c.jsx(n.code,{children:`0`}),` и булево `,c.jsx(n.code,{children:`false`}),` также приведут к прохождению условия), эта функция отфильтрует все ложные (falsy) значения и оставит только те, которые фактически не определены.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T`}),` — Любое проверяемое значение (необязательно).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` (`,c.jsx(n.code,{children:`value is T & Undefined`}),`) — Вернет `,c.jsx(n.code,{children:`true`}),`, если переменная равна `,c.jsx(n.code,{children:`null`}),` либо `,c.jsx(n.code,{children:`undefined`}),`. Функция также выступает как type guard TypeScript, сужающий тип переменной до `,c.jsx(n.code,{children:`T & Undefined`}),` (`,c.jsx(n.code,{children:`null | undefined`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isNull } from '@dxtmisha/functional-basic'

console.log(isNull(null)) // true
console.log(isNull(undefined)) // true

// Другие falsy значения возвращают false
console.log(isNull(0)) // false
console.log(isNull('')) // false
console.log(isNull(false)) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};