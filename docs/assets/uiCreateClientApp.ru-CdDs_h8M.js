import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateClientApp - Запуск приложения на клиенте`}),`
`,c.jsx(t.h1,{id:`uicreateclientapp`,children:c.jsx(t.code,{children:`uiCreateClientApp`})}),`
`,c.jsx(t.p,{children:`Завершает инициализацию и монтирует Vue-приложение в DOM на стороне клиента. Она подключает функциональные плагины, ожидает готовности маршрутизатора для предотвращения ошибок гидратации и выполняет дополнительные действия перед монтированием.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App<T>`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rootContainer: string | T`}),` (по умолчанию `,c.jsx(t.code,{children:`'#app'`}),`) — Селектор или элемент для монтирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router: Router`}),` — Экземпляр Vue Router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppOptions`}),` — Параметры конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`action?: (app: App<T>) => Promise<void> | void`}),` — Дополнительное действие перед монтированием.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — конфигурация для API-клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — конфигурация для сервиса переводов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — суффикс, который будет добавляться ко всем заголовкам страниц.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — конфигурация для сервиса управления иконками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — экземпляр Vue Router.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — список причин ошибок для центра ошибок.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateClientApp } from '@dxtmisha/nitro-basic'

await uiCreateClientApp(app, '#app', router, options)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};