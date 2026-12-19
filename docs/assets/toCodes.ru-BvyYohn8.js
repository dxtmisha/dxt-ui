import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/toCodes - Нормализация списка кодов`}),`
`,c.jsx(n.h1,{id:`tocodes`,children:c.jsx(n.code,{children:`toCodes`})}),`
`,c.jsxs(n.p,{children:[`Нормализует и дедуплицирует список кодов сущностей CMS, оставляя только корректные непустые строки без пробельных символов. Внутри использует `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (безопасно отфильтровывает пустые, нестроковые и содержащие пробелы значения без выброса ошибок) и сохраняет порядок уникальных элементов через `,c.jsx(n.code,{children:`uniqueArray()`}),` без мутации исходного массива.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: readonly unknown[]`}),` — необязательный исходный список кодов сущностей.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — уникальный массив очищенных допустимых кодов сущностей (или `,c.jsx(n.code,{children:`[]`}),`, если вход не передан, пуст или не является массивом).`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};