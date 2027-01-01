import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendClientStorage - Save data to client storage`}),`
`,l.jsx(t.h1,{id:`sendclientstorage`,children:l.jsx(t.code,{children:`sendClientStorage`})}),`
`,l.jsx(t.p,{children:`A utility for saving data to Figma's client storage. It sends a message from the UI to the plugin side to store the provided value under a specific name.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — The key name in the client storage.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — The data value to be stored.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Storing a simple string
sendClientStorage('user-theme', 'dark')

// 2. Storing an object
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};