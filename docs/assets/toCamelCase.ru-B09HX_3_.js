import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toCamelCase - Преобразование строки в camelCase`}),`
`,c.jsx(n.h1,{id:`tocamelcase`,children:c.jsx(n.code,{children:`toCamelCase`})}),`
`,c.jsxs(n.p,{children:[`Преобразует текстовую строку в формат `,c.jsx(n.code,{children:`camelCase`}),`. Функция удаляет спецсимволы, заменяет пробелы, точки и подчёркивания на дефисы, приводит буквы после дефисов к верхнему регистру и гарантирует, что первая буква всей строки будет строчной.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка в формате `,c.jsx(n.code,{children:`camelCase`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCamelCase } from '@dxtmisha/functional-basic'

console.log(toCamelCase('Hello World')) // 'helloWorld'
console.log(toCamelCase('user-profile-data')) // 'userProfileData'
console.log(toCamelCase('user_profile_data')) // 'userProfileData'
console.log(toCamelCase('Some_Special@String')) // 'someSpecialString'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};