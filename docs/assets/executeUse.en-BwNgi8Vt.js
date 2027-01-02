import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/executeUse - Singleton with lifecycle management`}),`
`,c.jsx(t.h1,{id:`executeuse`,children:c.jsx(t.code,{children:`executeUse`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`executeUse`}),` is a factory that wraps any initializer function and turns its result into a `,c.jsx(t.strong,{children:`managed singleton`}),`. The object is created exactly once, frozen (`,c.jsx(t.code,{children:`Object.freeze`}),`), and reused on every subsequent call. Depending on the selected type, the singleton can be component-scoped, global, or local.`]}),`
`,c.jsx(t.p,{children:`To isolate instances, a unique key based on a monotonic module sequence counter is used, guaranteeing reliable entity separation without collisions.`}),`
`,c.jsx(t.h3,{id:`generic-constraints`,children:`Generic Constraints`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`R extends object | void`}),` — a plain object container returned by the initializer, or `,c.jsx(t.code,{children:`void`}),` for initialization without a result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`O extends unknown[]`}),` — the types of arguments accepted by `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`RI extends ExecuteUseReturn<R>`}),` — the resulting singleton type, including management methods.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`function executeUse<R extends object | void, O extends unknown[], RI extends ExecuteUseReturn<R>>(
  callback: (...args: O) => R,
  type: ExecuteUseType = ExecuteUseType.provide
): (...args: O) => RI

