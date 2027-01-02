import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Functions/getIndexForRender - Key Generation for Rendering`}),`
`,c.jsx(t.h1,{id:`getindexforrender`,children:c.jsx(t.code,{children:`getIndexForRender`})}),`
`,c.jsxs(t.p,{children:[`Generates a composite component `,c.jsx(t.code,{children:`key`}),` from its name, indexes, and id. Identifiers are appended with dots; CSS classes are ignored.`]}),`
`,c.jsx(t.h3,{id:`parameters`,children:`Parameters:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: unknown`}),` — Component name or tag (the key base).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: T`}),` — Component properties (used to extract `,c.jsx(t.code,{children:`index`}),` and `,c.jsx(t.code,{children:`id`}),`; `,c.jsx(t.code,{children:`class`}),` does not affect the key).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index?: string`}),` — An optional external index.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`returns`,children:`Returns:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`string | undefined`}),` — The generated composite key, or `,c.jsx(t.code,{children:`undefined`}),` if no key could be generated.`]}),`
`,c.jsx(t.h3,{id:`generation-examples`,children:`Generation Examples:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

// 1. Name only
getIndexForRender('li') 
// => 'li'

// 2. Name + external index
getIndexForRender('div', {}, 'row-1') 
// => 'div.row-1'

// 3. Name + index from props + id (class is ignored)
getIndexForRender('button', { 
  index: 'primary', 
  class: 'btn-large', 
  id: 'submit-01' 
}) 
// => 'button.primary.submit-01'

// 4. Full set (external argument + everything from props)
getIndexForRender('span', { 
  index: 'p-idx', 
  class: 'text-red', 
  id: 'id-99' 
}, 'arg-idx') 
// => 'span.arg-idx.p-idx.id-99'

// 5. Empty case
getIndexForRender(undefined)
// => undefined
`})}),`
`,c.jsx(t.h3,{id:`key-assembly-logic`,children:`Key Assembly Logic`}),`
`,c.jsx(t.p,{children:`The key is assembled in a chain:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`name`})}),` (if `,c.jsx(t.code,{children:`name`}),` is a string, without a leading dot)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .index`}),` (if the `,c.jsx(t.code,{children:`index`}),` argument is passed)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.index`}),` (if present in properties and is a string)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`+ .props.id`}),` (if present in properties)`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`CSS classes and styles do not participate in key generation. Changing presentation must preserve node identity, focus, and component state. For sibling list items, supply distinct stable identifiers through `,c.jsx(t.code,{children:`props.key`}),`, `,c.jsx(t.code,{children:`index`}),`, or `,c.jsx(t.code,{children:`props.id`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};