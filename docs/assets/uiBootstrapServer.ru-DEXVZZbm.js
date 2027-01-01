import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiBootstrapServer - Серверная инициализация компонентов`}),`
`,c.jsx(t.h1,{id:`uibootstrapserver`,children:c.jsx(t.code,{children:`uiBootstrapServer`})}),`
`,c.jsx(t.p,{children:`Координирует глобальную инициализацию базовых компонентов в серверной среде. Она подготавливает сервер к обработке запросов, настраивая хранилище cookie, серверное хранилище и генератор уникальных идентификаторов.`}),`
`,c.jsx(t.p,{children:`Эта функция последовательно вызывает:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`uiCookieStorage()`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`uiServerStorage()`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`uiIdServer()`})}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiBootstrapServer } from '@dxtmisha/nitro-basic'

// Вызывается при запуске сервера
uiBootstrapServer()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};