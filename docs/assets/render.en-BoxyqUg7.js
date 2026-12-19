import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/render - Component Rendering with Keys`}),`
`,c.jsx(n.h1,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`A wrapper around Vue's `,c.jsx(n.code,{children:`h`}),` (hyperscript) function that automatically generates component keys from stable identifiers.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: Parameters<typeof h>[0]`}),` — The name, tag, or component definition to render.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — The properties to pass to the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`children?: RawChildren | RawSlots`}),` — The children or slots of the component.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — An optional index or identifier to use for key generation.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`VNode`}),` — The rendered virtual node.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { render } from '@dxtmisha/functional'

// Renders a div with an automatically generated key
const vnode = render('div', { class: 'container' }, 'Hello World')
// key => 'div'

// Renders a component with a specific index for key generation
const item = render('my-component', { data: itemData }, null, 'item-1')
// key => 'my-component.item-1'
`})}),`
`,c.jsx(n.h3,{id:`key-generation`,children:`Key Generation`}),`
`,c.jsxs(n.p,{children:[`An explicit `,c.jsx(n.code,{children:`props.key`}),` is preserved. Otherwise, the key is generated from these identifiers in order; a string component name has no leading dot, and subsequent identifiers are appended with dots:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` — if `,c.jsx(n.code,{children:`name`}),` is a string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.index`})}),` — from the fourth argument of `,c.jsx(n.code,{children:`render`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.index`})}),` — if provided as a string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`.props.id`})}),` — if an ID is specified in `,c.jsx(n.code,{children:`props`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS classes do not affect the generated key, so changing them preserves the DOM node and component state. An intentional change to an explicit `,c.jsx(n.code,{children:`props.key`}),` can still replace the node. Supply unique stable keys or identifiers for sibling list items; the component name alone does not guarantee uniqueness.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};