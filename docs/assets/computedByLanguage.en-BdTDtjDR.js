import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/computedByLanguage - Language-aware computed property`}),`
`,c.jsx(t.h1,{id:`computedbylanguage`,children:c.jsx(t.code,{children:`computedByLanguage`})}),`
`,c.jsx(t.p,{children:`Creates a reactive computed property that automatically recalculates when the current language or dependencies within the getters change.`}),`
`,c.jsx(t.h3,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(t.p,{children:`The function performs checks in the following order:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Language Check`}),`: Verifies that a language is set via `,c.jsx(t.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Conditions Check`}),`: If the `,c.jsx(t.code,{children:`conditions`}),` parameter is provided, it is called for an additional check (e.g., checking permissions or data loading state).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Primary Getter Execution`}),`: If both checks above pass, the `,c.jsx(t.code,{children:`getter`}),` is called. If it returns a value (not `,c.jsx(t.code,{children:`undefined`}),`), that value becomes the result.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fallback Option`}),`: If any of the checks fail or the `,c.jsx(t.code,{children:`getter`}),` returns `,c.jsx(t.code,{children:`undefined`}),`, the `,c.jsx(t.code,{children:`getterNone`}),` is executed/returned.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: ComputedGetter<T>`}),` — The primary logic for obtaining the value. Called only if the language is set and conditions are met.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getterNone?: D | (() => D)`}),` — A fallback value or a function returning it. Acts as "Plan B". Default: `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: () => boolean`}),` — A condition function. Acts as a gatekeeper: if it returns `,c.jsx(t.code,{children:`false`}),`, the main `,c.jsx(t.code,{children:`getter`}),` will not even be triggered.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Options used for debugging reactive computations, supported by Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — A reactive computed property.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
import { ref } from 'vue'

// Basic usage
const label = computedByLanguage(() => translateKey('hello'))

// With a fallback value
const title = computedByLanguage(
  () => translateKey('page.title'),
  () => 'Untitled'
)

// With an additional condition
const isReady = ref(true)
const content = computedByLanguage(
  () => translateKey('content'),
  () => 'Loading...',
  () => isReady.value
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};