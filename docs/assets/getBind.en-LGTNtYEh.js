import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/getBind - Binding Generation`}),`
`,c.jsx(n.h1,{id:`getbind`,children:c.jsx(n.code,{children:`getBind`})}),`
`,c.jsx(n.p,{children:`Base utility function for generating a properties object for a subcomponent based on normal (non-reactive) values. It handles various input types and ensures a consistent structure for property binding.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: T | R | undefined | null`}),` — The input value to be bound. Can be a primitive or an object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nameExtra: ItemList | string | undefined = {}`}),` — Additional properties to merge or the name of the property to use if `,c.jsx(n.code,{children:`value`}),` is not an object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string = 'value'`}),` — The default property name (defaults to `,c.jsx(n.code,{children:`'value'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`except: boolean = false`}),` — If true, skips the check requiring a primary key in the `,c.jsx(n.code,{children:`value`}),` object.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`ConstrBind<R>`}),` — An object containing the properties ready for binding.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getBind } from '@dxtmisha/functional'

// Case 1: Simple value
const bind1 = getBind('Hello', {}, 'label') 
// Result: { label: 'Hello' }

// Case 2: Object with extra properties
const bind2 = getBind({ id: 1 }, { class: 'active' }, 'id')
// Result: { class: 'active', id: 1 }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};