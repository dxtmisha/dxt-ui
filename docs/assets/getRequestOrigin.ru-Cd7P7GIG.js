import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/getRequestOrigin - Получение источника запроса`}),`
`,c.jsx(r.h1,{id:`getrequestorigin`,children:c.jsx(r.code,{children:`getRequestOrigin`})}),`
`,c.jsxs(r.p,{children:[`Утилитарная функция, которая извлекает источник (протокол и домен) из объекта `,c.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/API/Request`,rel:`nofollow`,children:`Request`}),`. Это удобно для получения базового URL текущего запроса без путей и параметров.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`request: Request`}),` — Объект стандартного Web API запроса.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`string`}),` — Строка источника (например, `,c.jsx(r.code,{children:`https://example.com`}),`).`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getRequestOrigin } from '@dxtmisha/nitro-basic'

// Пример с объектом Request
const request = new Request('https://dxtmisha.com/docs/api?query=1')
const origin = getRequestOrigin(request)

// Результат: "https://dxtmisha.com"
console.log(origin)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};