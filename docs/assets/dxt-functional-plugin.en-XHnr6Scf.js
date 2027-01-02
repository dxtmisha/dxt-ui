import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/1. Plugin Initialization`}),`
`,c.jsx(t.h1,{id:`unified-plugin-initialization-dxtfunctionalplugin`,children:`Unified Plugin Initialization (dxtFunctionalPlugin)`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`dxtFunctionalPlugin`}),` is a Vue 3 plugin that handles all the routine work of centrally configuring and batch-initializing the core services (`,c.jsx(t.code,{children:`Api`}),`, `,c.jsx(t.code,{children:`Translate`}),`, `,c.jsx(t.code,{children:`Icons`}),`, `,c.jsx(t.code,{children:`Meta`}),`) in your application.`]}),`
`,c.jsx(t.p,{children:`Instead of manually importing each service and configuring them separately, you pass a single configuration object at application startup.`}),`
`,c.jsx(t.h2,{id:`quick-start-installation`,children:`Quick Start (Installation)`}),`
`,c.jsxs(t.p,{children:[`In your main application file (`,c.jsx(t.code,{children:`main.ts`}),`), call the `,c.jsx(t.code,{children:`app.use()`}),` method, passing the plugin and your options. `,c.jsxs(t.strong,{children:[`Be sure to do this before mounting the app (`,c.jsx(t.code,{children:`app.mount`}),`).`]})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { dxtFunctionalPlugin, type FunctionalPluginOptions } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Prepare configuration
const functionalOptions: FunctionalPluginOptions = {
  // API client configuration (base URL)
  api: { urlRoot: 'https://api.example.com' },
  // Suffix to be appended to all page <title>
  metaSuffix: ' | My App',
  // Pass the router so services can access navigation
  router,
  // Error causes for error center
  errorCauses: [
    { code: 'access_denied', message: 'Access denied' }
  ],
  // Error handlers
  errorHandlers: [
    {
      group: 'auth',
      handlers: [
        (cause) => console.error('Auth error:', cause.message)
      ]
    }
  ]
}

// Use functional plugin
app.use(dxtFunctionalPlugin, functionalOptions)

app.mount('#app')
`})}),`
`,c.jsx(t.h2,{id:`what-does-the-plugin-do-under-the-hood`,children:`What Does the Plugin Do Under the Hood?`}),`
`,c.jsxs(t.p,{children:[`When you call `,c.jsx(t.code,{children:`app.use(dxtFunctionalPlugin)`}),`, the following steps occur automatically:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Api`}),` Initialization`]}),`: Sets the base URL, default headers, and interception logic (hooks) via `,c.jsx(t.code,{children:`Api.setConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Translate`}),` Initialization`]}),`: Applies the configuration for localization and text loading.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Icons`}),` Initialization`]}),`: Configures the global SVG icon registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`Meta`}),` Initialization`]}),`: Automatically sets the browser tab suffix (via `,c.jsx(t.code,{children:`useMeta().setSuffix()`}),`) if provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Vue Router Integration`}),`: Globally registers the router object in the library's memory (`,c.jsx(t.code,{children:`RouterItemRef`}),`), allowing other functional services to use navigation even outside Vue components.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` Setup`]}),`: Configures predefined error causes (`,c.jsx(t.code,{children:`ErrorCenter.addList`}),`) and registers global error handlers (`,c.jsx(t.code,{children:`ErrorCenter.addHandlerList`}),`) in the central error registry.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ComponentStorage`}),` Registration`]}),`: Registers the passed `,c.jsx(t.code,{children:`components`}),` list with default properties via `,c.jsx(t.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`executeUseGlobalInit()`}),` Execution`]}),`: Automatically triggers the initialization of absolutely all global singletons created via `,c.jsx(t.code,{children:`executeUseGlobal`}),`. You no longer need to call it manually!`]}),`
`]}),`
`,c.jsx(t.h2,{id:`service-configuration`,children:`Service Configuration`}),`
`,c.jsxs(t.p,{children:[`In `,c.jsx(t.code,{children:`FunctionalPluginOptions`}),`, you only specify the services you actually need. For example, if your project does not use translations (`,c.jsx(t.code,{children:`Translate`}),`), you simply omit that key from the options object.`]}),`
`,c.jsx(t.h3,{id:`advanced-api-configuration-example`,children:`Advanced API Configuration Example:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const options: FunctionalPluginOptions = {
  api: {
    urlRoot: 'https://api.my-crm.com',
    headers: {
      'Content-Type': 'application/json'
    },
    // Hook called BEFORE every request (e.g., adding an auth token)
    preparation: async (fetchObj) => {
      fetchObj.request.headers['Authorization'] = \`Bearer \${myToken}\`
    },
    // Hook called AFTER every request (e.g., global error handling)
    end: async (response, fetchObj) => {
      if (response.status === 401) {
        // Log the user out
      }
      return undefined
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};