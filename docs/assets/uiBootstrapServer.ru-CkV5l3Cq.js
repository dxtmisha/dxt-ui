import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiBootstrapServer - Серверная инициализация компонентов`}),`
`,c.jsx(r.h1,{id:`uibootstrapserver`,children:c.jsx(r.code,{children:`uiBootstrapServer`})}),`
`,c.jsx(r.p,{children:`Координирует глобальную инициализацию базовых компонентов в серверной среде. Она подготавливает сервер к обработке запросов, настраивая хранилище cookie, серверное хранилище и генератор уникальных идентификаторов.`}),`
`,c.jsx(r.p,{children:`Эта функция последовательно вызывает:`}),`
`,c.jsxs(r.ol,{children:[`
`,c.jsx(r.li,{children:c.jsx(r.code,{children:`uiCookieStorage()`})}),`
`,c.jsx(r.li,{children:c.jsx(r.code,{children:`uiServerStorage()`})}),`
`,c.jsx(r.li,{children:c.jsx(r.code,{children:`uiIdServer()`})}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { uiBootstrapServer } from '@dxtmisha/nitro-basic'

// Вызывается при запуске сервера
uiBootstrapServer()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};