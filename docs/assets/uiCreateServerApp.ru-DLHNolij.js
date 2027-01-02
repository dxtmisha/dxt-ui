import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateServerApp - Полная инициализация сервера`}),`
`,c.jsx(t.h1,{id:`uicreateserverapp`,children:c.jsx(t.code,{children:`uiCreateServerApp`})}),`
`,c.jsx(t.p,{children:`Комплексная асинхронная функция для инициализации приложения на стороне сервера. Она настраивает всё необходимое для SSR: заголовки, хранилища, API, маршрутизацию и выполняет рендеринг в HTML.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Основные этапы:`})}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Инициализация заголовков, хранилищ и cookie.`}),`
`,c.jsx(t.li,{children:`Настройка API-клиента и функциональных плагинов.`}),`
`,c.jsx(t.li,{children:`Синхронизация роутера с текущим URL.`}),`
`,c.jsx(t.li,{children:`Рендеринг приложения в строку.`}),`
`,c.jsx(t.li,{children:`Подстановка данных (язык, мета, скрипты, контент) в HTML-шаблон.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
Объект с отрендеренным телом страницы, метаданными и заголовками.`]}),`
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
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateServerApp } from '@dxtmisha/nitro-basic'

const data = await uiCreateServerApp(app, request, router, options, action, context, htmlTemplate)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};