import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/render - Component Rendering with Keys`}),`
`,c.jsx(t.h1,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`A wrapper around Vue's `,c.jsx(t.code,{children:`h`}),` (hyperscript) function that automatically generates component keys from stable identifiers.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: Parameters<typeof h>[0]`}),` — The name, tag, or component definition to render.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — The properties to pass to the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`children?: RawChildren | RawSlots`}),` — The children or slots of the component.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — An optional index or identifier to use for key generation.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`VNode`}),` — The rendered virtual node.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Renders a div with an automatically generated key
const vnode = render('div', { class: 'container' }, 'Hello World')
// key => 'div'

// Renders a component with a specific index for key generation
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(t.h3,{id:`key-generation`,children:`Key Generation`}),`
`,c.jsxs(t.p,{children:[`An explicit `,c.jsx(t.code,{children:`props.key`}),` is preserved. Otherwise, the key is generated from these identifiers in order; a string component name has no leading dot, and subsequent identifiers are appended with dots:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` — if `,c.jsx(t.code,{children:`name`}),` is a string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.index`})}),` — from the fourth argument of `,c.jsx(t.code,{children:`render`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.index`})}),` — if provided as a string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`.props.id`})}),` — if an ID is specified in `,c.jsx(t.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS classes do not affect the generated key, so changing them preserves the DOM node and component state. An intentional change to an explicit `,c.jsx(t.code,{children:`props.key`}),` can still replace the node. Supply unique stable keys or identifiers for sibling list items; the component name alone does not guarantee uniqueness.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};