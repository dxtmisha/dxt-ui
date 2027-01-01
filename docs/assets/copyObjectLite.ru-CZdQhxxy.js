import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/copyObjectLite - Поверхностное копирование объекта`}),`
`,c.jsx(t.h1,{id:`copyobjectlite`,children:c.jsx(t.code,{children:`copyObjectLite`})}),`
`,c.jsxs(t.p,{children:[`Создает новую поверхностную (shallow) копию простого объекта с помощью object spread. Опционально может применять к результату дополнительные свойства из второго аргумента `,c.jsx(t.code,{children:`source`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Собственные перечисляемые свойства, включая символы и `,c.jsx(t.code,{children:`__proto__`}),`, копируются как данные без изменения стандартного прототипа результата `,c.jsx(t.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Поскольку это поверхностное копирование, вложенные объекты и массивы будут скопированы по ссылке, а не по значению.`}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | null`}),` — Объект, который необходимо скопировать.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Дополнительные свойства для слияния с основным объектом `,c.jsx(t.code,{children:`value`}),`. Значения из `,c.jsx(t.code,{children:`source`}),` перезапишут значения из `,c.jsx(t.code,{children:`value`}),`, если ключи совпадают.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`R`}),` (по умолчанию `,c.jsx(t.code,{children:`T`}),`) — Новая поверхностная копия объекта.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Простое копирование
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (ссылка на один и тот же вложенный объект)

// Копирование с дополнительными свойствами
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};