import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/removeCommonPrefix - Удаление общего префикса`}),`
`,c.jsx(t.h1,{id:`removecommonprefix`,children:c.jsx(t.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(t.p,{children:[`Удаляет общий префикс из начала основной строки. Если `,c.jsx(t.code,{children:`mainString`}),` начинается с полного `,c.jsx(t.code,{children:`prefix`}),` или имеет общую начальную последовательность символов с `,c.jsx(t.code,{children:`prefix`}),`, совпадающие начальные символы удаляются, а результат опционально обрезается от пробелов по краям.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mainString?: string | null`}),` — Основная строка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string | null`}),` — Строка префикса для удаления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`trim?: boolean = true`}),` — Если `,c.jsx(t.code,{children:`true`}),`, обрезает пробельные символы в начале и в конце результирующей строки (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Новая строка без общего префикса.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Привет, мир!', 'Привет, ')) // 'мир!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};