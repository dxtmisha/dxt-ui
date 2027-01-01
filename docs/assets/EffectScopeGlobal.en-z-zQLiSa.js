import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Classes/EffectScopeGlobal - Global Reactive Scope`}),`
`,c.jsx(t.h1,{id:`effectscopeglobal-class`,children:`EffectScopeGlobal Class`}),`
`,c.jsxs(t.p,{children:[`Static entry point for running effects in a lazily created detached Vue scope. The scope is cached through `,c.jsx(t.code,{children:`ServerStorage`}),`, so SSR ownership follows the initialized request context.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy scope`}),` — created on the first `,c.jsx(t.code,{children:`run()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Detached lifetime`}),` — stopping a calling component scope does not stop these effects.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Return preservation`}),` — callback results and thrown errors propagate to the caller.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(t.p,{children:[`Initialize `,c.jsx(t.code,{children:`ServerStorage`}),` with the current request context before SSR use. This class exposes no stop method; callbacks should return cleanup handles when the caller needs individual teardown. It does not make asynchronous callback work part of the scope after an `,c.jsx(t.code,{children:`await`}),`.`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`effect-execution`,children:`Effect execution`}),`
`,c.jsx(t.h4,{id:`run`,children:c.jsx(t.code,{children:`run`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(t.p,{children:`Runs the callback synchronously inside the cached detached effect scope and returns its result.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fn: () => T`}),` — Callback to execute inside the detached scope.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`T | undefined`}),` — Callback result, or undefined when the stored scope is inactive.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};