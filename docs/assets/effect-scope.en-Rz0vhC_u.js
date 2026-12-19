import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/9. Global Effect Scope`}),`
`,c.jsx(n.h1,{id:`global-effect-scope`,children:`Global Effect Scope`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.strong,{children:`EffectScopeGlobal`}),` class provides access to a unified, long-running effect scope (`,c.jsx(n.strong,{children:`EffectScope`}),`) in `,c.jsx(n.strong,{children:`Vue 3`}),`. This allows for the creation of reactive dependencies (watch, computed) that are not tied to the lifecycle of specific components.`]}),`
`,c.jsx(n.h2,{id:`features`,children:`Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Persistence`}),`: Effects launched via this class live for the entire duration of the application.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Isolation`}),`: Allows for grouping global reactive processes in one place to prevent memory leaks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Control`}),`: All dependencies created inside `,c.jsx(n.code,{children:`run()`}),` are automatically associated with the global context.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.p,{children:`Typically used to set up global listeners or computed properties that must remain available throughout the entire application.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { watch, ref } from 'vue'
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
`,c.jsxs(n.p,{children:[`This approach ensures that even if the component initiating the creation of this `,c.jsx(n.code,{children:`watch`}),` is unmounted, the watcher will continue to function.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};