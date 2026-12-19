import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toCamelCaseFirst - Преобразование строки в CamelCase с заглавной буквы`}),`
`,c.jsx(n.h1,{id:`tocamelcasefirst`,children:c.jsx(n.code,{children:`toCamelCaseFirst`})}),`
`,c.jsxs(n.p,{children:[`Преобразует текстовую строку в формат `,c.jsx(n.code,{children:`CamelCase`}),` (PascalCase), где первая буква строки всегда является заглавной. Внутри делегирует выполнение функции `,c.jsx(n.code,{children:`toPascalCase`}),` (которая использует `,c.jsx(n.code,{children:`toCamelCase`}),` для обработки разделителей и спецсимволов).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка в формате `,c.jsx(n.code,{children:`CamelCase`}),` с заглавной первой буквой.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCamelCaseFirst } from '@dxtmisha/functional-basic'

console.log(toCamelCaseFirst('hello world')) // 'HelloWorld'
console.log(toCamelCaseFirst('user-name')) // 'UserName'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};