import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/3. Managed Singletons`}),`
`,c.jsx(t.h1,{id:`managed-singletons-executeuse`,children:`Managed Singletons (executeUse)`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.strong,{children:`executeUse`}),` function is an advanced factory for creating managed singletons within the `,c.jsx(t.strong,{children:`Vue 3`}),` ecosystem. It solves the problem of initializing and reusing reactive states, global services (like meta tags), or component logic by providing flexible control over the execution context (global, local, or via `,c.jsx(t.code,{children:`provide/inject`}),`).`]}),`
`,c.jsx(t.h2,{id:`execution-modes`,children:`Execution Modes`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`executeUse`}),` supports three initialization modes (`,c.jsx(t.code,{children:`ExecuteUseType`}),` enum), each designed for specific architectural tasks:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`global`}),` (`,c.jsx(t.code,{children:`executeUseGlobal`}),`) — a single instance for the entire application. Ideal for creating services that live outside any specific component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`provide`}),` (`,c.jsx(t.code,{children:`executeUseProvide`}),`) — shares state down the component tree using Vue's `,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),`. Guarantees that child components will receive the exact same instance from their closest provider parent.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`local`}),` (`,c.jsx(t.code,{children:`executeUseLocal`}),`) — a single instance within a closure, isolated inside its own `,c.jsx(t.code,{children:`effectScope`}),`.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`differences-between-global-and-local`,children:[`Differences between `,c.jsx(t.code,{children:`global`}),` and `,c.jsx(t.code,{children:`local`})]}),`
`,c.jsxs(t.p,{children:[`The main architectural difference between the `,c.jsx(t.code,{children:`global`}),` and `,c.jsx(t.code,{children:`local`}),` modes lies in the `,c.jsx(t.strong,{children:`initialization timing`}),` (exactly when the instance is created):`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`global`}),` (Eager/Mass Initialization):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`All callbacks wrapped in `,c.jsx(t.code,{children:`global`}),` are collected in a global array. They are `,c.jsx(t.strong,{children:`immediately executed all together`}),` when the `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` function is called at the application's entry point (e.g., in `,c.jsx(t.code,{children:`main.ts`}),` or during SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Use Case:`}),` Mission-critical services (Settings, Meta Tags, Locales, User Sessions) that must be fully ready to work `,c.jsx(t.em,{children:`before`}),` the first component renders, or services that must be centrally recreated on app reset.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`local`}),` (Lazy Initialization):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The instance is created `,c.jsx(t.strong,{children:`only at the exact moment of the first call`}),` inside a component or service. Importantly, because the initialization is wrapped in a global `,c.jsx(t.code,{children:`effectScope`}),`, this singleton—just like the global one—will "live forever" and won't be destroyed even when the calling component unmounts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Use Case:`}),` Heavy or context-specific services (e.g., complex filtering, an isolated websocket chat, heavy analytics trackers) that:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Might not be needed during the current user session.`}),`
`,c.jsx(t.li,{children:`Should only be initialized exactly when the user reaches the relevant section of the application.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-global-service-example`,children:`Usage (Global Service Example)`}),`
`,c.jsx(t.p,{children:`The most common scenario is creating a global store or service (for example, to manage SEO meta tags).`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// 1. Defining the singleton
const item = executeUseGlobal(() => {
  const title = ref('My Title')
  
  const updateTitle = (newTitle: string) => {
    title.value = newTitle
  }

  return { title, updateTitle }
})

// 2. Exporting a composable function (following Vue conventions)
export const useMeta = () => item()
`})}),`
`,c.jsx(t.p,{children:`Inside any Vue component:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useMeta } from './useMeta'

const { title, updateTitle } = useMeta() // title will be shared across all calls
`})}),`
`,c.jsx(t.h2,{id:`provide--inject-usage`,children:`Provide / Inject Usage`}),`
`,c.jsxs(t.p,{children:[`If you need the state to live only within a specific component tree (like a complex form and its internal fields), use `,c.jsx(t.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'

const useFormState = executeUseProvide((initialData: any) => {
  // ... reactive state initialization logic
  return { /* ... */ }
})
`})}),`
`,c.jsxs(t.p,{children:[`Upon the first call to `,c.jsx(t.code,{children:`useFormState(data)`}),` in a parent component, the state is initialized and provided downwards (via `,c.jsx(t.code,{children:`provide`}),`). Any child component that then calls `,c.jsx(t.code,{children:`useFormState()`}),` will receive this very instance via `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.h2,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`executeUse`}),` functions wrap the result of your factory and augment it with special lifecycle management methods (depending on the chosen mode).`]}),`
`,c.jsx(t.h3,{id:`the-init-method`,children:`The init() method`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`init()`}),` method is simply a stub that returns the object itself. It is used exclusively to explicitly highlight the initial call of the composable within a component's code.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Explicitly defining the entry point
service.init()
`})}),`
`,c.jsx(t.h3,{id:`reset-and-reinitialization`,children:`Reset and Reinitialization`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMeta()

// Resets the cached instance (available for local and global modes).
// On the next composable call, a fresh instance will be created.
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(t.p,{children:[`Additionally, for global singletons, the `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` function is available, which forcefully invokes all registered global `,c.jsx(t.code,{children:`callback`}),` methods (useful for SSR initialization or full application state resets).`]}),`
`,c.jsxs(t.p,{children:[`If your application uses the `,c.jsx(t.code,{children:`dxtFunctionalPlugin`}),`, you `,c.jsx(t.strong,{children:`do not need`}),` to call `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` manually at startup — the plugin handles it automatically under the hood.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};