import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/uiBootstrapServer - Серверная инициализация компонентов`}),`
`,c.jsx(n.h1,{id:`uibootstrapserver`,children:c.jsx(n.code,{children:`uiBootstrapServer`})}),`
`,c.jsx(n.p,{children:`Координирует глобальную инициализацию базовых компонентов в серверной среде. Она подготавливает сервер к обработке запросов, настраивая хранилище cookie, серверное хранилище и генератор уникальных идентификаторов.`}),`
`,c.jsx(n.p,{children:`Эта функция последовательно вызывает:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`uiCookieStorage()`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`uiServerStorage()`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`uiIdServer()`})}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiBootstrapServer } from '@dxtmisha/nitro-basic'

// Вызывается при запуске сервера
uiBootstrapServer()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};