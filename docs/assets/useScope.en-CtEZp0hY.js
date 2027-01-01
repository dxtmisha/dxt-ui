import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useScope - Effect scope`}),`
`,c.jsx(t.h1,{id:`usescope`,children:c.jsx(t.code,{children:`useScope`})}),`
`,c.jsxs(t.p,{children:[`Composable for capturing the current or target `,c.jsx(t.code,{children:`EffectScope`}),` in `,c.jsx(t.strong,{children:`Vue 3`}),`, providing helper methods to verify activity and safely execute synchronous and asynchronous operations.`]}),`
`,c.jsxs(t.p,{children:[`When the scope stops or is disposed (`,c.jsx(t.code,{children:`scope.stop()`}),`), function executions are skipped, and outdated asynchronous tasks are discarded without mutating state.`]}),`
`,c.jsx(t.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetScope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`, defaults to `,c.jsx(t.code,{children:`getCurrentScope()`}),`) — optional target effect scope.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`return-value`,children:`Return Value`}),`
`,c.jsxs(t.p,{children:[`Returns a `,c.jsx(t.code,{children:`UseScopeItem`}),` object:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`) — the captured effect scope instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is()`}),` (`,c.jsx(t.code,{children:`() => boolean`}),`) — returns `,c.jsx(t.code,{children:`true`}),` if the scope is active or absent (unscoped execution), and `,c.jsx(t.code,{children:`false`}),` when stopped.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run<T>(callback: () => T): T | undefined`}),` — executes a synchronous callback within the effect scope if present. Returns `,c.jsx(t.code,{children:`undefined`}),` if stopped.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — executes an asynchronous operation. Discards outdated executions when a newer run starts or the scope stops.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(t.h3,{id:`1-synchronous-execution-scoped-to-context`,children:`1. Synchronous Execution Scoped to Context`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Executed within scope
  })
}
`})}),`
`,c.jsx(t.h3,{id:`2-guarding-asynchronous-operations-against-race-conditions`,children:`2. Guarding Asynchronous Operations Against Race Conditions`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

const { runAsync } = useScope()

async function loadData(query: string) {
  const result = await runAsync(async (isCurrent) => {
    const response = await fetch(\`/api/search?q=\${query}\`)
    const data = await response.json()

    // Inspect whether this execution is still active and current
    if (!isCurrent()) {
      return undefined
    }

    return data
  })

  return result
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};