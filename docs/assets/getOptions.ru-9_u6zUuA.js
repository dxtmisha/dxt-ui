import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getOptions - Получение опций запроса`}),`
`,c.jsx(r.h1,{id:`getoptions`,children:c.jsx(r.code,{children:`getOptions`})}),`
`,c.jsxs(r.p,{children:[`Возвращает опции запроса. Если переданная опция является строкой, возвращается объект с полем `,c.jsx(r.code,{children:`method`}),`, равным этой строке. Если передан объект, возвращается он сам. Если параметр не передан, возвращается пустой объект.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`options?: ApiOptions | ApiMethod`}),` — Опции запроса, HTTP-метод строкой или значение перечисления `,c.jsx(r.code,{children:`ApiMethodItem`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`RefOrNormal<ApiFetch>`}),` — Опции для запроса `,c.jsx(r.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getOptions } from '@dxtmisha/functional'

console.log(getOptions('POST')) // { method: 'POST' }
console.log(getOptions({ method: 'GET', cache: 60 })) // { method: 'GET', cache: 60 }
console.log(getOptions()) // {}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};