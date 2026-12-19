import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isObject - Проверка на объект`}),`
`,c.jsx(n.h1,{id:`isobject`,children:c.jsx(n.code,{children:`isObject`})}),`
`,c.jsx(n.p,{children:`Базовая утилита, предназначенная для быстрой и безопасной проверки того, является ли значение истинно объектом.`}),`
`,c.jsxs(n.p,{children:[`В JavaScript определение типов работает с нюансами: оператор `,c.jsx(n.code,{children:`typeof null`}),` возвращает строку `,c.jsx(n.code,{children:`'object'`}),`, что зачастую ведет к скрытым ошибкам. Эта функция обходит эту проблему, предварительно проверяя значение на truthiness (`,c.jsx(n.code,{children:`Boolean(value)`}),`), чтобы навсегда отсечь `,c.jsx(n.code,{children:`null`}),` и другие ложные идентификаторы, после чего проводит строгую проверку типа. Обратите внимание, что массивы (`,c.jsx(n.code,{children:`[]`}),`) в JavaScript также являются объектами и поэтому дадут результат `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — проверяемое значение любого типа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<T = unknown>`}),` — опциональный дженерик для типизации значений внутри объекта `,c.jsx(n.code,{children:`ObjectItem<T>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`value is ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — вернет `,c.jsx(n.code,{children:`true`}),`, когда значение является объектом (`,c.jsx(n.code,{children:`typeof value === 'object'`}),` и не `,c.jsx(n.code,{children:`null`}),`, включая массивы). Выступает в качестве защитника типа (type guard) TypeScript, сужая тип проверяемого значения до `,c.jsx(n.code,{children:`ObjectItem<T>`}),` (`,c.jsx(n.code,{children:`Record<string, T>`}),`). Вернет `,c.jsx(n.code,{children:`false`}),` для любых примитивов, `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и функций.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isObject } from '@dxtmisha/functional-basic'

console.log(isObject({ id: 1 })) // true
console.log(isObject([1, 2, 3])) // true (Массивы в JS - это технически объекты!)

// Строгая проверка исключает сюрпризы JS
console.log(isObject(null)) // false
console.log(isObject(100)) // false
console.log(isObject('string')) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};