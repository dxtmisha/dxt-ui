import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/Functions/uiCreateServerApp - Полная инициализация сервера`}),`
`,c.jsx(n.h1,{id:`uicreateserverapp`,children:c.jsx(n.code,{children:`uiCreateServerApp`})}),`
`,c.jsx(n.p,{children:`Комплексная асинхронная функция для инициализации приложения на стороне сервера. Она настраивает всё необходимое для SSR: заголовки, хранилища, API, маршрутизацию и выполняет рендеринг в HTML.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Основные этапы:`})}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Инициализация заголовков, хранилищ и cookie.`}),`
`,c.jsx(n.li,{children:`Настройка API-клиента и функциональных плагинов.`}),`
`,c.jsx(n.li,{children:`Синхронизация роутера с текущим URL.`}),`
`,c.jsx(n.li,{children:`Рендеринг приложения в строку.`}),`
`,c.jsx(n.li,{children:`Подстановка данных (язык, мета, скрипты, контент) в HTML-шаблон.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
Объект с отрендеренным телом страницы, метаданными и заголовками.`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — конфигурация для API-клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — конфигурация для сервиса переводов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — суффикс, который будет добавляться ко всем заголовкам страниц.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — конфигурация для сервиса управления иконками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — экземпляр Vue Router.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — список причин ошибок для центра ошибок.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateServerApp } from '@dxtmisha/nitro-basic'

const data = await uiCreateServerApp(app, request, router, options, action, context, htmlTemplate)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};