function executeUseGlobal<R extends object | void>(callback: () => R): () => ExecuteUseReturn<R>
function executeUseProvide<R extends object | void, O extends unknown[]>(callback: (...args: O) => R): (...args: O) => ExecuteUseReturn<R>
function executeUseLocal<R extends object | void, O extends unknown[]>(callback: (...args: O) => R): (...args: O) => ExecuteUseReturn<R>
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (...args: O) => R`}),` — The initializer function. Called on the first access and returns an object that will be frozen and cached. Arguments are passed only on the first call.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: ExecuteUseType`}),` — The type of singleton (default: `,c.jsx(t.code,{children:`ExecuteUseType.provide`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ExecuteUseReturn<R>`}),` — a frozen object extending `,c.jsx(t.code,{children:`R`}),` with the following methods:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): Readonly<R>`}),` — returns the raw result of `,c.jsx(t.code,{children:`callback`}),` without any management methods (when `,c.jsx(t.code,{children:`init`}),` is occupied on the container, fallback `,c.jsx(t.code,{children:`_init()`}),` is used).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_init(): Readonly<R>`}),` — fallback method returning the raw factory result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroyExecute?(): void`}),` — only on `,c.jsx(t.code,{children:`local`}),` and `,c.jsx(t.code,{children:`global`}),`. Resets the cache and stops its effect scope (when `,c.jsx(t.code,{children:`destroyExecute`}),` is occupied on the container, fallback `,c.jsx(t.code,{children:`_destroyExecute()`}),` is used).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_destroyExecute?(): void`}),` — fallback method resetting the cache and stopping effects for `,c.jsx(t.code,{children:`local`}),` and `,c.jsx(t.code,{children:`global`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`class-instances-inside-a-container`,children:`Class instances inside a container`}),`
`,c.jsxs(t.p,{children:[`Return a plain object with own enumerable properties, or `,c.jsx(t.code,{children:`void`}),` for a factory used only for initialization. The management shell copies the container's fields. Returning a class instance directly is unsupported: runtime validation throws `,c.jsx(t.code,{children:`TypeError`}),` before prototype methods can be silently lost.`]}),`
`,c.jsx(t.p,{children:`The container's type can be declared through a named interface; no index signature is required. TypeScript uses structural typing, so the plain-object requirement is checked at runtime.`}),`
`,c.jsxs(t.p,{children:[`Put class instances inside the container. Only the container is shallowly frozen: the nested instance retains its identity, prototype methods, accessors, private fields and mutable state. This applies to `,c.jsx(t.code,{children:`executeUse`}),`, `,c.jsx(t.code,{children:`executeUseGlobal`}),`, `,c.jsx(t.code,{children:`executeUseLocal`}),` and `,c.jsx(t.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseLocal } from '@dxtmisha/functional'

class Service {
  #value = 'ready'

  read(): string {
    return this.#value
  }
}

export const useService = /*#__PURE__*/ executeUseLocal(() => ({ service: new Service() }))

// Both access paths return the same original class instance.
useService().service.read()
useService().init().service.read()
`})}),`
`,c.jsxs(t.h3,{id:`the-initializer-function-callback-and-its-arguments-args-o`,children:[`The Initializer Function (`,c.jsx(t.code,{children:`callback`}),`) and its Arguments (`,c.jsx(t.code,{children:`...args: O`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The main feature of `,c.jsx(t.code,{children:`executeUse`}),` is that the factory function (`,c.jsx(t.code,{children:`callback`}),`) and the arguments passed to it (`,c.jsx(t.code,{children:`...args`}),`) are used `,c.jsx(t.strong,{children:`only once`}),` — during actual initialization (the very first call).`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`callback`})}),`: This is a factory describing the state creation logic. Inside it, you typically declare reactive variables (`,c.jsx(t.code,{children:`ref`}),`, `,c.jsx(t.code,{children:`reactive`}),`), functions to mutate them, and computed values (`,c.jsx(t.code,{children:`computed`}),`). The object returned from `,c.jsx(t.code,{children:`callback`}),` will be "frozen" and cached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`...args: O`})}),`: You can pass any arguments into your initializer (e.g., initial state, ID of the entity being loaded, or an API client). These arguments will be forwarded into the `,c.jsx(t.code,{children:`callback`}),`.`]}),`
`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Important note about arguments:`}),` Because `,c.jsx(t.code,{children:`executeUse`}),` strictly caches the result of the first call, any arguments passed during `,c.jsx(t.strong,{children:`subsequent`}),` calls of the same hook in other components `,c.jsx(t.strong,{children:`will be completely ignored`}),`. The object will not be recreated, and the `,c.jsx(t.code,{children:`callback`}),` function will not run again with new arguments (unless you have previously reset the cache via `,c.jsx(t.code,{children:`destroyExecute()`}),`).`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`the-init-placeholder-method`,children:[`The `,c.jsx(t.code,{children:`init()`}),` Placeholder Method`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`init`}),` method is simply an empty placeholder function that returns the exact same frozen state object. It exists `,c.jsx(t.strong,{children:`purely for code readability and Developer Experience (DX)`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Its main purpose is to give the developer a way to explicitly and visually highlight in the code the exact place where the actual (first) initialization of the singleton takes place. From a technical perspective, `,c.jsx(t.code,{children:`const state = useTheme()`}),` and `,c.jsx(t.code,{children:`const state = useTheme().init()`}),` do exactly the same thing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Somewhere deep in the component tree, we simply get the readied state
const theme = useTheme()

// And here, in the root component (or main.ts), 
// we explicitly show other developers: "Initialization happens exactly HERE"
const theme = useTheme().init()
`})}),`
`,c.jsx(t.h2,{id:`step-by-step-guide-how-to-create-and-use-your-own-service`,children:`Step-by-Step Guide: How to Create and Use Your Own Service`}),`
`,c.jsxs(t.p,{children:[`Creating a managed singleton using `,c.jsx(t.code,{children:`executeUse`}),` typically consists of three simple steps.`]}),`
`,c.jsx(t.h3,{id:`step-1-defining-the-state-factory`,children:`Step 1: Defining the State (Factory)`}),`
`,c.jsxs(t.p,{children:[`First, decide what type of state you need (`,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`local`}),`, or `,c.jsx(t.code,{children:`provide`}),`). Create a separate file (e.g., `,c.jsx(t.code,{children:`useMyService.ts`}),`). Use one of the factory functions (e.g., `,c.jsx(t.code,{children:`executeUseGlobal`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Inside the callback function, define all your reactive variables (`,c.jsx(t.code,{children:`ref`}),`, `,c.jsx(t.code,{children:`reactive`}),`), computed properties (`,c.jsx(t.code,{children:`computed`}),`), and functions to mutate the state:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/composables/useMyService.ts
import { ref, computed } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// Create the singleton and encapsulate the logic
const instance = executeUseGlobal(() => {
  // 1. Reactive state
  const count = ref(0)
  
  // 2. Computed properties
  const isPositive = computed(() => count.value > 0)
  
  // 3. Management methods
  const increment = () => count.value++
  const reset = () => { count.value = 0 }

  // Return exactly what should be exposed to the outside
  return { count, isPositive, increment, reset }
})

// Export a wrapper function.
// The () => instance() construct is necessary so that code editors (IDEs)
// correctly recognize useMyService as a composable function.
// This ensures proper autocomplete and type inference.
export const useMyService = () => instance()
`})}),`
`,c.jsxs(t.h3,{id:`step-2-initialization-for-global-only`,children:[`Step 2: Initialization (For `,c.jsx(t.code,{children:`global`}),` only)`]}),`
`,c.jsxs(t.p,{children:[`If you chose the `,c.jsx(t.code,{children:`global`}),` mode (like in the example above), you need to tell the application exactly when to instantiate it. This is usually done once at the entry point (`,c.jsx(t.code,{children:`main.ts`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { executeUseGlobalInit } from '@dxtmisha/functional'
import App from './App.vue'

// Initialize absolutely all global singletons at once
executeUseGlobalInit() 

createApp(App).mount('#app')
`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Note:`}),` If your application uses the `,c.jsx(t.code,{children:`dxtFunctionalPlugin`}),`, you `,c.jsx(t.strong,{children:`do not need`}),` to call `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` manually at startup — the plugin handles it automatically under the hood.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`step-3-usage-in-a-component`,children:`Step 3: Usage in a Component`}),`
`,c.jsxs(t.p,{children:[`Now you can import your `,c.jsx(t.code,{children:`useMyService`}),` function into any Vue component. On the very first logical call, use the `,c.jsx(t.code,{children:`init()`}),` method for clarity.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<!-- src/components/MyComponent.vue -->
<script setup lang="ts">
import { useMyService } from '@/composables/useMyService'

// We receive the state directly. The init() method indicates
// that the primary (first) access within this scope is happening here.
const { count, isPositive, increment } = useMyService().init()
<\/script>

<template>
  <div>
    <p>Current count: {{ count }}</p>
    <p>Is positive? {{ isPositive ? 'Yes' : 'No' }}</p>
    <button @click="increment">Increment</button>
  </div>
</template>
`})}),`
`,c.jsxs(t.p,{children:[`To reset a shared service, call the built-in reset method. For `,c.jsx(t.code,{children:`global`}),` in SSR, this reset affects the entire server process:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const service = useMyService()
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(t.h2,{id:`the-executeusetype-enum`,children:[`The `,c.jsx(t.code,{children:`ExecuteUseType`}),` Enum`]}),`
`,c.jsxs(t.h3,{id:`provide-component-scoped-singleton-default`,children:[c.jsx(t.code,{children:`provide`}),` (component-scoped singleton, default)`]}),`
`,c.jsxs(t.p,{children:[`This is a component-oriented singleton that is strictly tied to the lifecycle of a Vue component and its entire subtree. Under the hood, it uses Vue's built-in reactivity and context-passing mechanism (`,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),`), allowing you to safely pass the very same state instance deep down the component tree without having to drill it through props.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`When to use:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`For sharing state specifically within a defined component subtree (parent -> multiple nesting levels -> child) without polluting the global store.`}),`
`,c.jsx(t.li,{children:`When you need to render multiple independent blocks on the same page (e.g., several complex file uploader widgets), each requiring its own unique state shared only within that widget.`}),`
`,c.jsx(t.li,{children:`If you need automatic garbage collection of the data straight from memory when the "owner" component is unmounted.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`How it works:`}),`
The first component that calls this function inside its active `,c.jsx(t.code,{children:`setup()`}),` context automatically becomes the "owner". The function instantiates the object and calls `,c.jsx(t.code,{children:`provide(id, instance)`}),`. Any nested components that call the same function will not create a new object; instead, they retrieve the previously created one via `,c.jsx(t.code,{children:`inject(id)`}),`. When invoked within `,c.jsx(t.code,{children:`app.runWithContext()`}),` (where an injection context exists but the component instance is absent), `,c.jsx(t.code,{children:`inject`}),` reads app-level values, while `,c.jsx(t.code,{children:`provide`}),` is safely skipped without Vue warnings. Outside an injection context, each call returns a new isolated instance.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[`Note: This type lacks a `,c.jsx(t.code,{children:`destroyExecute()`}),` method because memory is freed automatically by Vue's reactivity system when the owner component is destroyed.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'
import { ref } from 'vue'

const useTheme = executeUseProvide(() => {
  const mode = ref<'light' | 'dark'>('light')
  const toggle = () => { mode.value = mode.value === 'light' ? 'dark' : 'light' }
  return { mode, toggle }
})

// In the parent component (owner) — the object is created and provided:
const theme = useTheme()
theme.toggle()

// In a deeply nested child component — it receives the same object via inject:
const theme = useTheme()

// In a completely different, independent component tree — a NEW instance is created:
const theme2 = useTheme()
`})}),`
`,c.jsxs(t.h3,{id:`global-runtime-wide-singleton`,children:[c.jsx(t.code,{children:`global`}),` (runtime-wide singleton)`]}),`
`,c.jsxs(t.p,{children:[`The factory registry and each `,c.jsx(t.code,{children:`global`}),` instance are shared by the entire JavaScript runtime. In a browser, the instance lives within the loaded module. In SSR, `,c.jsx(t.strong,{children:`all requests handled by the same server process use the same instance`}),`. Separate processes, workers, replicas, and the browser have their own instances.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`When to use:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`For public configuration, reference data, or services whose state does not depend on a user, session, tenant, or request.`}),`
`,c.jsx(t.li,{children:`When independent parts of the application need the same process-wide service.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`How it works:`}),`
`,c.jsx(t.code,{children:`executeUseGlobal(callback)`}),` registers a factory without executing it. The first call to the returned hook or to `,c.jsx(t.code,{children:`executeUseGlobalInit()`}),` creates the instance in its own detached effect scope. Subsequent calls reuse it across SSR request contexts. The shared registry is retained, so later initialization calls also discover factories registered after startup.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`SSR warnings:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Do not store authentication, tokens, cookies, user profiles, shopping carts, or request-specific locale/tenant state in a global instance: another request can read the same state.`}),`
`,c.jsxs(t.li,{children:[`Do not capture request-scoped dependencies such as request headers, the current router, or an `,c.jsx(t.code,{children:`Api`}),` instance obtained from the current request. The singleton retains the dependencies from its first initialization.`]}),`
`,c.jsxs(t.li,{children:[`Declare the factory once at module scope, not inside a request handler or component. For per-request state, use `,c.jsx(t.code,{children:`executeUseLocal`}),` with a configured `,c.jsx(t.code,{children:`ServerStorage`}),` request context, or `,c.jsx(t.code,{children:`executeUseProvide`}),` inside a component tree.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroyExecute()`}),` resets the singleton for the entire process and stops its effects. The next hook access or initialization call creates a new shared instance; references previously returned to callers still point to the old object. Server and browser instances are separate; this helper does not automatically hydrate their state.`]}),`
`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseGlobal, executeUseGlobalInit } from '@dxtmisha/functional'
import { ref } from 'vue'

