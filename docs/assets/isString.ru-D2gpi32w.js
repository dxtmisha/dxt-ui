import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isString - Проверка на строку`}),`
`,c.jsx(t.h1,{id:`isstring`,children:c.jsx(t.code,{children:`isString`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданное значение строкой (`,c.jsx(t.code,{children:`string`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Опирается на стандартную проверку `,c.jsx(t.code,{children:`typeof value === 'string'`}),`, гарантируя, что значение относится к строковому примитиву, и отфильтровывает числа, булевы значения, объекты, массивы, `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Входное значение для проверки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is string`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`value`}),` является строкой, иначе `,c.jsx(t.code,{children:`false`}),`. Выступает в качестве защитника типа (type guard) в TypeScript, сужая тип `,c.jsx(t.code,{children:`value`}),` до `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isString } from '@dxtmisha/functional-basic'

console.log(isString('Привет, мир!')) // true
console.log(isString('')) // true (пустая строка — это тоже строка)
console.log(isString()) // false

// Отсеивание других типов
console.log(isString(123)) // false
console.log(isString(null)) // false
console.log(isString({})) // false
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};