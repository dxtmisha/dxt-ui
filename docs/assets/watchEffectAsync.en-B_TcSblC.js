import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/watchEffectAsync - Asynchronous reactive watcher with activity guard`}),`
`,c.jsx(t.h1,{id:`watcheffectasync`,children:c.jsx(t.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(t.p,{children:[`An enhanced asynchronous version of Vue 3's `,c.jsx(t.code,{children:`watchEffect`}),` providing an `,c.jsx(t.code,{children:`isCurrent`}),` activity check as the first argument of the effect callback.`]}),`
`,c.jsxs(t.p,{children:[`Automatically manages the lifecycle of each watcher evaluation using an internal `,c.jsx(t.code,{children:`onCleanup`}),` hook: when the effect re-runs, the watcher stops, or the owning `,c.jsx(t.code,{children:`effectScope`}),` is disposed, `,c.jsx(t.code,{children:`isCurrent()`}),` returns `,c.jsx(t.code,{children:`false`}),`. This eliminates race conditions during asynchronous operations without manually managing cancellation flags or registering `,c.jsx(t.code,{children:`onCleanup`}),`.`]}),`
`,c.jsx(t.p,{children:`In SSR environments, effect execution is automatically skipped and a no-op stop handle is returned to prevent background asynchronous memory leaks.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — The effect callback function receiving the `,c.jsx(t.code,{children:`isCurrent`}),` guard and the `,c.jsx(t.code,{children:`onCleanup`}),` registration hook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: WatchEffectOptions`}),` — Optional Vue.js watcher configuration options (`,c.jsx(t.code,{children:`flush`}),`, `,c.jsx(t.code,{children:`onTrack`}),`, `,c.jsx(t.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`WatchStopHandle`}),` — Handle to stop the reactive effect.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
import { ref } from 'vue'

const query = ref('')
const results = ref<string[]>([])

// Asynchronous operation guarded against outdated responses
watchEffectAsync(async (isCurrent) => {
  const currentQuery = query.value
  const response = await fetch(\`/api/search?q=\${currentQuery}\`)
  const data = await response.json()

  // Verify whether this evaluation is still current
  if (isCurrent()) {
    results.value = data
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};