import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isDomData - Проверка среды на Data URL`}),`
`,c.jsx(r.h1,{id:`isdomdata`,children:c.jsx(r.code,{children:`isDomData`})}),`
`,c.jsxs(r.p,{children:[`Утилита, проверяющая, выполняется ли текущий код в среде, где URL-адрес (`,c.jsx(r.code,{children:`location.href`}),`) начинается со схемы `,c.jsx(r.code,{children:`data:`}),`. Это часто бывает полезно для определения специфичных контекстов исполнения, таких как встроенные скрипты в data-URI или песочницы (iframes).`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`boolean`}),` — Вернет `,c.jsx(r.code,{children:`true`}),`, если глобальный URL-адрес документа начинается с `,c.jsx(r.code,{children:`data:`}),`, и `,c.jsx(r.code,{children:`false`}),` в противном случае.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Если код выполняется на странице 'https://example.com'
console.log(isDomData()) // false

// Если код встроен или запущен через 'data:text/html,...'
console.log(isDomData()) // true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};