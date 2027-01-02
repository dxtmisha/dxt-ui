import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getBind - Binding Generation`}),`
`,c.jsx(t.h1,{id:`getbind`,children:c.jsx(t.code,{children:`getBind`})}),`
`,c.jsx(t.p,{children:`Base utility function for generating a properties object for a subcomponent based on normal (non-reactive) values. It handles various input types and ensures a consistent structure for property binding.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: T | R | undefined | null`}),` — The input value to be bound. Can be a primitive or an object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Additional properties to merge or the name of the property to use if `,c.jsx(t.code,{children:`value`}),` is not an object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string = 'value'`}),` — The default property name (defaults to `,c.jsx(t.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`except: boolean = false`}),` — If true, skips the check requiring a primary key in the `,c.jsx(t.code,{children:`value`}),` object.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`ConstrBind<R>`}),` — An object containing the properties ready for binding.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Case 1: Simple value
const bind1 = getBind('Hello', {}, 'label') 
// Result: { label: 'Hello' }

// Case 2: Object with extra properties
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Result: { class: 'active', id: 1 }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};