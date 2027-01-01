import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/getOptions - Получение опций запроса`}),`
`,c.jsx(t.h1,{id:`getoptions`,children:c.jsx(t.code,{children:`getOptions`})}),`
`,c.jsxs(t.p,{children:[`Возвращает опции запроса. Если переданная опция является строкой, возвращается объект с полем `,c.jsx(t.code,{children:`method`}),`, равным этой строке. Если передан объект, возвращается он сам. Если параметр не передан, возвращается пустой объект.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ApiOptions | ApiMethod`}),` — Опции запроса, HTTP-метод строкой или значение перечисления `,c.jsx(t.code,{children:`ApiMethodItem`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`RefOrNormal<ApiFetch>`}),` — Опции для запроса `,c.jsx(t.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getOptions } from '@dxtmisha/functional'

console.log(getOptions('POST')) // { method: 'POST' }
console.log(getOptions({ method: 'GET', cache: 60 })) // { method: 'GET', cache: 60 }
console.log(getOptions()) // {}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};