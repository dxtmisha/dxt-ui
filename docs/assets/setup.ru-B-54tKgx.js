import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/1. Подготовка проекта`}),`
`,c.jsx(n.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsxs(n.p,{children:[`Библиотека `,c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` спроектирована для работы в связке с Nitro и Vue 3. Она обеспечивает плавный переход между серверным и клиентским рендерингом. Ниже приведено пошаговое руководство по интеграции библиотеки в ваш проект.`]}),`
`,c.jsx(n.h2,{id:`1-установка-зависимостей`,children:`1. Установка зависимостей`}),`
`,c.jsx(n.p,{children:`Установите необходимые пакеты. Помимо самой библиотеки, вам потребуются Vue 3 и Vue Router:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/nitro-basic vue vue-router
`})}),`
`,c.jsx(n.h2,{id:`2-инициализация-плагина-nitro`,children:`2. Инициализация плагина Nitro`}),`
`,c.jsx(n.p,{children:`Для базовой настройки серверной среды (например, кэширования API) необходимо зарегистрировать плагин Nitro.`}),`
`,c.jsxs(n.p,{children:[`Создайте файл `,c.jsx(n.code,{children:`server/plugins/ui.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin((nitroApp) => {
  initPluginBasic(nitroApp)
})
`})}),`
`,c.jsx(n.h2,{id:`3-создание-фабрики-приложения-maints`,children:`3. Создание фабрики приложения (main.ts)`}),`
`,c.jsx(n.p,{children:`Создайте общий файл для инициализации Vue-приложения, который будет использоваться и на сервере, и на клиенте.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/main.ts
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
`,c.jsx(n.h2,{id:`4-настройка-клиентской-точки-входа`,children:`4. Настройка клиентской точки входа`}),`
`,c.jsx(n.p,{children:`На клиенте необходимо подготовить генератор идентификаторов и примонтировать приложение.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/entry-client.ts
import { uiBootstrapClient, uiCreateClientApp } from '@dxtmisha/nitro-basic/client'
import { createApp } from './main'

const { app, router, options } = createApp()

// Инициализация ID для гидратации
uiBootstrapClient()

// Монтирование приложения
uiCreateClientApp(app, '#app', router, options)
`})}),`
`,c.jsx(n.h2,{id:`5-настройка-серверной-точки-входа`,children:`5. Настройка серверной точки входа`}),`
`,c.jsx(n.p,{children:`Серверная точка входа отвечает за инициализацию хранилищ, заголовков и рендеринг HTML.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/entry-server.ts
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
`,c.jsx(n.h2,{id:`6-html-шаблон`,children:`6. HTML Шаблон`}),`
`,c.jsxs(n.p,{children:[`Для корректной работы SSR библиотека использует систему плейсхолдеров в HTML-шаблоне. Функция `,c.jsx(n.code,{children:`uiCreateServerApp`}),` автоматически заменяет их актуальными данными.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Доступные метки:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-lang-->`}),` — языковой код пользователя (например, `,c.jsx(n.code,{children:`ru`}),`). Используется в `,c.jsx(n.code,{children:`<html lang="...">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-title-->`}),` — заголовок страницы из `,c.jsx(n.code,{children:`MetaStatic`}),`. Подставляется в `,c.jsx(n.code,{children:`<title>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-meta-->`}),` — блок мета-тегов (OG, Twitter и др.) из `,c.jsx(n.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-outlet-->`}),` — отрендеренный HTML вашего приложения. Обычно внутри `,c.jsx(n.code,{children:`<div id="app">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-teleports-->`}),` — содержимое Vue Teleports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-scriptsJson-->`}),` — `,c.jsx(n.strong,{children:`Критически важная метка`}),`. Содержит JSON с данными для гидратации (`,c.jsx(n.code,{children:`ServerStorage`}),`, кэш API). Должна быть размещена перед закрывающим `,c.jsx(n.code,{children:`</body>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Пример `,c.jsx(n.code,{children:`main.html`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<!DOCTYPE html>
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
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[`Без метки `,c.jsx(n.code,{children:`<!--ssr-scriptsJson-->`}),` данные, полученные на сервере, не будут переданы на клиент, что приведет к ошибкам гидратации и повторным запросам к API.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};