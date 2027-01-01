import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isObject - Проверка на объект`}),`
`,c.jsx(t.h1,{id:`isobject`,children:c.jsx(t.code,{children:`isObject`})}),`
`,c.jsx(t.p,{children:`Базовая утилита, предназначенная для быстрой и безопасной проверки того, является ли значение истинно объектом.`}),`
`,c.jsxs(t.p,{children:[`В JavaScript определение типов работает с нюансами: оператор `,c.jsx(t.code,{children:`typeof null`}),` возвращает строку `,c.jsx(t.code,{children:`'object'`}),`, что зачастую ведет к скрытым ошибкам. Эта функция обходит эту проблему, предварительно проверяя значение на truthiness (`,c.jsx(t.code,{children:`Boolean(value)`}),`), чтобы навсегда отсечь `,c.jsx(t.code,{children:`null`}),` и другие ложные идентификаторы, после чего проводит строгую проверку типа. Обратите внимание, что массивы (`,c.jsx(t.code,{children:`[]`}),`) в JavaScript также являются объектами и поэтому дадут результат `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — проверяемое значение любого типа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<T = unknown>`}),` — опциональный дженерик для типизации значений внутри объекта `,c.jsx(t.code,{children:`ObjectItem<T>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is ObjectItem<T>`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — вернет `,c.jsx(t.code,{children:`true`}),`, когда значение является объектом (`,c.jsx(t.code,{children:`typeof value === 'object'`}),` и не `,c.jsx(t.code,{children:`null`}),`, включая массивы). Выступает в качестве защитника типа (type guard) TypeScript, сужая тип проверяемого значения до `,c.jsx(t.code,{children:`ObjectItem<T>`}),` (`,c.jsx(t.code,{children:`Record<string, T>`}),`). Вернет `,c.jsx(t.code,{children:`false`}),` для любых примитивов, `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и функций.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isObject } from '@dxtmisha/functional-basic'

console.log(isObject({ id: 1 })) // true
console.log(isObject([1, 2, 3])) // true (Массивы в JS - это технически объекты!)

// Строгая проверка исключает сюрпризы JS
console.log(isObject(null)) // false
console.log(isObject(100)) // false
console.log(isObject('string')) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};