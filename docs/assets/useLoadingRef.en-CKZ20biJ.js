import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useLoadingRef - Loading status`}),`
`,c.jsx(n.h1,{id:`useloadingref`,children:c.jsx(n.code,{children:`useLoadingRef`})}),`
`,c.jsxs(n.p,{children:[`Composable for subscribing to the global loading state in `,c.jsx(n.strong,{children:`Vue 3`}),`. It reads the initial state from `,c.jsx(n.code,{children:`Loading.is()`}),`, listens for global loading events in the browser, and exposes a `,c.jsx(n.strong,{children:`read-only`}),` reactive reference backed by `,c.jsx(n.code,{children:`computed`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Read-only reactivity`}),`: Returns a `,c.jsx(n.code,{children:`ShallowRef<boolean>`}),` wrapped in `,c.jsx(n.code,{children:`computed`}),`, preventing accidental external mutation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic cleanup`}),`: When called inside a component or an active `,c.jsx(n.code,{children:`effectScope`}),`, the event listener is automatically unregistered via `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unscoped fallback`}),`: When called outside an active `,c.jsx(n.code,{children:`effectScope`}),`, the browser event listener remains active for the lifetime of the page.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-safe`}),`: Uses `,c.jsx(n.code,{children:`isDomRuntime()`}),` to skip DOM event registration on the server while still reading the initial loading status.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`ShallowRef<boolean>`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`A read-only reactive reference to the current global loading status.`}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useLoadingRef } from '@dxtmisha/functional'

// Inside a component setup() — cleaned up automatically on unmount
const isLoading = useLoadingRef()

// Outside a component — manage lifecycle manually with effectScope
const scope = effectScope()
const scopedLoading = scope.run(() => useLoadingRef())

// Stop listening when no longer needed
scope.stop()
`})}),`
`,c.jsx(n.h2,{id:`ssr--lifecycle`,children:`SSR & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Server-side (SSR)`}),`: `,c.jsx(n.code,{children:`isDomRuntime()`}),` evaluates to `,c.jsx(n.code,{children:`false`}),`. Only the initial value from `,c.jsx(n.code,{children:`Loading.is()`}),` is read; no browser event listeners are registered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Client-side (DOM)`}),`: Registers a listener via `,c.jsx(n.code,{children:`Loading.registrationEvent`}),` to update the internal `,c.jsx(n.code,{children:`shallowRef`}),` whenever a `,c.jsx(n.code,{children:`CustomEvent<LoadingDetail>`}),` is dispatched. If `,c.jsx(n.code,{children:`getCurrentScope()`}),` returns an active scope, `,c.jsx(n.code,{children:`Loading.unregistrationEvent`}),` is scheduled on `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};