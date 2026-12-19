import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Classes/EffectScopeGlobal - Global Reactive Scope`}),`
`,c.jsx(n.h1,{id:`effectscopeglobal-class`,children:`EffectScopeGlobal Class`}),`
`,c.jsxs(n.p,{children:[`Static entry point for running effects in a lazily created detached Vue scope. The scope is cached through `,c.jsx(n.code,{children:`ServerStorage`}),`, so SSR ownership follows the initialized request context.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy scope`}),` — created on the first `,c.jsx(n.code,{children:`run()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Detached lifetime`}),` — stopping a calling component scope does not stop these effects.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Return preservation`}),` — callback results and thrown errors propagate to the caller.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`behavior-and-lifecycle`,children:`Behavior and lifecycle`}),`
`,c.jsxs(n.p,{children:[`Initialize `,c.jsx(n.code,{children:`ServerStorage`}),` with the current request context before SSR use. This class exposes no stop method; callbacks should return cleanup handles when the caller needs individual teardown. It does not make asynchronous callback work part of the scope after an `,c.jsx(n.code,{children:`await`}),`.`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { EffectScopeGlobal } from '@dxtmisha/functional'
import { ref, watch } from 'vue'

const source = /*#__PURE__*/ ref(0)
const observed = /*#__PURE__*/ ref(0)
const stop = /*#__PURE__*/ EffectScopeGlobal.run(() => watch(source, value => {
  observed.value = value
}))
stop?.()
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`effect-execution`,children:`Effect execution`}),`
`,c.jsx(n.h4,{id:`run`,children:c.jsx(n.code,{children:`run`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`run<T>(fn: () => T): T | undefined`})}),`
`,c.jsx(n.p,{children:`Runs the callback synchronously inside the cached detached effect scope and returns its result.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fn: () => T`}),` — Callback to execute inside the detached scope.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`T | undefined`}),` — Callback result, or undefined when the stored scope is inactive.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ EffectScopeGlobal.run(() => 0)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};