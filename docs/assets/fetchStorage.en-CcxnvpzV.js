import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchStorage - Fetch shared storage data`}),`
`,l.jsx(n.h1,{id:`fetchstorage`,children:l.jsx(n.code,{children:`fetchStorage`})}),`
`,l.jsx(n.p,{children:`A utility for fetching data from Figma's shared storage. Unlike client storage, this data can be shared and associated with specific identifiers (e.g., node IDs).`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — The name of the storage.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: T) => void`}),` — The function executed once the data is retrieved.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Optional) An identifier to distinguish data within the same storage name.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue?: T`}),` — (Optional) A default value returned if the storage key does not exist.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isOnce: boolean = true`}),` — If `,l.jsx(n.code,{children:`true`}),`, the callback will be executed only once.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchStorage } from '@dxtmisha/figma'

// 1. Basic usage
fetchStorage<string>('project-status', (status) => {
console.log('Status:', status)
}, undefined, 'active')

// 2. Fetching data for a specific node
const nodeId = '12:34'
fetchStorage<object>('node-metadata', (data) => {
console.log('Node metadata:', data)
}, nodeId)

// 3. Persistent subscription
fetchStorage<number>('global-counter', (count) => {
console.log('Counter update:', count)
}, undefined, 0, false)
`})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};