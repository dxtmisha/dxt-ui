import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/setRef - Value Update`}),`
`,c.jsx(r.h1,{id:`setref`,children:c.jsx(r.code,{children:`setRef`})}),`
`,c.jsxs(r.p,{children:[`A utility function that updates the value of a reactive `,c.jsx(r.code,{children:`Ref`}),`. It includes a built-in check to ensure that the update only occurs if the new value is different from the current one, preventing unnecessary reactivity triggers.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`item: Ref<T>`}),` — The reactive `,c.jsx(r.code,{children:`Ref`}),` element to be updated.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`value: T`}),` — The new value to assign to the `,c.jsx(r.code,{children:`Ref`}),`.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`void`})]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { setRef } from '@dxtmisha/functional'

const status = ref('idle')

// Updates the value to 'loading'
setRef(status, 'loading')

// This call will be ignored because the value is already 'loading'
setRef(status, 'loading')
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};