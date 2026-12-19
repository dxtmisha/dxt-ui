import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/Functions/getIndexForRender - Key Generation for Rendering`}),`
`,c.jsx(n.h1,{id:`getindexforrender`,children:c.jsx(n.code,{children:`getIndexForRender`})}),`
`,c.jsxs(n.p,{children:[`Generates a composite component `,c.jsx(n.code,{children:`key`}),` from its name, indexes, and id. Identifiers are appended with dots; CSS classes are ignored.`]}),`
`,c.jsx(n.h3,{id:`parameters`,children:`Parameters:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — Component name or tag (the key base).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: T`}),` — Component properties (used to extract `,c.jsx(n.code,{children:`index`}),` and `,c.jsx(n.code,{children:`id`}),`; `,c.jsx(n.code,{children:`class`}),` does not affect the key).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index?: string`}),` — An optional external index.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`returns`,children:`Returns:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`string | undefined`}),` — The generated composite key, or `,c.jsx(n.code,{children:`undefined`}),` if no key could be generated.`]}),`
`,c.jsx(n.h3,{id:`generation-examples`,children:`Generation Examples:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getIndexForRender } from '@dxtmisha/functional'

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
`,c.jsx(n.h3,{id:`key-assembly-logic`,children:`Key Assembly Logic`}),`
`,c.jsx(n.p,{children:`The key is assembled in a chain:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`name`})}),` (if `,c.jsx(n.code,{children:`name`}),` is a string, without a leading dot)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .index`}),` (if the `,c.jsx(n.code,{children:`index`}),` argument is passed)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.index`}),` (if present in properties and is a string)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`+ .props.id`}),` (if present in properties)`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`CSS classes and styles do not participate in key generation. Changing presentation must preserve node identity, focus, and component state. For sibling list items, supply distinct stable identifiers through `,c.jsx(n.code,{children:`props.key`}),`, `,c.jsx(n.code,{children:`index`}),`, or `,c.jsx(n.code,{children:`props.id`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};