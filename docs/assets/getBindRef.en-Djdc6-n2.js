import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/getBindRef - Binding Generation (Reactive)`}),`
`,c.jsx(n.h1,{id:`getbindref`,children:c.jsx(n.code,{children:`getBindRef`})}),`
`,c.jsxs(n.p,{children:[`Reactive version of the `,c.jsx(n.a,{href:`../getBind/getBind.en.mdx`,children:c.jsx(n.code,{children:`getBind`})}),` function for generating properties for a subcomponent based on reactive or normal values. It helps in creating consistent bindings when passing props from a parent to a child component, especially when using Vue's reactive `,c.jsx(n.code,{children:`Ref`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Input value. Can be a reactive ref or a normal object containing multiple properties.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Additional parameters or property names to be merged into the final binding object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — The property name to use for the primary value (defaults to `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — If true, skips the check requiring a primary key in the `,c.jsx(n.code,{children:`value`}),` object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ComputedRef<ConstrBind<R>>`}),` — A reactive computed ref containing the merged properties object ready to be bound (e.g., via `,c.jsx(n.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Hello')
const extraProps = { placeholder: 'Type here...' }

// Generates a computed binding: { value: 'Hello', placeholder: 'Type here...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};