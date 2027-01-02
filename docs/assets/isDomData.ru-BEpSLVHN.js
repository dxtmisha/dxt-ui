import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/isDomData - Проверка среды на Data URL`}),`
`,c.jsx(t.h1,{id:`isdomdata`,children:c.jsx(t.code,{children:`isDomData`})}),`
`,c.jsxs(t.p,{children:[`Утилита, проверяющая, выполняется ли текущий код в среде, где URL-адрес (`,c.jsx(t.code,{children:`location.href`}),`) начинается со схемы `,c.jsx(t.code,{children:`data:`}),`. Это часто бывает полезно для определения специфичных контекстов исполнения, таких как встроенные скрипты в data-URI или песочницы (iframes).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — Вернет `,c.jsx(t.code,{children:`true`}),`, если глобальный URL-адрес документа начинается с `,c.jsx(t.code,{children:`data:`}),`, и `,c.jsx(t.code,{children:`false`}),` в противном случае.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isDomData } from '@dxtmisha/functional-basic'

// Если код выполняется на странице 'https://example.com'
console.log(isDomData()) // false

// Если код встроен или запущен через 'data:text/html,...'
console.log(isDomData()) // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};