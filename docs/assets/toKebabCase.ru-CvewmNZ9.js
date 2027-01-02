import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Строки и форматирование/toKebabCase - Преобразование строки в kebab-case`}),`
`,c.jsx(t.h1,{id:`tokebabcase`,children:c.jsx(t.code,{children:`toKebabCase`})}),`
`,c.jsxs(t.p,{children:[`Преобразует ASCII-идентификатор в `,c.jsx(t.code,{children:`kebab-case`}),`: удаляет символы вне букв A–Z/a–z, цифр, дефиса, точки, подчёркивания и пробела; заменяет группы пробелов, точек и подчёркиваний дефисом и приводит регистр. Имеющиеся дефисы сохраняются. Для `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` и пустой строки возвращает `,c.jsx(t.code,{children:`''`}),`. Соседние заглавные буквы объединяются: `,c.jsx(t.code,{children:`XMLHttpRequest`}),` → `,c.jsx(t.code,{children:`xmlhttp-request`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: string | null`}),` — Исходная строка для преобразования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string`}),` — Строка в формате `,c.jsx(t.code,{children:`kebab-case`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toKebabCase } from '@dxtmisha/functional-basic'

console.log(toKebabCase('Hello World')) // 'hello-world'
console.log(toKebabCase('userProfileData')) // 'user-profile-data'
console.log(toKebabCase('Some_Special@String')) // 'some-special-string'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};