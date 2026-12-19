import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma/Functions/sendClientStorage - Save data to client storage`}),`
`,l.jsx(n.h1,{id:`sendclientstorage`,children:l.jsx(n.code,{children:`sendClientStorage`})}),`
`,l.jsx(n.p,{children:`A utility for saving data to Figma's client storage. It sends a message from the UI to the plugin side to store the provided value under a specific name.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — The key name in the client storage.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — The data value to be stored.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { sendClientStorage } from '@dxtmisha/figma'

// 1. Storing a simple string
sendClientStorage('user-theme', 'dark')

// 2. Storing an object
sendClientStorage('settings', { notifications: true, zoom: 100 })
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};