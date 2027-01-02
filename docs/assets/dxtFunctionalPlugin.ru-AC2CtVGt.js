import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/dxtFunctionalPlugin - Единая инициализация`}),`
`,c.jsx(t.h1,{id:`dxtfunctionalplugin`,children:c.jsx(t.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` — это плагин для Vue 3, предназначенный для централизованной настройки и инициализации всех функциональных сервисов (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) в вашем приложении. Он гарантирует, что глобальные синглтоны будут правильно настроены до монтирования приложения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`app: App`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: FunctionalPluginOptions`}),` — Объект конфигурации для функциональных сервисов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — Объект плагина Vue, который интегрирует основную функциональную логику в приложение.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsxs(t.p,{children:[`Добавьте плагин в ваше приложение Vue в `,c.jsx(t.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(dxtFunctionalPlugin, {
  api: { urlRoot: 'https://api.example.com' },
  metaSuffix: ' | Мое приложение',
  router
})

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`процесс-инициализации`,children:`Процесс инициализации`}),`
`,c.jsx(t.p,{children:`При установке плагин выполняет следующие шаги по порядку:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Api`}),`: Вызывает `,c.jsx(t.code,{children:`Api.setConfig()`}),` с предоставленным `,c.jsx(t.code,{children:`ApiConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Translate`}),`: Вызывает `,c.jsx(t.code,{children:`Translate.setConfig()`}),` с предоставленным `,c.jsx(t.code,{children:`TranslateConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Geo`}),`: Настраивает локацию и язык по умолчанию через `,c.jsx(t.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Icons`}),`: Вызывает `,c.jsx(t.code,{children:`Icons.setConfig()`}),` с `,c.jsx(t.code,{children:`IconsConfig`}),` и `,c.jsx(t.code,{children:`MediaSocial.addIcons()`}),` с `,c.jsx(t.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Meta`}),`: Настраивает суффикс заголовка по умолчанию через `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Router`}),`: Регистрирует экземпляр роутера в `,c.jsx(t.code,{children:`RouterItemRef`}),`, делая его доступным глобально.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ErrorCenter`}),`: Настраивает причины ошибок (`,c.jsx(t.code,{children:`ErrorCenter.addList()`}),`), обработчики (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList()`}),`) и функции обратного вызова (`,c.jsx(t.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ComponentStorage`}),`: Регистрирует переданный список компонентов Vue со свойствами по умолчанию через `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`executeUseGlobalInit`}),`: Запускает пакетную инициализацию всех глобальных синглтонов, определенных с помощью `,c.jsx(t.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.p,{children:`Плагин использует следующие интерфейсы для конфигурации:`}),`
`,c.jsx(t.h3,{id:`functionalpluginoptions`,children:c.jsx(t.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — Конфигурация для глобального экземпляра `,c.jsx(t.code,{children:`Api`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — Конфигурация для глобального сервиса переводов `,c.jsx(t.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location?: string | (() => string)`}),` — Код географического местоположения или языка по умолчанию для `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — Конфигурация для глобального реестра иконок `,c.jsx(t.code,{children:`Icons`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`iconsSocial?: InputSocialIcons`}),` — Конфигурация иконок социальных сетей для `,c.jsx(t.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — Строка, которая будет добавлена ко всем заголовкам страниц, установленным через `,c.jsx(t.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — Экземпляр Vue Router. Если не указан, плагин попытается извлечь его из `,c.jsx(t.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Список предопределенных причин ошибок для `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — Список обработчиков ошибок для `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Список функций обратного вызова при возникновении ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`components?: ComponentStorageList`}),` — Список компонентов Vue для регистрации в хранилище `,c.jsx(t.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`apiconfig`,children:c.jsx(t.code,{children:`ApiConfig`})}),`
`,c.jsx(t.p,{children:`Интерфейс конфигурации API-сервиса:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`urlRoot?: string`}),` — Базовый URL для API-запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Заголовки по умолчанию для всех API-запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`requestDefault?: Record<string, any>`}),` — Данные запроса по умолчанию, отправляемые с каждым запросом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Хук, вызываемый перед каждым запросом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Хук, вызываемый после каждого запроса.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translateconfig`,children:c.jsx(t.code,{children:`TranslateConfig`})}),`
`,c.jsx(t.p,{children:`Интерфейс конфигурации сервиса переводов:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — URL к скрипту с данными переводов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName?: string`}),` — Имя ключа в локальном хранилище или состоянии для переводов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readApi?: boolean`}),` — Флаг чтения переводов из API.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`iconsconfig`,children:c.jsx(t.code,{children:`IconsConfig`})}),`
`,c.jsx(t.p,{children:`Интерфейс конфигурации реестра иконок:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Базовый URL для получения ресурсов иконок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: Record<string, IconsItem>`}),` — Объект, сопоставляющий имена иконок с их SVG-контентом или загрузчиком.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};