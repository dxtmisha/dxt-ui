import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateApp - Создание Vue приложения`}),`
`,c.jsx(n.h1,{id:`uicreateapp`,children:c.jsx(n.code,{children:`uiCreateApp`})}),`
`,c.jsx(n.p,{children:`Создаёт экземпляр Vue SSR приложения из корневого компонента и инициализирует основные плагины, включая маршрутизатор. Если в опциях не передан готовый роутер, функция может создать его автоматически на основе предоставленных маршрутов.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appComponent: A`}),` — Корневой компонент приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppOptions`}),` — Параметры конфигурации приложения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
Объект, содержащий экземпляр `,c.jsx(n.code,{children:`app`}),`, `,c.jsx(n.code,{children:`router`}),` и `,c.jsx(n.code,{children:`options`}),`.`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appRouter?: object`}),` — Конфигурация маршрутизатора:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`routes: RouteRecordRaw[]`}),` — список записей маршрутов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: RouterOptions`}),` — опции создания маршрутизатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base?: string`}),` — базовый путь для маршрутизатора.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — конфигурация для API-клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — конфигурация для сервиса переводов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — суффикс, который будет добавляться ко всем заголовкам страниц.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — конфигурация для сервиса управления иконками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — экземпляр Vue Router (если уже создан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — список причин ошибок для центра ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — дополнительные плагины Vue для регистрации через `,c.jsx(n.code,{children:`app.use(...)`}),` (сам `,c.jsx(n.code,{children:`Plugin`}),` либо объект `,c.jsx(n.code,{children:`{ plugin, options }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`teleportBody?: string`}),` — селектор контейнера для телепортации (по умолчанию `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — необязательный коллбэк, вызываемый после настройки роутера, плагинов и `,c.jsx(n.code,{children:`teleportBody`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};