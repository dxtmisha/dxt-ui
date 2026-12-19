import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/getContextValue - Получение значения контекста`}),`
`,c.jsx(n.h1,{id:`getcontextvalue`,children:c.jsx(n.code,{children:`getContextValue`})}),`
`,c.jsx(n.p,{children:`Утилитарная функция, которая извлекает определенное значение из активного контекста серверного рендеринга (SSR) приложения по его ключу.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — Ключ значения, которое необходимо извлечь (например, `,c.jsx(n.code,{children:`'headers'`}),`, `,c.jsx(n.code,{children:`'storage'`}),` или `,c.jsx(n.code,{children:`'cookie'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — Извлеченное значение из контекста, или `,c.jsx(n.code,{children:`undefined`}),`, если контекст не активен или ключ не существует.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getContextValue } from '@dxtmisha/nitro-basic'

// Получение куки или заголовков из активного контекста запроса во время SSR:
const cookies = getContextValue<string>('cookie')
const headers = getContextValue<Headers>('headers')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};