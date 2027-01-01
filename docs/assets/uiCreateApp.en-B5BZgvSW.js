import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/nitro-basic/Functions/uiCreateApp - Create Vue App`}),`
`,c.jsx(n.h1,{id:`uicreateapp`,children:c.jsx(n.code,{children:`uiCreateApp`})}),`
`,c.jsx(n.p,{children:`Creates a Vue SSR application instance from a root component and initializes core plugins, including the router. If a ready-made router is not passed in the options, the function can create one automatically based on the provided routes.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appComponent: A`}),` — The root component of the application.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppOptions`}),` — Application configuration options.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
An object containing the `,c.jsx(n.code,{children:`app`}),` instance, `,c.jsx(n.code,{children:`router`}),`, and `,c.jsx(n.code,{children:`options`}),`.`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`appRouter?: object`}),` — Router configuration:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`routes: RouteRecordRaw[]`}),` — list of route records.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: RouterOptions`}),` — router creation options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base?: string`}),` — base path for the router.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — configuration for the API client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — configuration for the translation service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — suffix to be appended to all page titles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — configuration for the icon management service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — Vue Router instance (if already created).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — error causes list for the error center.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`plugins?: readonly NitroAppPluginItem[]`}),` — additional Vue plugins registered via `,c.jsx(n.code,{children:`app.use(...)`}),` (either a `,c.jsx(n.code,{children:`Plugin`}),` directly or a `,c.jsx(n.code,{children:`{ plugin, options }`}),` object).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`teleportBody?: string`}),` — body selector for teleporting (defaults to `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init?: (app: App<Element>, router: Router | undefined) => void`}),` — optional callback invoked after router, plugins, and `,c.jsx(n.code,{children:`teleportBody`}),` setup.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateApp } from '@dxtmisha/nitro-basic'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};