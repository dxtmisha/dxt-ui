import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/uiCreateApp - Create Vue App`}),`
`,c.jsx(t.h1,{id:`uicreateapp`,children:c.jsx(t.code,{children:`uiCreateApp`})}),`
`,c.jsx(t.p,{children:`Creates a Vue SSR application instance from a root component and initializes core plugins, including the router. If a ready-made router is not passed in the options, the function can create one automatically based on the provided routes.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appComponent: A`}),` — The root component of the application.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: NitroAppOptions`}),` — Application configuration options.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
An object containing the `,c.jsx(t.code,{children:`app`}),` instance, `,c.jsx(t.code,{children:`router`}),`, and `,c.jsx(t.code,{children:`options`}),`.`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`appRouter?: object`}),` — Router configuration:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`routes: RouteRecordRaw[]`}),` — list of route records.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: RouterOptions`}),` — router creation options.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base?: string`}),` — base path for the router.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`api?: ApiConfig`}),` — configuration for the API client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`translate?: TranslateConfig`}),` — configuration for the translation service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metaSuffix?: string`}),` — suffix to be appended to all page titles.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icons?: IconsConfig`}),` — configuration for the icon management service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`router?: Router`}),` — Vue Router instance (if already created).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — error causes list for the error center.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — additional Vue plugins registered via `,c.jsx(t.code,{children:`app.use(...)`}),` (either a `,c.jsx(t.code,{children:`Plugin`}),` directly or a `,c.jsx(t.code,{children:`{ plugin, options }`}),` object).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`teleportBody?: string`}),` — body selector for teleporting (defaults to `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — optional callback invoked after router, plugins, and `,c.jsx(t.code,{children:`teleportBody`}),` setup.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
import App from './App.vue'

const { app, router } = uiCreateApp(App, {
  appRouter: {
    routes: [
      { path: '/', component: () => import('./Home.vue') }
    ]
  },
  plugins: [
    { plugin: myPlugin, options: { enabled: true } }
  ]
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};