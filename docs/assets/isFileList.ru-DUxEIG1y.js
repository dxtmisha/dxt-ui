import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFileList - Проверка на объект FileList`}),`
`,c.jsx(t.h1,{id:`isfilelist`,children:c.jsx(t.code,{children:`isFileList`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданное значение экземпляром `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Перед выполнением `,c.jsx(t.code,{children:`value instanceof FileList`}),` безопасно проверяет `,c.jsx(t.code,{children:`typeof FileList === 'function'`}),`, поэтому возвращает `,c.jsx(t.code,{children:`false`}),` без исключений в SSR и окружениях без глобального конструктора `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Проверяемое значение любого типа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`value is FileList`}),` (`,c.jsx(t.code,{children:`boolean`}),`) — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`value`}),` является экземпляром `,c.jsx(t.code,{children:`FileList`}),`, иначе `,c.jsx(t.code,{children:`false`}),`. Работает как TypeScript type guard, сужающий тип `,c.jsx(t.code,{children:`value`}),` до `,c.jsx(t.code,{children:`FileList`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isFileList } from '@dxtmisha/functional-basic'

const input = document.createElement('input')
input.type = 'file'

console.log(isFileList(input.files)) // true
console.log(isFileList([])) // false
console.log(isFileList(null)) // false

if (isFileList(input.files)) {
  console.log(input.files.length)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};