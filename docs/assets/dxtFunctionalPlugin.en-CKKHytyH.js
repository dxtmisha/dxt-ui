import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/dxtFunctionalPlugin - Unified Initialization`}),`
`,c.jsx(n.h1,{id:`dxtfunctionalplugin`,children:c.jsx(n.code,{children:`dxtFunctionalPlugin`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` is a Vue 3 plugin designed to centralize the configuration and initialization of all functional services (`,c.jsx(n.code,{children:`Api`}),`, `,c.jsx(n.code,{children:`Translate`}),`, `,c.jsx(n.code,{children:`Icons`}),`, `,c.jsx(n.code,{children:`Meta`}),`) in your application. It ensures that global singletons are properly set up before the app is mounted.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`app: App`}),` — The Vue application instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: FunctionalPluginOptions`}),` — Configuration object for functional services.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Plugin<[options?: FunctionalPluginOptions]>`}),` — A Vue plugin object that integrates core functional logic into the application.`]}),`
`,c.jsx(n.h2,{id:`installation`,children:`Installation`}),`
`,c.jsxs(n.p,{children:[`Add the plugin to your Vue application in `,c.jsx(n.code,{children:`main.ts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { dxtFunctionalPlugin } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(dxtFunctionalPlugin, {
  api: { urlRoot: 'https://api.example.com' },
  metaSuffix: ' | My Portal',
  router
})

app.mount('#app')
`})}),`
`,c.jsx(n.h2,{id:`initialization-flow`,children:`Initialization Flow`}),`
`,c.jsx(n.p,{children:`When the plugin is installed, it performs the following steps in order:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Api`}),`: Calls `,c.jsx(n.code,{children:`Api.setConfig()`}),` with the provided `,c.jsx(n.code,{children:`ApiConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Translate`}),`: Calls `,c.jsx(n.code,{children:`Translate.setConfig()`}),` with the provided `,c.jsx(n.code,{children:`TranslateConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Geo`}),`: Configures the default geographical location via `,c.jsx(n.code,{children:`GeoRef.setValueDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Icons`}),`: Calls `,c.jsx(n.code,{children:`Icons.setConfig()`}),` with `,c.jsx(n.code,{children:`IconsConfig`}),` and `,c.jsx(n.code,{children:`MediaSocial.addIcons()`}),` with `,c.jsx(n.code,{children:`InputSocialIcons`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Meta`}),`: Configures the default title suffix via `,c.jsx(n.code,{children:`useMeta().setSuffix()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Router`}),`: Registers the router instance in `,c.jsx(n.code,{children:`RouterItemRef`}),`, making it accessible globally.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ErrorCenter`}),`: Configures error causes (`,c.jsx(n.code,{children:`ErrorCenter.addList()`}),`), handlers (`,c.jsx(n.code,{children:`ErrorCenter.addHandlerList()`}),`), and callbacks (`,c.jsx(n.code,{children:`ErrorCenter.addCallback()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ComponentStorage`}),`: Registers the provided list of Vue components with default properties via `,c.jsx(n.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`executeUseGlobalInit`}),`: Triggers the batch initialization of all global singletons defined using `,c.jsx(n.code,{children:`executeUseGlobal`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.p,{children:`The plugin uses the following interfaces for configuration:`}),`
`,c.jsx(n.h3,{id:`functionalpluginoptions`,children:c.jsx(n.code,{children:`FunctionalPluginOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`api?: ApiConfig`}),` — Configuration for the global `,c.jsx(n.code,{children:`Api`}),` instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`translate?: TranslateConfig`}),` — Configuration for the global `,c.jsx(n.code,{children:`Translate`}),` service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location?: string | (() => string)`}),` — Default geographical location or language code for `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icons?: IconsConfig`}),` — Configuration for the global `,c.jsx(n.code,{children:`Icons`}),` registry.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`iconsSocial?: InputSocialIcons`}),` — Social icons configuration for `,c.jsx(n.code,{children:`MediaSocial`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metaSuffix?: string`}),` — A string that will be appended to all page titles set via `,c.jsx(n.code,{children:`useMeta()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`router?: Router`}),` — The Vue Router instance. If omitted, the plugin will attempt to extract it from `,c.jsx(n.code,{children:`app.config.globalProperties.$router`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCauses?: ErrorCenterCauseList`}),` — Predefined list of error causes for `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorHandlers?: ErrorCenterHandlerList`}),` — List of error handlers for `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCallbacks?: readonly ErrorCenterHandlerCallback[]`}),` — Global error callback functions for `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`components?: ComponentStorageList`}),` — List of Vue components for registration in `,c.jsx(n.code,{children:`ComponentStorage`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`apiconfig`,children:c.jsx(n.code,{children:`ApiConfig`})}),`
`,c.jsx(n.p,{children:`Interface for API service configuration:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`urlRoot?: string`}),` — Base URL for API requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Default headers for all API requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`requestDefault?: Record<string, any>`}),` — Default request data to be sent with every request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`preparation?: (apiFetch: ApiFetch) => Promise<void>`}),` — Hook called before every request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end: (query: Response, apiFetch: ApiFetch) => Promise<ApiPreparationEnd>`}),` — Hook called after every request.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`translateconfig`,children:c.jsx(n.code,{children:`TranslateConfig`})}),`
`,c.jsx(n.p,{children:`Interface for translation service configuration:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — URL to the translation data script.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName?: string`}),` — Key name in the local storage or state for translations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readApi?: boolean`}),` — Whether to read translations from the API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`iconsconfig`,children:c.jsx(n.code,{children:`IconsConfig`})}),`
`,c.jsx(n.p,{children:`Interface for icon registry configuration:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Base URL for retrieving icon assets.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list?: Record<string, IconsItem>`}),` — Object mapping icon names to their SVG content or loader.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};