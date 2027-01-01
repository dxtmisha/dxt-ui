import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initSsrApp - Рендеринг SSR приложения`}),`
`,c.jsx(r.h1,{id:`initssrapp`,children:c.jsx(r.code,{children:`initSsrApp`})}),`
`,c.jsx(r.p,{children:`Асинхронная функция, которая рендерит приложение Vue в HTML-строку и извлекает дополнительные данные контекста (например, телепорты). Это основной шаг при формировании ответа на сервере.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Параметры:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`app: App<T>`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`context: SSRContext`}),` (по умолчанию `,c.jsx(r.code,{children:`{}`}),`) — Контекст рендеринга на сервере.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`Promise<{ appHtml, teleportsHtml, context }>`}),` — Объект, содержащий HTML приложения, HTML телепортов и обновленный контекст.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initSsrApp } from '@dxtmisha/nitro-basic'

const { appHtml, teleportsHtml } = await initSsrApp(app)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};