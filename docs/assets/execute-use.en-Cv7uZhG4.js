import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/3. Managed Singletons`}),`
`,c.jsx(n.h1,{id:`managed-singletons-executeuse`,children:`Managed Singletons (executeUse)`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.strong,{children:`executeUse`}),` function is an advanced factory for creating managed singletons within the `,c.jsx(n.strong,{children:`Vue 3`}),` ecosystem. It solves the problem of initializing and reusing reactive states, global services (like meta tags), or component logic by providing flexible control over the execution context (global, local, or via `,c.jsx(n.code,{children:`provide/inject`}),`).`]}),`
`,c.jsx(n.h2,{id:`execution-modes`,children:`Execution Modes`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`executeUse`}),` supports three initialization modes (`,c.jsx(n.code,{children:`ExecuteUseType`}),` enum), each designed for specific architectural tasks:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`global`}),` (`,c.jsx(n.code,{children:`executeUseGlobal`}),`) — a single instance for the entire application. Ideal for creating services that live outside any specific component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`provide`}),` (`,c.jsx(n.code,{children:`executeUseProvide`}),`) — shares state down the component tree using Vue's `,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),`. Guarantees that child components will receive the exact same instance from their closest provider parent.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`local`}),` (`,c.jsx(n.code,{children:`executeUseLocal`}),`) — a single instance within a closure, isolated inside its own `,c.jsx(n.code,{children:`effectScope`}),`.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`differences-between-global-and-local`,children:[`Differences between `,c.jsx(n.code,{children:`global`}),` and `,c.jsx(n.code,{children:`local`})]}),`
`,c.jsxs(n.p,{children:[`The main architectural difference between the `,c.jsx(n.code,{children:`global`}),` and `,c.jsx(n.code,{children:`local`}),` modes lies in the `,c.jsx(n.strong,{children:`initialization timing`}),` (exactly when the instance is created):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`global`}),` (Eager/Mass Initialization):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`All callbacks wrapped in `,c.jsx(n.code,{children:`global`}),` are collected in a global array. They are `,c.jsx(n.strong,{children:`immediately executed all together`}),` when the `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` function is called at the application's entry point (e.g., in `,c.jsx(n.code,{children:`main.ts`}),` or during SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Use Case:`}),` Mission-critical services (Settings, Meta Tags, Locales, User Sessions) that must be fully ready to work `,c.jsx(n.em,{children:`before`}),` the first component renders, or services that must be centrally recreated on app reset.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`local`}),` (Lazy Initialization):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The instance is created `,c.jsx(n.strong,{children:`only at the exact moment of the first call`}),` inside a component or service. Importantly, because the initialization is wrapped in a global `,c.jsx(n.code,{children:`effectScope`}),`, this singleton—just like the global one—will "live forever" and won't be destroyed even when the calling component unmounts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Use Case:`}),` Heavy or context-specific services (e.g., complex filtering, an isolated websocket chat, heavy analytics trackers) that:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Might not be needed during the current user session.`}),`
`,c.jsx(n.li,{children:`Should only be initialized exactly when the user reaches the relevant section of the application.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-global-service-example`,children:`Usage (Global Service Example)`}),`
`,c.jsx(n.p,{children:`The most common scenario is creating a global store or service (for example, to manage SEO meta tags).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(n.p,{children:`Inside any Vue component:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useMeta } from './useMeta'

const { title, updateTitle } = useMeta() // title will be shared across all calls
`})}),`
`,c.jsx(n.h2,{id:`provide--inject-usage`,children:`Provide / Inject Usage`}),`
`,c.jsxs(n.p,{children:[`If you need the state to live only within a specific component tree (like a complex form and its internal fields), use `,c.jsx(n.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'

const useFormState = executeUseProvide((initialData: any) => {
  // ... reactive state initialization logic
  return { /* ... */ }
})
`})}),`
`,c.jsxs(n.p,{children:[`Upon the first call to `,c.jsx(n.code,{children:`useFormState(data)`}),` in a parent component, the state is initialized and provided downwards (via `,c.jsx(n.code,{children:`provide`}),`). Any child component that then calls `,c.jsx(n.code,{children:`useFormState()`}),` will receive this very instance via `,c.jsx(n.code,{children:`inject`}),`.`]}),`
`,c.jsx(n.h2,{id:`instance-management`,children:`Instance Management`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`executeUse`}),` functions wrap the result of your factory and augment it with special lifecycle management methods (depending on the chosen mode).`]}),`
`,c.jsx(n.h3,{id:`the-init-method`,children:`The init() method`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`init()`}),` method is simply a stub that returns the object itself. It is used exclusively to explicitly highlight the initial call of the composable within a component's code.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const service = useMeta()

// Explicitly defining the entry point
service.init()
`})}),`
`,c.jsx(n.h3,{id:`reset-and-reinitialization`,children:`Reset and Reinitialization`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const service = useMeta()

// Resets the cached instance (available for local and global modes).
// On the next composable call, a fresh instance will be created.
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(n.p,{children:[`Additionally, for global singletons, the `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` function is available, which forcefully invokes all registered global `,c.jsx(n.code,{children:`callback`}),` methods (useful for SSR initialization or full application state resets).`]}),`
`,c.jsxs(n.p,{children:[`If your application uses the `,c.jsx(n.code,{children:`dxtFunctionalPlugin`}),`, you `,c.jsx(n.strong,{children:`do not need`}),` to call `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` manually at startup — the plugin handles it automatically under the hood.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};