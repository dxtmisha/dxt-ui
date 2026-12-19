import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/watchEffectAsync - Asynchronous reactive watcher with activity guard`}),`
`,c.jsx(n.h1,{id:`watcheffectasync`,children:c.jsx(n.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(n.p,{children:[`An enhanced asynchronous version of Vue 3's `,c.jsx(n.code,{children:`watchEffect`}),` providing an `,c.jsx(n.code,{children:`isCurrent`}),` activity check as the first argument of the effect callback.`]}),`
`,c.jsxs(n.p,{children:[`Automatically manages the lifecycle of each watcher evaluation using an internal `,c.jsx(n.code,{children:`onCleanup`}),` hook: when the effect re-runs, the watcher stops, or the owning `,c.jsx(n.code,{children:`effectScope`}),` is disposed, `,c.jsx(n.code,{children:`isCurrent()`}),` returns `,c.jsx(n.code,{children:`false`}),`. This eliminates race conditions during asynchronous operations without manually managing cancellation flags or registering `,c.jsx(n.code,{children:`onCleanup`}),`.`]}),`
`,c.jsx(n.p,{children:`In SSR environments, effect execution is automatically skipped and a no-op stop handle is returned to prevent background asynchronous memory leaks.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — The effect callback function receiving the `,c.jsx(n.code,{children:`isCurrent`}),` guard and the `,c.jsx(n.code,{children:`onCleanup`}),` registration hook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: WatchEffectOptions`}),` — Optional Vue.js watcher configuration options (`,c.jsx(n.code,{children:`flush`}),`, `,c.jsx(n.code,{children:`onTrack`}),`, `,c.jsx(n.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`WatchStopHandle`}),` — Handle to stop the reactive effect.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};