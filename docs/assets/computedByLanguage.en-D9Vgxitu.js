import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/computedByLanguage - Language-aware computed property`}),`
`,c.jsx(n.h1,{id:`computedbylanguage`,children:c.jsx(n.code,{children:`computedByLanguage`})}),`
`,c.jsx(n.p,{children:`Creates a reactive computed property that automatically recalculates when the current language or dependencies within the getters change.`}),`
`,c.jsx(n.h3,{id:`how-it-works`,children:`How it works`}),`
`,c.jsx(n.p,{children:`The function performs checks in the following order:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Language Check`}),`: Verifies that a language is set via `,c.jsx(n.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Conditions Check`}),`: If the `,c.jsx(n.code,{children:`conditions`}),` parameter is provided, it is called for an additional check (e.g., checking permissions or data loading state).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Primary Getter Execution`}),`: If both checks above pass, the `,c.jsx(n.code,{children:`getter`}),` is called. If it returns a value (not `,c.jsx(n.code,{children:`undefined`}),`), that value becomes the result.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fallback Option`}),`: If any of the checks fail or the `,c.jsx(n.code,{children:`getter`}),` returns `,c.jsx(n.code,{children:`undefined`}),`, the `,c.jsx(n.code,{children:`getterNone`}),` is executed/returned.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: ComputedGetter<T>`}),` — The primary logic for obtaining the value. Called only if the language is set and conditions are met.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getterNone?: D | (() => D)`}),` — A fallback value or a function returning it. Acts as "Plan B". Default: `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: () => boolean`}),` — A condition function. Acts as a gatekeeper: if it returns `,c.jsx(n.code,{children:`false`}),`, the main `,c.jsx(n.code,{children:`getter`}),` will not even be triggered.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Options used for debugging reactive computations, supported by Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — A reactive computed property.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};