import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/nitro-basic/Functions/uiCreateClientApp - Client App Bootstrap`}),`
`,c.jsx(n.h1,{id:`uicreateclientapp`,children:c.jsx(n.code,{children:`uiCreateClientApp`})}),`
`,c.jsx(n.p,{children:`Finalizes the initialization and mounts the Vue application into the DOM on the client side. It connects functional plugins, waits for the router to be ready to prevent hydration mismatches, and performs additional actions before mounting.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App<T>`}),` — The Vue application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rootContainer: string | T`}),` (default `,c.jsx(n.code,{children:`'#app'`}),`) — Selector or element for mounting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router: Router`}),` — The Vue Router instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: NitroAppOptions`}),` — Configuration options.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`action?: (app: App<T>) => Promise<void> | void`}),` — Additional action before mounting.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`nitroappoptions`,children:`NitroAppOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — configuration for the API client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — configuration for the translation service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — suffix to be appended to all page titles.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — configuration for the icon management service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — Vue Router instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — error causes list for the error center.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { uiCreateClientApp } from '@dxtmisha/nitro-basic'

await uiCreateClientApp(app, '#app', router, options)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};