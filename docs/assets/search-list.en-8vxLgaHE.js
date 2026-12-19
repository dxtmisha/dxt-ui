import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/9. Search List`}),`
`,c.jsx(n.h1,{id:`search-list`,children:`Search List`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchList`}),` class is a powerful tool for organizing reactive search and filtering within object arrays. It encapsulates matcher logic, query state management, and result formatting, including match highlighting.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { SearchList } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`data-management`,children:`Data Management`}),`
`,c.jsx(n.p,{children:`You can dynamically change both the data list and the set of search columns without needing to restart the search logic.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// Updating the data list
search.setList(newData)

// Changing target columns
search.setColumns(['Category'])
`})}),`
`,c.jsx(n.h2,{id:`fine-tuning`,children:`Fine-Tuning`}),`
`,c.jsxs(n.p,{children:[`Search behavior can be managed via options, such as forcing the system to return all items while marking matches with a `,c.jsx(n.code,{children:`selected`}),` flag.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const search = new SearchList(data, ['name'], '', {
  returnEverything: true // Return the entire list, not just matches
})

search.setValue('apple')
const list = search.to() 
// list will contain all items, but 'Apple' will have selected: true
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};