// Public configuration shared by every request in the server process.
export const usePublicConfig = /*#__PURE__*/ executeUseGlobal(() => {
  const apiVersion = ref('v1')
  return { apiVersion }
})

executeUseGlobalInit()

const configuration = /*#__PURE__*/ usePublicConfig()
// Changes are visible to all consumers in this runtime.
configuration.apiVersion.value = 'v2'
`})}),`
`,c.jsxs(t.h3,{id:`local-lazy-context-scoped-singleton`,children:[c.jsx(t.code,{children:`local`}),` (lazy context-scoped singleton)`]}),`
`,c.jsxs(t.p,{children:[`This is a lazily initialized singleton stored through `,c.jsx(t.code,{children:`ServerStorage`}),`. In a browser, calls reuse its cached instance. During SSR, an initialized request context gives each request its own instance.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`When to use:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`For utilities, factories, or services not coupled to Vue (`,c.jsx(t.code,{children:`provide`}),`/`,c.jsx(t.code,{children:`inject`}),` only function inside a component's `,c.jsx(t.code,{children:`setup`}),`).`]}),`
`,c.jsx(t.li,{children:`When you need an isolated instance of a heavy class or service only at the exact moment it's actually required (lazy initialization on demand), rather than at app startup.`}),`
`,c.jsx(t.li,{children:`For caching the results of heavy mathematical calculations or configuration transformations.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`How it works:`}),`
The first call runs the initializer with the supplied arguments, freezes the result (`,c.jsx(t.code,{children:`Object.freeze`}),`), and caches it in `,c.jsx(t.code,{children:`ServerStorage`}),`. Later calls in the same context return that instance and ignore new arguments. `,c.jsx(t.code,{children:`destroyExecute()`}),` removes the cache entry in the current context. SSR isolation requires a configured `,c.jsx(t.code,{children:`ServerStorage`}),` request context; without one, the storage fallback is not request-isolated.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { executeUseLocal } from '@dxtmisha/functional'
import { ref } from 'vue'

const useHeavyConfig = executeUseLocal((env: string) => {
  // Heavy configuration calculation operation...
  const config = ref({ api: \`https://\${env}.example.com\` })
  return { config }
})

// First call — initialization
const devConfig = useHeavyConfig('dev')
console.log(devConfig.config.value.api) // https://dev.example.com

// Second call in another file — returns the same object, the argument is ignored!
const sameConfig = useHeavyConfig('prod') 
console.log(sameConfig.config.value.api) // Still https://dev.example.com

// Forcefully clear the cache
sameConfig.destroyExecute?.()
const newConfig = useHeavyConfig('prod') // Initialization will run again
`})}),`
`,c.jsx(t.h2,{id:`executeuseglobalinit`,children:c.jsx(t.code,{children:`executeUseGlobalInit`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`function executeUseGlobalInit(): void
`})}),`
`,c.jsxs(t.p,{children:[`Initializes all registered global singletons (`,c.jsx(t.code,{children:`ExecuteUseType.global`}),`) and retains their shared registry. Repeated calls reuse existing instances and initialize newly registered or explicitly reset factories. Import service modules before calling it. In SSR, the plugin may call it for each application/request, while each global instance remains shared by the server process.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createApp } from 'vue'
import { executeUseGlobalInit } from '@dxtmisha/functional'
import App from './App.vue'

executeUseGlobalInit()
createApp(App).mount('#app')
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};