import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateSsrRouter - Создание SSR роутера`}),`
`,c.jsx(r.h1,{id:`uicreatessrrouter`,children:c.jsx(r.code,{children:`uiCreateSsrRouter`})}),`
`,c.jsxs(r.p,{children:[`Создаёт экземпляр маршрутизатора Vue с типом истории, подходящим для текущей среды выполнения. На сервере используется `,c.jsx(r.code,{children:`createMemoryHistory`}),`, а в браузере — `,c.jsx(r.code,{children:`createWebHistory`}),`.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`routes: RouteRecordRaw[]`}),` — Список маршрутов.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`options: NitroAppRouterOptions`}),` — Дополнительные опции роутера.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`base?: string`}),` — Базовый путь для маршрутизатора.`]}),`
`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { uiCreateSsrRouter } from '@dxtmisha/nitro-basic'

const router = uiCreateSsrRouter(routes, {}, '/base-path/')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};