import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms/Functions/dxtCmsPlugin - Vue плагин CMS`}),`
`,c.jsx(t.h1,{id:`dxtcmsplugin`,children:c.jsx(t.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtCmsPlugin`}),` — это плагин для Vue 3, который инициализирует `,c.jsx(t.code,{children:`@dxtmisha/cms`}),` через вызов `,c.jsx(t.code,{children:`initCms`}),`. Он регистрирует стандартные UI-компоненты CMS, логические иконки, словари переводов на 16 языков, пути конечных точек API и глобальные настройки процесса в `,c.jsx(t.code,{children:`GlobalServer`}),` до монтирования приложения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: CmsInitOptions`}),` — Необязательный объект конфигурации инициализации CMS (по умолчанию `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — Объект плагина Vue 3, совместимый с `,c.jsx(t.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsxs(t.p,{children:[`Подключите плагин в `,c.jsx(t.code,{children:`main.ts`}),` перед монтированием приложения:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { CmsGlobalKey, dxtCmsPlugin } from '@dxtmisha/cms'
import App from './App.vue'

const app = createApp(App)

app.use(dxtCmsPlugin, {
  apiBasePath: '/api/cms',
  global: {
    [CmsGlobalKey.title]: 'Панель управления',
    [CmsGlobalKey.passwordResetSms]: true
  }
})

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`процесс-инициализации`,children:`Процесс инициализации`}),`
`,c.jsxs(t.p,{children:[`При установке `,c.jsx(t.code,{children:`dxtCmsPlugin`}),` вызывает `,c.jsx(t.code,{children:`initCms(options)`}),`, выполняя шаги по порядку:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Компоненты (`,c.jsx(t.code,{children:`initCmsComponents`}),`)`]}),` — Регистрирует `,c.jsx(t.code,{children:`cmsComponentList`}),` в `,c.jsx(t.code,{children:`ComponentStorage`}),`, а затем необязательные переопределения из `,c.jsx(t.code,{children:`options.components`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Иконки (`,c.jsx(t.code,{children:`initCmsIcons`}),`)`]}),` — Регистрирует стандартные логические иконки в `,c.jsx(t.code,{children:`CmsIcon`}),`, а затем переопределения из `,c.jsx(t.code,{children:`options.icons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Переводы (`,c.jsx(t.code,{children:`initCmsTranslate`}),`)`]}),` — Регистрирует ленивые загрузчики переводов для 16 локалей и синхронный английский словарь по умолчанию, а затем `,c.jsx(t.code,{children:`options.translateFiles`}),` и `,c.jsx(t.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Пути API (`,c.jsx(t.code,{children:`initCmsApiPath`}),`)`]}),` — Применяет переопределения `,c.jsx(t.code,{children:`options.apiBasePath`}),` и `,c.jsx(t.code,{children:`options.apiPathList`}),` в `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Глобальные настройки (`,c.jsx(t.code,{children:`initCmsGlobal`}),`)`]}),` — Сохраняет объединённые значения `,c.jsx(t.code,{children:`CMS_GLOBAL_DEFAULTS`}),` и `,c.jsx(t.code,{children:`options.global`}),` в `,c.jsx(t.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h3,{id:`cmsinitoptions`,children:c.jsx(t.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiBasePath?: string`}),` — Переопределение базового префикса пути CMS API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Переопределения карты URL конечных точек для `,c.jsx(t.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — Пользовательские UI-компоненты, регистрируемые после `,c.jsx(t.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: Readonly<CmsIconList>`}),` — Пользовательские переопределения логических иконок для `,c.jsx(t.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateFiles?: TranslateDataFile`}),` — Дополнительные ленивые загрузчики файлов перевода, регистрируемые после `,c.jsx(t.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Дополнительные синхронные словари переводов по локалям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`global?: CmsGlobalOptions`}),` — Глобальная конфигурация уровня процесса, сохраняемая в `,c.jsx(t.code,{children:`GlobalServer`}),` (ключи из `,c.jsx(t.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};