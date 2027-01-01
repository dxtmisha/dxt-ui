import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/9. Global Effect Scope`}),`
`,c.jsx(t.h1,{id:`global-effect-scope`,children:`Global Effect Scope`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.strong,{children:`EffectScopeGlobal`}),` class provides access to a unified, long-running effect scope (`,c.jsx(t.strong,{children:`EffectScope`}),`) in `,c.jsx(t.strong,{children:`Vue 3`}),`. This allows for the creation of reactive dependencies (watch, computed) that are not tied to the lifecycle of specific components.`]}),`
`,c.jsx(t.h2,{id:`features`,children:`Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Persistence`}),`: Effects launched via this class live for the entire duration of the application.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Isolation`}),`: Allows for grouping global reactive processes in one place to prevent memory leaks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Control`}),`: All dependencies created inside `,c.jsx(t.code,{children:`run()`}),` are automatically associated with the global context.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.p,{children:`Typically used to set up global listeners or computed properties that must remain available throughout the entire application.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { watch, ref } from 'vue'
import { EffectScopeGlobal } from '@dxtmisha/functional'

const globalState = ref(0)

// 1. Starting a global process
EffectScopeGlobal.run(() => {
  watch(globalState, (val) => {
    console.log('Global state changed:', val)
  })
})

// 2. Creating long-lived computed properties
const persistentValue = EffectScopeGlobal.run(() => {
  return computed(() => globalState.value * 2)
})
`})}),`
`,c.jsxs(t.p,{children:[`This approach ensures that even if the component initiating the creation of this `,c.jsx(t.code,{children:`watch`}),` is unmounted, the watcher will continue to function.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};