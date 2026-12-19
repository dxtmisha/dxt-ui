import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFile - Проверка на объект File`}),`
`,c.jsx(n.h1,{id:`isfile`,children:c.jsx(n.code,{children:`isFile`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли переданное значение экземпляром `,c.jsx(n.code,{children:`File`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Перед выполнением `,c.jsx(n.code,{children:`value instanceof File`}),` безопасно проверяет `,c.jsx(n.code,{children:`typeof File === 'function'`}),`, поэтому возвращает `,c.jsx(n.code,{children:`false`}),` без исключений в SSR и окружениях без глобального конструктора `,c.jsx(n.code,{children:`File`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`value is File`}),` (`,c.jsx(n.code,{children:`boolean`}),`) — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`value`}),` является экземпляром `,c.jsx(n.code,{children:`File`}),`, иначе `,c.jsx(n.code,{children:`false`}),`. Работает как TypeScript type guard, сужающий тип `,c.jsx(n.code,{children:`value`}),` до `,c.jsx(n.code,{children:`File`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isFile } from '@dxtmisha/functional-basic'

const file = new File(['hello'], 'doc.txt', { type: 'text/plain' })

console.log(isFile(file)) // true
console.log(isFile(new Blob(['hello']))) // false
console.log(isFile('doc.txt')) // false
console.log(isFile(null)) // false

// Использование напрямую как типизированного предиката в Array.prototype.filter
const files: File[] = ['ignored', file, null].filter(isFile)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};