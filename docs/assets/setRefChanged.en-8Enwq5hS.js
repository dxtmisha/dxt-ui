import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/setRefChanged - Value Update with Change Status`}),`
`,c.jsx(n.h1,{id:`setrefchanged`,children:c.jsx(n.code,{children:`setRefChanged`})}),`
`,c.jsxs(n.p,{children:[`A utility function that updates the value of a reactive `,c.jsx(n.code,{children:`Ref`}),` only when the new value differs from the current one, and returns a `,c.jsx(n.strong,{children:`boolean`}),` indicating whether an update actually occurred. This prevents unnecessary reactivity triggers while making it easy to guard follow-up side effects (such as emitting events or syncing models).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<T>`}),` — The reactive `,c.jsx(n.code,{children:`Ref`}),` element to be updated.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — The new value to assign to the `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if the `,c.jsx(n.code,{children:`Ref`}),` value was updated, or `,c.jsx(n.code,{children:`false`}),` if the new value was strictly equal (`,c.jsx(n.code,{children:`===`}),`) to the current value.`]}),`
`,c.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRefChanged } from '@dxtmisha/functional'

const activeSlide = ref(1)

// Updates the value to 2 and returns true
if (setRefChanged(activeSlide, 2)) {
  // Emit event only when the value actually changed
}

// Returns false without triggering reactivity because the value is already 2
setRefChanged(activeSlide, 2)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};