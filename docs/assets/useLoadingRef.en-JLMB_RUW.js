import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useLoadingRef - Loading status`}),`
`,c.jsx(t.h1,{id:`useloadingref`,children:c.jsx(t.code,{children:`useLoadingRef`})}),`
`,c.jsxs(t.p,{children:[`Composable for subscribing to the global loading state in `,c.jsx(t.strong,{children:`Vue 3`}),`. It reads the initial state from `,c.jsx(t.code,{children:`Loading.is()`}),`, listens for global loading events in the browser, and exposes a `,c.jsx(t.strong,{children:`read-only`}),` reactive reference backed by `,c.jsx(t.code,{children:`computed`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Read-only reactivity`}),`: Returns a `,c.jsx(t.code,{children:`ShallowRef<boolean>`}),` wrapped in `,c.jsx(t.code,{children:`computed`}),`, preventing accidental external mutation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic cleanup`}),`: When called inside a component or an active `,c.jsx(t.code,{children:`effectScope`}),`, the event listener is automatically unregistered via `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unscoped fallback`}),`: When called outside an active `,c.jsx(t.code,{children:`effectScope`}),`, the browser event listener remains active for the lifetime of the page.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-safe`}),`: Uses `,c.jsx(t.code,{children:`isDomRuntime()`}),` to skip DOM event registration on the server while still reading the initial loading status.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`A read-only reactive reference to the current global loading status.`}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Inside a component setup() — cleaned up automatically on unmount
const isLoading = useLoadingRef()

// Outside a component — manage lifecycle manually with effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Stop listening when no longer needed
scope.stop()
`})}),`
`,c.jsx(t.h2,{id:`ssr--lifecycle`,children:`SSR & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Server-side (SSR)`}),`: `,c.jsx(t.code,{children:`isDomRuntime()`}),` evaluates to `,c.jsx(t.code,{children:`false`}),`. Only the initial value from `,c.jsx(t.code,{children:`Loading.is()`}),` is read; no browser event listeners are registered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Client-side (DOM)`}),`: Registers a listener via `,c.jsx(t.code,{children:`Loading.registrationEvent`}),` to update the internal `,c.jsx(t.code,{children:`shallowRef`}),` whenever a `,c.jsx(t.code,{children:`CustomEvent<LoadingDetail>`}),` is dispatched. If `,c.jsx(t.code,{children:`getCurrentScope()`}),` returns an active scope, `,c.jsx(t.code,{children:`Loading.unregistrationEvent`}),` is scheduled on `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};