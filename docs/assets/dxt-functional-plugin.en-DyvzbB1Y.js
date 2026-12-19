import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/1. Plugin Initialization`}),`
`,c.jsx(n.h1,{id:`unified-plugin-initialization-dxtfunctionalplugin`,children:`Unified Plugin Initialization (dxtFunctionalPlugin)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` is a Vue 3 plugin that handles all the routine work of centrally configuring and batch-initializing the core services (`,c.jsx(n.code,{children:`Api`}),`, `,c.jsx(n.code,{children:`Translate`}),`, `,c.jsx(n.code,{children:`Icons`}),`, `,c.jsx(n.code,{children:`Meta`}),`) in your application.`]}),`
`,c.jsx(n.p,{children:`Instead of manually importing each service and configuring them separately, you pass a single configuration object at application startup.`}),`
`,c.jsx(n.h2,{id:`quick-start-installation`,children:`Quick Start (Installation)`}),`
`,c.jsxs(n.p,{children:[`In your main application file (`,c.jsx(n.code,{children:`main.ts`}),`), call the `,c.jsx(n.code,{children:`app.use()`}),` method, passing the plugin and your options. `,c.jsxs(n.strong,{children:[`Be sure to do this before mounting the app (`,c.jsx(n.code,{children:`app.mount`}),`).`]})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/main.ts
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
`,c.jsx(n.h2,{id:`what-does-the-plugin-do-under-the-hood`,children:`What Does the Plugin Do Under the Hood?`}),`
`,c.jsxs(n.p,{children:[`When you call `,c.jsx(n.code,{children:`app.use(dxtFunctionalPlugin)`}),`, the following steps occur automatically:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Api`}),` Initialization`]}),`: Sets the base URL, default headers, and interception logic (hooks) via `,c.jsx(n.code,{children:`Api.setConfig()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Translate`}),` Initialization`]}),`: Applies the configuration for localization and text loading.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Icons`}),` Initialization`]}),`: Configures the global SVG icon registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`Meta`}),` Initialization`]}),`: Automatically sets the browser tab suffix (via `,c.jsx(n.code,{children:`useMeta().setSuffix()`}),`) if provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vue Router Integration`}),`: Globally registers the router object in the library's memory (`,c.jsx(n.code,{children:`RouterItemRef`}),`), allowing other functional services to use navigation even outside Vue components.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` Setup`]}),`: Configures predefined error causes (`,c.jsx(n.code,{children:`ErrorCenter.addList`}),`) and registers global error handlers (`,c.jsx(n.code,{children:`ErrorCenter.addHandlerList`}),`) in the central error registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ComponentStorage`}),` Registration`]}),`: Registers the passed `,c.jsx(n.code,{children:`components`}),` list with default properties via `,c.jsx(n.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`executeUseGlobalInit()`}),` Execution`]}),`: Automatically triggers the initialization of absolutely all global singletons created via `,c.jsx(n.code,{children:`executeUseGlobal`}),`. You no longer need to call it manually!`]}),`
`]}),`
`,c.jsx(n.h2,{id:`service-configuration`,children:`Service Configuration`}),`
`,c.jsxs(n.p,{children:[`In `,c.jsx(n.code,{children:`FunctionalPluginOptions`}),`, you only specify the services you actually need. For example, if your project does not use translations (`,c.jsx(n.code,{children:`Translate`}),`), you simply omit that key from the options object.`]}),`
`,c.jsx(n.h3,{id:`advanced-api-configuration-example`,children:`Advanced API Configuration Example:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options: FunctionalPluginOptions = {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};