import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initCookieStorage - Инициализация хранилища Cookie`}),`
`,c.jsx(t.h1,{id:`initcookiestorage`,children:c.jsx(t.code,{children:`initCookieStorage`})}),`
`,c.jsxs(t.p,{children:[`Функция для инициализации хранилища cookie в Vue-приложении. Она извлекает строку `,c.jsx(t.code,{children:`Cookie`}),` из HTTP-запроса и предоставляет её через механизм `,c.jsx(t.code,{children:`provide`}),`, используя ключ `,c.jsx(t.code,{children:`NITRO_APP_COOKIE`}),`. Это позволяет компонентам и композитным функциям получать доступ к cookie во время серверного рендеринга.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`request: Request`}),` — Объект HTTP-запроса.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initCookieStorage } from '@dxtmisha/nitro-basic'

// В серверном обработчике
initCookieStorage(app, request)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};