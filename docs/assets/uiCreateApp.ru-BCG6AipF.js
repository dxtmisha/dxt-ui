import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateApp - Создание Vue приложения`}),`
`,c.jsx(t.h1,{id:`uicreateapp`,children:c.jsx(t.code,{children:`uiCreateApp`})}),`
`,c.jsx(t.p,{children:`Создаёт экземпляр Vue SSR приложения из корневого компонента и инициализирует основные плагины, включая маршрутизатор. Если в опциях не передан готовый роутер, функция может создать его автоматически на основе предоставленных маршрутов.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appComponent: A`}),` — Корневой компонент приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppOptions`}),` — Параметры конфигурации приложения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
Объект, содержащий экземпляр `,c.jsx(t.code,{children:`app`}),`, `,c.jsx(t.code,{children:`router`}),` и `,c.jsx(t.code,{children:`options`}),`.`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appRouter?: object`}),` — Конфигурация маршрутизатора:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`routes: RouteRecordRaw[]`}),` — список записей маршрутов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: RouterOptions`}),` — опции создания маршрутизатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base?: string`}),` — базовый путь для маршрутизатора.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — конфигурация для API-клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — конфигурация для сервиса переводов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — суффикс, который будет добавляться ко всем заголовкам страниц.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — конфигурация для сервиса управления иконками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — экземпляр Vue Router (если уже создан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — список причин ошибок для центра ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — дополнительные плагины Vue для регистрации через `,c.jsx(t.code,{children:`app.use(...)`}),` (сам `,c.jsx(t.code,{children:`Plugin`}),` либо объект `,c.jsx(t.code,{children:`{ plugin, options }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`teleportBody?: string`}),` — селектор контейнера для телепортации (по умолчанию `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — необязательный коллбэк, вызываемый после настройки роутера, плагинов и `,c.jsx(t.code,{children:`teleportBody`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
import App from './App.vue'

const { app, router } = uiCreateApp(App, {
  appRouter: {
    routes: [
      { path: '/', component: () => import('./Home.vue') }
    ]
  },
  plugins: [
    { plugin: myPlugin, options: { enabled: true } }
  ]
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};