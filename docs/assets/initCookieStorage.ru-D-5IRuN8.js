import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/initCookieStorage - Инициализация хранилища Cookie`}),`
`,c.jsx(n.h1,{id:`initcookiestorage`,children:c.jsx(n.code,{children:`initCookieStorage`})}),`
`,c.jsxs(n.p,{children:[`Функция для инициализации хранилища cookie в Vue-приложении. Она извлекает строку `,c.jsx(n.code,{children:`Cookie`}),` из HTTP-запроса и предоставляет её через механизм `,c.jsx(n.code,{children:`provide`}),`, используя ключ `,c.jsx(n.code,{children:`NITRO_APP_COOKIE`}),`. Это позволяет компонентам и композитным функциям получать доступ к cookie во время серверного рендеринга.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App<T>`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`request: Request`}),` — Объект HTTP-запроса.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// В серверном обработчике
initCookieStorage(app, request)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};