import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getBindRef - Binding Generation (Reactive)`}),`
`,c.jsx(t.h1,{id:`getbindref`,children:c.jsx(t.code,{children:`getBindRef`})}),`
`,c.jsxs(t.p,{children:[`Reactive version of the `,c.jsx(t.a,{href:`../getBind/getBind.en.mdx`,children:c.jsx(t.code,{children:`getBind`})}),` function for generating properties for a subcomponent based on reactive or normal values. It helps in creating consistent bindings when passing props from a parent to a child component, especially when using Vue's reactive `,c.jsx(t.code,{children:`Ref`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: RefOrNormal<T | R | undefined | null> | null`}),` — Input value. Can be a reactive ref or a normal object containing multiple properties.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: RefOrNormal<ItemList | undefined> | string = {}`}),` — Additional parameters or property names to be merged into the final binding object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — The property name to use for the primary value (defaults to `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — If true, skips the check requiring a primary key in the `,c.jsx(t.code,{children:`value`}),` object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ComputedRef<ConstrBind<R>>`}),` — A reactive computed ref containing the merged properties object ready to be bound (e.g., via `,c.jsx(t.code,{children:`v-bind`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { getBindRef } from '@dxtmisha/functional'

const modelValue = ref('Hello')
const extraProps = { placeholder: 'Type here...' }

// Generates a computed binding: { value: 'Hello', placeholder: 'Type here...' }
const bindings = getBindRef(modelValue, extraProps)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};