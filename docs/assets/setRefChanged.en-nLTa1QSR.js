import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/setRefChanged - Value Update with Change Status`}),`
`,c.jsx(t.h1,{id:`setrefchanged`,children:c.jsx(t.code,{children:`setRefChanged`})}),`
`,c.jsxs(t.p,{children:[`A utility function that updates the value of a reactive `,c.jsx(t.code,{children:`Ref`}),` only when the new value differs from the current one, and returns a `,c.jsx(t.strong,{children:`boolean`}),` indicating whether an update actually occurred. This prevents unnecessary reactivity triggers while making it easy to guard follow-up side effects (such as emitting events or syncing models).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<T>`}),` — The reactive `,c.jsx(t.code,{children:`Ref`}),` element to be updated.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — The new value to assign to the `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if the `,c.jsx(t.code,{children:`Ref`}),` value was updated, or `,c.jsx(t.code,{children:`false`}),` if the new value was strictly equal (`,c.jsx(t.code,{children:`===`}),`) to the current value.`]}),`
`,c.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Updates the value to 2 and returns true
if (setRefChanged(activeSlide, 2)) {
  // Emit event only when the value actually changed
}

// Returns false without triggering reactivity because the value is already 2
setRefChanged(activeSlide, 2)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};