import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toCamelCaseFirst - Преобразование строки в CamelCase с заглавной буквы`}),`
`,c.jsx(t.h1,{id:`tocamelcasefirst`,children:c.jsx(t.code,{children:`toCamelCaseFirst`})}),`
`,c.jsxs(t.p,{children:[`Преобразует текстовую строку в формат `,c.jsx(t.code,{children:`CamelCase`}),` (PascalCase), где первая буква строки всегда является заглавной. Внутри делегирует выполнение функции `,c.jsx(t.code,{children:`toPascalCase`}),` (которая использует `,c.jsx(t.code,{children:`toCamelCase`}),` для обработки разделителей и спецсимволов).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка в формате `,c.jsx(t.code,{children:`CamelCase`}),` с заглавной первой буквой.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCamelCaseFirst } from '@dxtmisha/functional-basic'

console.log(toCamelCaseFirst('hello world')) // 'HelloWorld'
console.log(toCamelCaseFirst('user-name')) // 'UserName'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};