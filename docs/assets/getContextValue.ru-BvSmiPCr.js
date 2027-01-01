import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/getContextValue - Получение значения контекста`}),`
`,c.jsx(r.h1,{id:`getcontextvalue`,children:c.jsx(r.code,{children:`getContextValue`})}),`
`,c.jsx(r.p,{children:`Утилитарная функция, которая извлекает определенное значение из активного контекста серверного рендеринга (SSR) приложения по его ключу.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`key: string`}),` — Ключ значения, которое необходимо извлечь (например, `,c.jsx(r.code,{children:`'headers'`}),`, `,c.jsx(r.code,{children:`'storage'`}),` или `,c.jsx(r.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`T | undefined`}),` — Извлеченное значение из контекста, или `,c.jsx(r.code,{children:`undefined`}),`, если контекст не активен или ключ не существует.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Получение куки или заголовков из активного контекста запроса во время SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};