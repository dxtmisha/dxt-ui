import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/9. Search List`}),`
`,c.jsx(t.h1,{id:`search-list`,children:`Search List`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchList`}),` class is a powerful tool for organizing reactive search and filtering within object arrays. It encapsulates matcher logic, query state management, and result formatting, including match highlighting.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

const data = [
  { id: 1, name: 'Apple', Category: 'Fruit' },
  { id: 2, name: 'Banana', Category: 'Fruit' }
]

// 1. Initializing search on 'name' and 'Category' fields
const search = new SearchList(data, ['name', 'Category'])

// 2. Setting the search value
search.setValue('app')

// 3. Retrieving the filtered list
const results = search.to()
// [{ item: { id: 1, ... }, selected: true, ... }]
`})}),`
`,c.jsx(t.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(t.p,{children:`You can dynamically change both the data list and the set of search columns without needing to restart the search logic.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`// Updating the data list
search.setList(newData)

// Changing target columns
search.setColumns(['Category'])
`})}),`
`,c.jsx(t.h2,{id:`fine-tuning`,children:`Fine-Tuning`}),`
`,c.jsxs(t.p,{children:[`Search behavior can be managed via options, such as forcing the system to return all items while marking matches with a `,c.jsx(t.code,{children:`selected`}),` flag.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Return the entire list, not just matches
})

search.setValue('apple')
const list = search.to() 
// list will contain all items, but 'Apple' will have selected: true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};