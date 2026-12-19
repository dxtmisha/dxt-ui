import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/6. Advanced Computed Properties`}),`
`,c.jsx(n.h1,{id:`advanced-computed-properties-custom-computed`,children:`Advanced Computed Properties (Custom Computed)`}),`
`,c.jsxs(n.p,{children:[`This library provides three specialized wrappers over standard Vue 3 `,c.jsx(n.code,{children:`computed`}),` properties. They solve complex architectural problems: asynchronous computations, decoupling from component lifecycles, and automatic multilingual recalculations.`]}),`
`,c.jsxs(n.h2,{id:`1-asynchronous-computation-computedasync`,children:[`1. Asynchronous Computation (`,c.jsx(n.code,{children:`computedAsync`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Vue's standard `,c.jsx(n.code,{children:`computed`}),` is strictly synchronous. `,c.jsx(n.code,{children:`computedAsync`}),` allows you to safely and cleanly implement `,c.jsx(n.code,{children:`async/await`}),` logic inside your getters.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Evaluates lazily (execution starts only upon the first property access).`}),`
`,c.jsxs(n.li,{children:[`Automatically re-runs when its internal reactive dependencies change (powered by an internal `,c.jsx(n.code,{children:`watchEffect`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Provides an `,c.jsx(n.code,{children:`ignore`}),` parameter to skip assigning specific resolved values, preventing unnecessary UI thrashing.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedAsync } from '@dxtmisha/functional'

const userId = ref(1)

const userData = computedAsync(async () => {
  // Automatically re-fetches whenever userId.value changes
  const response = await fetch(\`/api/users/\${userId.value}\`)
  return await response.json()
})
`})}),`
`,c.jsxs(n.h2,{id:`2-global-caching-computedeternity`,children:[`2. Global Caching (`,c.jsx(n.code,{children:`computedEternity`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Standard computed properties and watchers are destroyed when their parent component unmounts. `,c.jsx(n.code,{children:`computedEternity`}),` escapes this by placing the computation (and its watcher) into an independent global `,c.jsx(n.code,{children:`effectScope`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Perfect for heavy or frequently reused datasets that you want to initialize once and keep updated in memory even if the user navigates away from the originating view.`}),`
`,c.jsx(n.li,{children:`Evaluates entirely on-demand on the first access.`}),`
`,c.jsx(n.li,{children:`"Lives forever" — persists strictly until the application is fully closed.`}),`
`,c.jsx(n.li,{children:`Values are strictly read-only.`}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedEternity } from '@dxtmisha/functional'

// This fetch and its watcher will persist in memory permanently
const heavyGlobalConfig = computedEternity(async () => {
  return await fetch('/api/heavy-config').then(res => res.json())
})
`})}),`
`,c.jsxs(n.h2,{id:`3-language-dependent-reactivity-computedbylanguage`,children:[`3. Language-Dependent Reactivity (`,c.jsx(n.code,{children:`computedByLanguage`}),`)`]}),`
`,c.jsx(n.p,{children:`Syntactic sugar for reactive properties that must instantly recalculate whenever the application's locale/language dictionary changes.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Features:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Deeply tied to the internal `,c.jsx(n.code,{children:`GeoRef`}),` singleton.`]}),`
`,c.jsxs(n.li,{children:[`Allows defining exact `,c.jsx(n.code,{children:`conditions`}),` under which evaluating the primary getter makes sense.`]}),`
`,c.jsxs(n.li,{children:[`Built-in graceful fallback mechanism (`,c.jsx(n.code,{children:`getterNone`}),`), used exclusively when the primary value resolves to `,c.jsx(n.code,{children:`undefined`}),` or preconditions fail.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Usage Example:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'

const pageTitle = computedByLanguage(
  // Primary getter (runs if conditions are met)
  () => dictionary.value.title,
  
  // Fallback (runs if primary returns undefined or conditions are false)
  () => 'Default Title',
  
  // Precondition checking (optional)
  () => isReady.value === true
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};