import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Объекты/copyObjectLite - Поверхностное копирование объекта`}),`
`,c.jsx(n.h1,{id:`copyobjectlite`,children:c.jsx(n.code,{children:`copyObjectLite`})}),`
`,c.jsxs(n.p,{children:[`Создает новую поверхностную (shallow) копию простого объекта с помощью object spread. Опционально может применять к результату дополнительные свойства из второго аргумента `,c.jsx(n.code,{children:`source`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Собственные перечисляемые свойства, включая символы и `,c.jsx(n.code,{children:`__proto__`}),`, копируются как данные без изменения стандартного прототипа результата `,c.jsx(n.code,{children:`Object.prototype`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsx(n.p,{children:`Поскольку это поверхностное копирование, вложенные объекты и массивы будут скопированы по ссылке, а не по значению.`}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | null`}),` — Объект, который необходимо скопировать.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`source?: Record<PropertyKey, unknown> | null`}),` — Дополнительные свойства для слияния с основным объектом `,c.jsx(n.code,{children:`value`}),`. Значения из `,c.jsx(n.code,{children:`source`}),` перезапишут значения из `,c.jsx(n.code,{children:`value`}),`, если ключи совпадают.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`R`}),` (по умолчанию `,c.jsx(n.code,{children:`T`}),`) — Новая поверхностная копия объекта.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { copyObjectLite } from '@dxtmisha/functional-basic'

const original = { a: 1, b: { c: 2 } }

// Простое копирование
const copy = copyObjectLite(original)
console.log(copy.b === original.b) // true (ссылка на один и тот же вложенный объект)

// Копирование с дополнительными свойствами
const merged = copyObjectLite(original, { a: 10, d: 4 })
console.log(merged) // { a: 10, b: { c: 2 }, d: 4 }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};