import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms/Functions/dxtCmsPlugin - Vue плагин CMS`}),`
`,c.jsx(n.h1,{id:`dxtcmsplugin`,children:c.jsx(n.code,{children:`dxtCmsPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtCmsPlugin`}),` — это плагин для Vue 3, который инициализирует `,c.jsx(n.code,{children:`@dxtmisha/cms`}),` через вызов `,c.jsx(n.code,{children:`initCms`}),`. Он регистрирует стандартные UI-компоненты CMS, логические иконки, словари переводов на 16 языков, пути конечных точек API и глобальные настройки процесса в `,c.jsx(n.code,{children:`GlobalServer`}),` до монтирования приложения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: CmsInitOptions`}),` — Необязательный объект конфигурации инициализации CMS (по умолчанию `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: CmsInitOptions]>`}),` — Объект плагина Vue 3, совместимый с `,c.jsx(n.code,{children:`app.use(...)`}),`.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsxs(n.p,{children:[`Подключите плагин в `,c.jsx(n.code,{children:`main.ts`}),` перед монтированием приложения:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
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
`,c.jsx(n.h2,{id:`процесс-инициализации`,children:`Процесс инициализации`}),`
`,c.jsxs(n.p,{children:[`При установке `,c.jsx(n.code,{children:`dxtCmsPlugin`}),` вызывает `,c.jsx(n.code,{children:`initCms(options)`}),`, выполняя шаги по порядку:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Компоненты (`,c.jsx(n.code,{children:`initCmsComponents`}),`)`]}),` — Регистрирует `,c.jsx(n.code,{children:`cmsComponentList`}),` в `,c.jsx(n.code,{children:`ComponentStorage`}),`, а затем необязательные переопределения из `,c.jsx(n.code,{children:`options.components`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Иконки (`,c.jsx(n.code,{children:`initCmsIcons`}),`)`]}),` — Регистрирует стандартные логические иконки в `,c.jsx(n.code,{children:`CmsIcon`}),`, а затем переопределения из `,c.jsx(n.code,{children:`options.icons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Переводы (`,c.jsx(n.code,{children:`initCmsTranslate`}),`)`]}),` — Регистрирует ленивые загрузчики переводов для 16 локалей и синхронный английский словарь по умолчанию, а затем `,c.jsx(n.code,{children:`options.translateFiles`}),` и `,c.jsx(n.code,{children:`options.translateLocations`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Пути API (`,c.jsx(n.code,{children:`initCmsApiPath`}),`)`]}),` — Применяет переопределения `,c.jsx(n.code,{children:`options.apiBasePath`}),` и `,c.jsx(n.code,{children:`options.apiPathList`}),` в `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Глобальные настройки (`,c.jsx(n.code,{children:`initCmsGlobal`}),`)`]}),` — Сохраняет объединённые значения `,c.jsx(n.code,{children:`CMS_GLOBAL_DEFAULTS`}),` и `,c.jsx(n.code,{children:`options.global`}),` в `,c.jsx(n.code,{children:`GlobalServer`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h3,{id:`cmsinitoptions`,children:c.jsx(n.code,{children:`CmsInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiBasePath?: string`}),` — Переопределение базового префикса пути CMS API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiPathList?: Readonly<CmsApiPathList>`}),` — Переопределения карты URL конечных точек для `,c.jsx(n.code,{children:`CmsApiPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — Пользовательские UI-компоненты, регистрируемые после `,c.jsx(n.code,{children:`cmsComponentList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: Readonly<CmsIconList>`}),` — Пользовательские переопределения логических иконок для `,c.jsx(n.code,{children:`CmsIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateFiles?: TranslateDataFile`}),` — Дополнительные ленивые загрузчики файлов перевода, регистрируемые после `,c.jsx(n.code,{children:`translateList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translateLocations?: Record<string, Record<string, string>>`}),` — Дополнительные синхронные словари переводов по локалям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`global?: CmsGlobalOptions`}),` — Глобальная конфигурация уровня процесса, сохраняемая в `,c.jsx(n.code,{children:`GlobalServer`}),` (ключи из `,c.jsx(n.code,{children:`CmsGlobalKey`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};