import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/getOptions - Получение опций запроса`}),`
`,c.jsx(n.h1,{id:`getoptions`,children:c.jsx(n.code,{children:`getOptions`})}),`
`,c.jsxs(n.p,{children:[`Возвращает опции запроса. Если переданная опция является строкой, возвращается объект с полем `,c.jsx(n.code,{children:`method`}),`, равным этой строке. Если передан объект, возвращается он сам. Если параметр не передан, возвращается пустой объект.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ApiOptions | ApiMethod`}),` — Опции запроса, HTTP-метод строкой или значение перечисления `,c.jsx(n.code,{children:`ApiMethodItem`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`RefOrNormal<ApiFetch>`}),` — Опции для запроса `,c.jsx(n.code,{children:`ApiFetch`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getOptions } from '@dxtmisha/functional'

console.log(getOptions('POST')) // { method: 'POST' }
console.log(getOptions({ method: 'GET', cache: true })) // { method: 'GET', cache: true }
console.log(getOptions()) // {}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};