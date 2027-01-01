import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toCamelCase - Преобразование строки в camelCase`}),`
`,c.jsx(r.h1,{id:`tocamelcase`,children:c.jsx(r.code,{children:`toCamelCase`})}),`
`,c.jsxs(r.p,{children:[`Преобразует текстовую строку в формат `,c.jsx(r.code,{children:`camelCase`}),`. Функция удаляет спецсимволы, заменяет пробелы, точки и подчёркивания на дефисы, приводит буквы после дефисов к верхнему регистру и гарантирует, что первая буква всей строки будет строчной.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string`}),` — Строка в формате `,c.jsx(r.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toCamelCase } from '@dxtmisha/functional-basic'

console.log(toCamelCase('Hello World')) // 'helloWorld'
console.log(toCamelCase('user-profile-data')) // 'userProfileData'
console.log(toCamelCase('user_profile_data')) // 'userProfileData'
console.log(toCamelCase('Some_Special@String')) // 'someSpecialString'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};