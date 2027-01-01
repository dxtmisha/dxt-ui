import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFile - Проверка на объект File`}),`
`,c.jsx(t.h1,{id:`isfile`,children:c.jsx(t.code,{children:`isFile`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданное значение экземпляром `,c.jsx(t.code,{children:`File`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Перед выполнением `,c.jsx(t.code,{children:`value instanceof File`}),` безопасно проверяет `,c.jsx(t.code,{children:`typeof File === 'function'`}),`, поэтому возвращает `,c.jsx(t.code,{children:`false`}),` без исключений в SSR и окружениях без глобального конструктора `,c.jsx(t.code,{children:`File`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is File`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`value`}),` является экземпляром `,c.jsx(t.code,{children:`File`}),`, иначе `,c.jsx(t.code,{children:`false`}),`. Работает как TypeScript type guard, сужающий тип `,c.jsx(t.code,{children:`value`}),` до `,c.jsx(t.code,{children:`File`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFile } from '@dxtmisha/functional-basic'

const file = new File(['hello'], 'doc.txt', { type: 'text/plain' })

console.log(isFile(file)) // true
console.log(isFile(new Blob(['hello']))) // false
console.log(isFile('doc.txt')) // false
console.log(isFile(null)) // false

// Использование напрямую как типизированного предиката в Array.prototype.filter
const files: File[] = ['ignored', file, null].filter(isFile)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};