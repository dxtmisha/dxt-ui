import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendStorage - Save data to shared storage`}),`
`,l.jsx(t.h1,{id:`sendstorage`,children:l.jsx(t.code,{children:`sendStorage`})}),`
`,l.jsx(t.p,{children:`A utility for saving data to Figma's shared storage. Unlike client storage, this data can be shared and associated with specific identifiers (e.g., node IDs).`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — The name of the storage.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — The data value to be stored.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Optional) An identifier to associate the data with a specific object (e.g., node ID).`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendStorage } from '@dxtmisha/figma'

// 1. Storing global data
sendStorage('app-config', { version: '1.0.0' })

// 2. Storing data for a specific node
sendStorage('node-custom-data', { label: 'Header' }, '12:34')
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};