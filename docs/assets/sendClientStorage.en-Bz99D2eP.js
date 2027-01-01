import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendClientStorage - Save data to client storage`}),`
`,l.jsx(r.h1,{id:`sendclientstorage`,children:l.jsx(r.code,{children:`sendClientStorage`})}),`
`,l.jsx(r.p,{children:`A utility for saving data to Figma's client storage. It sends a message from the UI to the plugin side to store the provided value under a specific name.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Parameters:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`name: string`}),` — The key name in the client storage.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — The data value to be stored.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Storing a simple string
sendClientStorage('user-theme', 'dark')

// 2. Storing an object
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};