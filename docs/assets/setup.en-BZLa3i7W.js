import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/1. Project Setup`}),`
`,c.jsx(n.h1,{id:`project-setup`,children:`Project Setup`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` library is designed to work in conjunction with Nitro and Vue 3. It ensures a smooth transition between server-side and client-side rendering. Below is a step-by-step guide for integrating the library into your project.`]}),`
`,c.jsx(n.h2,{id:`1-install-dependencies`,children:`1. Install Dependencies`}),`
`,c.jsx(n.p,{children:`Install the necessary packages. In addition to the library itself, you will need Vue 3 and Vue Router:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/nitro-basic vue vue-router
`})}),`
`,c.jsx(n.h2,{id:`2-nitro-plugin-initialization`,children:`2. Nitro Plugin Initialization`}),`
`,c.jsx(n.p,{children:`For basic server environment setup (e.g., API caching), you need to register a Nitro plugin.`}),`
`,c.jsxs(n.p,{children:[`Create the `,c.jsx(n.code,{children:`server/plugins/ui.ts`}),` file:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { definePlugin } from 'nitro'
import { initPluginBasic } from '@dxtmisha/nitro-basic/plugin'

export default definePlugin((nitroApp) => {
  initPluginBasic(nitroApp)
})
`})}),`
`,c.jsx(n.h2,{id:`3-create-application-factory-maints`,children:`3. Create Application Factory (main.ts)`}),`
`,c.jsx(n.p,{children:`Create a shared file for Vue application initialization that will be used on both server and client.`}),`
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
`,c.jsx(n.h2,{id:`4-configure-client-entry-point`,children:`4. Configure Client Entry Point`}),`
`,c.jsx(n.p,{children:`On the client, you need to prepare the identifier generator and mount the application.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/entry-client.ts
import { uiBootstrapClient, uiCreateClientApp } from '@dxtmisha/nitro-basic/client'
import { createApp } from './main'

const { app, router, options } = createApp()

// ID initialization for hydration
uiBootstrapClient()

// Mount the application
uiCreateClientApp(app, '#app', router, options)
`})}),`
`,c.jsx(n.h2,{id:`5-configure-server-entry-point`,children:`5. Configure Server Entry Point`}),`
`,c.jsx(n.p,{children:`The server entry point is responsible for initializing storages, headers, and HTML rendering.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/entry-server.ts
import { uiBootstrapServer, uiCreateServerApp } from '@dxtmisha/nitro-basic'
import { createApp } from './main'
import template from './templates/main.html?raw' // HTML template

// Global server initialization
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
`,c.jsx(n.h2,{id:`6-html-template`,children:`6. HTML Template`}),`
`,c.jsxs(n.p,{children:[`For SSR to work correctly, the library uses a placeholder system in the HTML template. The `,c.jsx(n.code,{children:`uiCreateServerApp`}),` function automatically replaces them with up-to-date data.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Available markers:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-lang-->`}),` — user language code (e.g., `,c.jsx(n.code,{children:`en`}),`). Used in `,c.jsx(n.code,{children:`<html lang="...">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-title-->`}),` — page title from `,c.jsx(n.code,{children:`MetaStatic`}),`. Injected into `,c.jsx(n.code,{children:`<title>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-meta-->`}),` — block of meta tags (OG, Twitter, etc.) from `,c.jsx(n.code,{children:`MetaStatic`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-outlet-->`}),` — rendered HTML of your application. Usually inside `,c.jsx(n.code,{children:`<div id="app">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-teleports-->`}),` — content from Vue Teleports.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`<!--ssr-scriptsJson-->`}),` — `,c.jsx(n.strong,{children:`Critically important marker`}),`. Contains JSON with hydration data (`,c.jsx(n.code,{children:`ServerStorage`}),`, API cache). Must be placed before the closing `,c.jsx(n.code,{children:`</body>`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Example `,c.jsx(n.code,{children:`main.html`}),`:`]}),`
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
`,c.jsxs(n.p,{children:[`Without the `,c.jsx(n.code,{children:`<!--ssr-scriptsJson-->`}),` marker, data received on the server will not be transferred to the client, leading to hydration errors and redundant API requests.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};