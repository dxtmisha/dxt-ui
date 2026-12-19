import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Composables/useScope - Effect scope`}),`
`,c.jsx(n.h1,{id:`usescope`,children:c.jsx(n.code,{children:`useScope`})}),`
`,c.jsxs(n.p,{children:[`Composable for capturing the current or target `,c.jsx(n.code,{children:`EffectScope`}),` in `,c.jsx(n.strong,{children:`Vue 3`}),`, providing helper methods to verify activity and safely execute synchronous and asynchronous operations.`]}),`
`,c.jsxs(n.p,{children:[`When the scope stops or is disposed (`,c.jsx(n.code,{children:`scope.stop()`}),`), function executions are skipped, and outdated asynchronous tasks are discarded without mutating state.`]}),`
`,c.jsx(n.h2,{id:`parameters`,children:`Parameters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetScope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`, defaults to `,c.jsx(n.code,{children:`getCurrentScope()`}),`) — optional target effect scope.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`return-value`,children:`Return Value`}),`
`,c.jsxs(n.p,{children:[`Returns a `,c.jsx(n.code,{children:`UseScopeItem`}),` object:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`) — the captured effect scope instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is()`}),` (`,c.jsx(n.code,{children:`() => boolean`}),`) — returns `,c.jsx(n.code,{children:`true`}),` if the scope is active or absent (unscoped execution), and `,c.jsx(n.code,{children:`false`}),` when stopped.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run<T>(callback: () => T): T | undefined`}),` — executes a synchronous callback within the effect scope if present. Returns `,c.jsx(n.code,{children:`undefined`}),` if stopped.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — executes an asynchronous operation. Discards outdated executions when a newer run starts or the scope stops.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsx(n.h3,{id:`1-synchronous-execution-scoped-to-context`,children:`1. Synchronous Execution Scoped to Context`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Executed within scope
  })
}
`})}),`
`,c.jsx(n.h3,{id:`2-guarding-asynchronous-operations-against-race-conditions`,children:`2. Guarding Asynchronous Operations Against Race Conditions`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};