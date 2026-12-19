import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/removeCommonPrefix - Удаление общего префикса`}),`
`,c.jsx(n.h1,{id:`removecommonprefix`,children:c.jsx(n.code,{children:`removeCommonPrefix`})}),`
`,c.jsxs(n.p,{children:[`Удаляет общий префикс из начала основной строки. Если `,c.jsx(n.code,{children:`mainString`}),` начинается с полного `,c.jsx(n.code,{children:`prefix`}),` или имеет общую начальную последовательность символов с `,c.jsx(n.code,{children:`prefix`}),`, совпадающие начальные символы удаляются, а результат опционально обрезается от пробелов по краям.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mainString?: string | null`}),` — Основная строка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string | null`}),` — Строка префикса для удаления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`trim?: boolean = true`}),` — Если `,c.jsx(n.code,{children:`true`}),`, обрезает пробельные символы в начале и в конце результирующей строки (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Новая строка без общего префикса.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { removeCommonPrefix } from '@dxtmisha/functional-basic'

console.log(removeCommonPrefix('Привет, мир!', 'Привет, ')) // 'мир!'
console.log(removeCommonPrefix('user_name', 'user_')) // 'name'
console.log(removeCommonPrefix('prefix   suffix   ', 'prefix', false)) // '   suffix   '
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};