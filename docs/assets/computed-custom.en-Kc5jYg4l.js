import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/6. Advanced Computed Properties`}),`
`,c.jsx(t.h1,{id:`advanced-computed-properties-custom-computed`,children:`Advanced Computed Properties (Custom Computed)`}),`
`,c.jsxs(t.p,{children:[`This library provides three specialized wrappers over standard Vue 3 `,c.jsx(t.code,{children:`computed`}),` properties. They solve complex architectural problems: asynchronous computations, decoupling from component lifecycles, and automatic multilingual recalculations.`]}),`
`,c.jsxs(t.h2,{id:`1-asynchronous-computation-computedasync`,children:[`1. Asynchronous Computation (`,c.jsx(t.code,{children:`computedAsync`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Vue's standard `,c.jsx(t.code,{children:`computed`}),` is strictly synchronous. `,c.jsx(t.code,{children:`computedAsync`}),` allows you to safely and cleanly implement `,c.jsx(t.code,{children:`async/await`}),` logic inside your getters.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Evaluates lazily (execution starts only upon the first property access).`}),`
`,c.jsxs(t.li,{children:[`Automatically re-runs when its internal reactive dependencies change (powered by an internal `,c.jsx(t.code,{children:`watchEffect`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Provides an `,c.jsx(t.code,{children:`ignore`}),` parameter to skip assigning specific resolved values, preventing unnecessary UI thrashing.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedAsync } from '@dxtmisha/functional'

const userId = ref(1)

const userData = computedAsync(async () => {
  // Automatically re-fetches whenever userId.value changes
  const response = await fetch(\`/api/users/\${userId.value}\`)
  return await response.json()
})
`})}),`
`,c.jsxs(t.h2,{id:`2-global-caching-computedeternity`,children:[`2. Global Caching (`,c.jsx(t.code,{children:`computedEternity`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Standard computed properties and watchers are destroyed when their parent component unmounts. `,c.jsx(t.code,{children:`computedEternity`}),` escapes this by placing the computation (and its watcher) into an independent global `,c.jsx(t.code,{children:`effectScope`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Perfect for heavy or frequently reused datasets that you want to initialize once and keep updated in memory even if the user navigates away from the originating view.`}),`
`,c.jsx(t.li,{children:`Evaluates entirely on-demand on the first access.`}),`
`,c.jsx(t.li,{children:`"Lives forever" — persists strictly until the application is fully closed.`}),`
`,c.jsx(t.li,{children:`Values are strictly read-only.`}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedEternity } from '@dxtmisha/functional'

// This fetch and its watcher will persist in memory permanently
const heavyGlobalConfig = computedEternity(async () => {
  return await fetch('/api/heavy-config').then(res => res.json())
})
`})}),`
`,c.jsxs(t.h2,{id:`3-language-dependent-reactivity-computedbylanguage`,children:[`3. Language-Dependent Reactivity (`,c.jsx(t.code,{children:`computedByLanguage`}),`)`]}),`
`,c.jsx(t.p,{children:`Syntactic sugar for reactive properties that must instantly recalculate whenever the application's locale/language dictionary changes.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Features:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Deeply tied to the internal `,c.jsx(t.code,{children:`GeoRef`}),` singleton.`]}),`
`,c.jsxs(t.li,{children:[`Allows defining exact `,c.jsx(t.code,{children:`conditions`}),` under which evaluating the primary getter makes sense.`]}),`
`,c.jsxs(t.li,{children:[`Built-in graceful fallback mechanism (`,c.jsx(t.code,{children:`getterNone`}),`), used exclusively when the primary value resolves to `,c.jsx(t.code,{children:`undefined`}),` or preconditions fail.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Usage Example:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'

const pageTitle = computedByLanguage(
  // Primary getter (runs if conditions are met)
  () => dictionary.value.title,
  
  // Fallback (runs if primary returns undefined or conditions are false)
  () => 'Default Title',
  
  // Precondition checking (optional)
  () => isReady.value === true
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};