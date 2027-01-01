import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/1. Подготовка проекта`}),`
`,c.jsx(t.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsxs(t.p,{children:[`Библиотека `,c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` спроектирована для работы в связке с Nitro и Vue 3. Она обеспечивает плавный переход между серверным и клиентским рендерингом. Ниже приведено пошаговое руководство по интеграции библиотеки в ваш проект.`]}),`
`,c.jsx(t.h2,{id:`1-установка-зависимостей`,children:`1. Установка зависимостей`}),`
`,c.jsx(t.p,{children:`Установите необходимые пакеты. Помимо самой библиотеки, вам потребуются Vue 3 и Vue Router:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/nitro-basic vue vue-router
`})}),`
`,c.jsx(t.h2,{id:`2-инициализация-плагина-nitro`,children:`2. Инициализация плагина Nitro`}),`
`,c.jsx(t.p,{children:`Для базовой настройки серверной среды (например, кэширования API) необходимо зарегистрировать плагин Nitro.`}),`
`,c.jsxs(t.p,{children:[`Создайте файл `,c.jsx(t.code,{children:`server/plugins/ui.ts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin((nitroApp) => {
  initPluginBasic(nitroApp)
})
`})}),`
`,c.jsx(t.h2,{id:`3-создание-фабрики-приложения-maints`,children:`3. Создание фабрики приложения (main.ts)`}),`
`,c.jsx(t.p,{children:`Создайте общий файл для инициализации Vue-приложения, который будет использоваться и на сервере, и на клиенте.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { uiCreateApp } from '@dxtmisha/nitro-basic/client'
import App from './App.vue'
import { routes } from './router'

export function createApp() {
  return uiCreateApp(App, {
    appRouter: {
      routes
    }
  })
}
`})}),`
`,c.jsx(t.h2,{id:`4-настройка-клиентской-точки-входа`,children:`4. Настройка клиентской точки входа`}),`
`,c.jsx(t.p,{children:`На клиенте необходимо подготовить генератор идентификаторов и примонтировать приложение.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/entry-client.ts
import { uiBootstrapClient, uiCreateClientApp } from '@dxtmisha/nitro-basic/client'
import { createApp } from './main'

const { app, router, options } = createApp()

// Инициализация ID для гидратации
uiBootstrapClient()

// Монтирование приложения
uiCreateClientApp(app, '#app', router, options)
`})}),`
`,c.jsx(t.h2,{id:`5-настройка-серверной-точки-входа`,children:`5. Настройка серверной точки входа`}),`
`,c.jsx(t.p,{children:`Серверная точка входа отвечает за инициализацию хранилищ, заголовков и рендеринг HTML.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/entry-server.ts
import { uiBootstrapServer, uiCreateServerApp } from '@dxtmisha/nitro-basic'
import { createApp } from './main'
import template from './templates/main.html?raw' // HTML шаблон

// Глобальная инициализация сервера
uiBootstrapServer()

export default {
  async fetch(request: Request) {
    const { app, router, options } = createApp()

    const { headers, body } = await uiCreateServerApp(
      app,
      request,
      router,
      options,
      undefined,
      undefined,
      template
    )

    return new Response(body, { headers })
  }
}
`})}),`
`,c.jsx(t.h2,{id:`6-html-шаблон`,children:`6. HTML Шаблон`}),`
`,c.jsxs(t.p,{children:[`Для корректной работы SSR библиотека использует систему плейсхолдеров в HTML-шаблоне. Функция `,c.jsx(t.code,{children:`uiCreateServerApp`}),` автоматически заменяет их актуальными данными.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Доступные метки:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-lang-->`}),` — языковой код пользователя (например, `,c.jsx(t.code,{children:`ru`}),`). Используется в `,c.jsx(t.code,{children:`<html lang="...">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-title-->`}),` — заголовок страницы из `,c.jsx(t.code,{children:`MetaStatic`}),`. Подставляется в `,c.jsx(t.code,{children:`<title>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-meta-->`}),` — блок мета-тегов (OG, Twitter и др.) из `,c.jsx(t.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-outlet-->`}),` — отрендеренный HTML вашего приложения. Обычно внутри `,c.jsx(t.code,{children:`<div id="app">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-teleports-->`}),` — содержимое Vue Teleports.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`<!--ssr-scriptsJson-->`}),` — `,c.jsx(t.strong,{children:`Критически важная метка`}),`. Содержит JSON с данными для гидратации (`,c.jsx(t.code,{children:`ServerStorage`}),`, кэш API). Должна быть размещена перед закрывающим `,c.jsx(t.code,{children:`</body>`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Пример `,c.jsx(t.code,{children:`main.html`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<!DOCTYPE html>
<html lang="<!--ssr-lang-->">
<head>
    <meta charset="UTF-8">
    <!--ssr-meta-->
    <title><!--ssr-title--></title>
</head>
<body>
    <div id="app"><!--ssr-outlet--></div>
    
    <div id="teleports"><!--ssr-teleports--></div>
    <!--ssr-scriptsJson-->

    <script type="module" src="/src/entry-client.ts"><\/script>
</body>
</html>
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Без метки `,c.jsx(t.code,{children:`<!--ssr-scriptsJson-->`}),` данные, полученные на сервере, не будут переданы на клиент, что приведет к ошибкам гидратации и повторным запросам к API.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};