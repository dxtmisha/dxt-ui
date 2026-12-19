import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/dxtFunctionalPlugin - Единая инициализация`}),`
`,c.jsx(n.h1,{id:`dxtfunctionalplugin`,children:c.jsx(n.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` — это плагин для Vue 3, предназначенный для централизованной настройки и инициализации всех функциональных сервисов (`,c.jsx(n.code,{children:`Api`}),`, `,c.jsx(n.code,{children:`Translate`}),`, `,c.jsx(n.code,{children:`Icons`}),`, `,c.jsx(n.code,{children:`Meta`}),`) в вашем приложении. Он гарантирует, что глобальные синглтоны будут правильно настроены до монтирования приложения.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — Экземпляр приложения Vue.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: FunctionalPluginOptions`}),` — Объект конфигурации для функциональных сервисов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — Объект плагина Vue, который интегрирует основную функциональную логику в приложение.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsxs(n.p,{children:[`Добавьте плагин в ваше приложение Vue в `,c.jsx(n.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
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
`,c.jsx(n.h2,{id:`процесс-инициализации`,children:`Процесс инициализации`}),`
`,c.jsx(n.p,{children:`При установке плагин выполняет следующие шаги по порядку:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Api`}),`: Вызывает `,c.jsx(n.code,{children:`Api.setConfig()`}),` с предоставленным `,c.jsx(n.code,{children:`ApiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Translate`}),`: Вызывает `,c.jsx(n.code,{children:`Translate.setConfig()`}),` с предоставленным `,c.jsx(n.code,{children:`TranslateConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Geo`}),`: Настраивает локацию и язык по умолчанию через `,c.jsx(n.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Icons`}),`: Вызывает `,c.jsx(n.code,{children:`Icons.setConfig()`}),` с `,c.jsx(n.code,{children:`IconsConfig`}),` и `,c.jsx(n.code,{children:`MediaSocial.addIcons()`}),` с `,c.jsx(n.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Meta`}),`: Настраивает суффикс заголовка по умолчанию через `,c.jsx(n.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Router`}),`: Регистрирует экземпляр роутера в `,c.jsx(n.code,{children:`RouterItemRef`}),`, делая его доступным глобально.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ErrorCenter`}),`: Настраивает причины ошибок (`,c.jsx(n.code,{children:`ErrorCenter.addList()`}),`), обработчики (`,c.jsx(n.code,{children:`ErrorCenter.addHandlerList()`}),`) и функции обратного вызова (`,c.jsx(n.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ComponentStorage`}),`: Регистрирует переданный список компонентов Vue со свойствами по умолчанию через `,c.jsx(n.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`executeUseGlobalInit`}),`: Запускает пакетную инициализацию всех глобальных синглтонов, определенных с помощью `,c.jsx(n.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.p,{children:`Плагин использует следующие интерфейсы для конфигурации:`}),`
`,c.jsx(n.h3,{id:`functionalpluginoptions`,children:c.jsx(n.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — Конфигурация для глобального экземпляра `,c.jsx(n.code,{children:`Api`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — Конфигурация для глобального сервиса переводов `,c.jsx(n.code,{children:`Translate`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string | (() => string)`}),` — Код географического местоположения или языка по умолчанию для `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — Конфигурация для глобального реестра иконок `,c.jsx(n.code,{children:`Icons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`iconsSocial?: InputSocialIcons`}),` — Конфигурация иконок социальных сетей для `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — Строка, которая будет добавлена ко всем заголовкам страниц, установленным через `,c.jsx(n.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — Экземпляр Vue Router. Если не указан, плагин попытается извлечь его из `,c.jsx(n.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Список предопределенных причин ошибок для `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — Список обработчиков ошибок для `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Список функций обратного вызова при возникновении ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — Список компонентов Vue для регистрации в хранилище `,c.jsx(n.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apiconfig`,children:c.jsx(n.code,{children:`ApiConfig`})}),`
`,c.jsx(n.p,{children:`Интерфейс конфигурации API-сервиса:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`urlRoot?: string`}),` — Базовый URL для API-запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Заголовки по умолчанию для всех API-запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault?: Record<string, any>`}),` — Данные запроса по умолчанию, отправляемые с каждым запросом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Хук, вызываемый перед каждым запросом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Хук, вызываемый после каждого запроса.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`translateconfig`,children:c.jsx(n.code,{children:`TranslateConfig`})}),`
`,c.jsx(n.p,{children:`Интерфейс конфигурации сервиса переводов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — URL к скрипту с данными переводов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName?: string`}),` — Имя ключа в локальном хранилище или состоянии для переводов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readApi?: boolean`}),` — Флаг чтения переводов из API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsx(n.p,{children:`Интерфейс конфигурации реестра иконок:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Базовый URL для получения ресурсов иконок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — Объект, сопоставляющий имена иконок с их SVG-контентом или загрузчиком.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};