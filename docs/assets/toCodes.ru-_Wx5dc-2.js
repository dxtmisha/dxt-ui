import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toCodes - Нормализация списка кодов`}),`
`,c.jsx(r.h1,{id:`tocodes`,children:c.jsx(r.code,{children:`toCodes`})}),`
`,c.jsxs(r.p,{children:[`Нормализует и дедуплицирует список кодов сущностей CMS, оставляя только корректные непустые строки без пробельных символов. Внутри использует `,c.jsx(r.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (безопасно отфильтровывает пустые, нестроковые и содержащие пробелы значения без выброса ошибок) и сохраняет порядок уникальных элементов через `,c.jsx(r.code,{children:`uniqueArray()`}),` без мутации исходного массива.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`codes?: readonly unknown[]`}),` — необязательный исходный список кодов сущностей.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),` `,c.jsx(r.code,{children:`string[]`}),` — уникальный массив очищенных допустимых кодов сущностей (или `,c.jsx(r.code,{children:`[]`}),`, если вход не передан, пуст или не является массивом).`]}),`
`,c.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};