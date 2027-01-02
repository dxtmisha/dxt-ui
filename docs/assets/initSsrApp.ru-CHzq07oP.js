import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/initSsrApp - Рендеринг SSR приложения`}),`
`,c.jsx(t.h1,{id:`initssrapp`,children:c.jsx(t.code,{children:`initSsrApp`})}),`
`,c.jsx(t.p,{children:`Асинхронная функция, которая рендерит приложение Vue в HTML-строку и извлекает дополнительные данные контекста (например, телепорты). Это основной шаг при формировании ответа на сервере.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`context: SSRContext`}),` (по умолчанию `,c.jsx(t.code,{children:`{}`}),`) — Контекст рендеринга на сервере.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<{ appHtml, teleportsHtml, context }>`}),` — Объект, содержащий HTML приложения, HTML телепортов и обновленный контекст.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initSsrApp } from '@dxtmisha/nitro-basic'

const { appHtml, teleportsHtml } = await initSsrApp(app)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};