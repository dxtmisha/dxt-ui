import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/toCodes - Нормализация списка кодов`}),`
`,c.jsx(t.h1,{id:`tocodes`,children:c.jsx(t.code,{children:`toCodes`})}),`
`,c.jsxs(t.p,{children:[`Нормализует и дедуплицирует список кодов сущностей CMS, оставляя только корректные непустые строки без пробельных символов. Внутри использует `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(codes, false, true)`}),` (безопасно отфильтровывает пустые, нестроковые и содержащие пробелы значения без выброса ошибок) и сохраняет порядок уникальных элементов через `,c.jsx(t.code,{children:`uniqueArray()`}),` без мутации исходного массива.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`codes?: readonly unknown[]`}),` — необязательный исходный список кодов сущностей.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — уникальный массив очищенных допустимых кодов сущностей (или `,c.jsx(t.code,{children:`[]`}),`, если вход не передан, пуст или не является массивом).`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toCodes } from '@dxtmisha/cms-api'

toCodes(['  admin  ', 'users:read', 'admin', 'bad code', '', null])
// ['admin', 'users:read']

toCodes(undefined)
// []
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};