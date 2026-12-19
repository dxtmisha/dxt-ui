import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toKebabCase - Преобразование строки в kebab-case`}),`
`,c.jsx(n.h1,{id:`tokebabcase`,children:c.jsx(n.code,{children:`toKebabCase`})}),`
`,c.jsxs(n.p,{children:[`Преобразует ASCII-идентификатор в `,c.jsx(n.code,{children:`kebab-case`}),`: удаляет символы вне букв A–Z/a–z, цифр, дефиса, точки, подчёркивания и пробела; заменяет группы пробелов, точек и подчёркиваний дефисом и приводит регистр. Имеющиеся дефисы сохраняются. Для `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` и пустой строки возвращает `,c.jsx(n.code,{children:`''`}),`. Соседние заглавные буквы объединяются: `,c.jsx(n.code,{children:`XMLHttpRequest`}),` → `,c.jsx(n.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string`}),` — Строка в формате `,c.jsx(n.code,{children:`kebab-case`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};