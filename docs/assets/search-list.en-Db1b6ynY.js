import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/9. Search List`}),`
`,c.jsx(r.h1,{id:`search-list`,children:`Search List`}),`
`,c.jsxs(r.p,{children:[`The `,c.jsx(r.code,{children:`SearchList`}),` class is a powerful tool for organizing reactive search and filtering within object arrays. It encapsulates matcher logic, query state management, and result formatting, including match highlighting.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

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
`,c.jsx(r.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(r.p,{children:`You can dynamically change both the data list and the set of search columns without needing to restart the search logic.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`// Updating the data list
search.setList(newData)

// Changing target columns
search.setColumns(['Category'])
`})}),`
`,c.jsx(r.h2,{id:`fine-tuning`,children:`Fine-Tuning`}),`
`,c.jsxs(r.p,{children:[`Search behavior can be managed via options, such as forcing the system to return all items while marking matches with a `,c.jsx(r.code,{children:`selected`}),` flag.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Return the entire list, not just matches
})

search.setValue('apple')
const list = search.to() 
// list will contain all items, but 'Apple' will have selected: true
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};