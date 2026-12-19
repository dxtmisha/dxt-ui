import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma/Functions/fetchTopLevelFrames - Fetch top-level frames`}),`
`,l.jsx(n.h1,{id:`fetchtoplevelframes`,children:l.jsx(n.code,{children:`fetchTopLevelFrames`})}),`
`,l.jsx(n.p,{children:`A utility for retrieving the list of all top-level frames currently present in the Figma document. It facilitates communication between the Figma UI and the plugin side to access the document structure.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (frames: UiFigmaFramesList) => void`}),` — The function executed once the list of top-level frames is received.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`types`,children:`Types`}),`
`,l.jsx(n.h3,{id:`uifigmaframeslist`,children:`UiFigmaFramesList`}),`
`,l.jsxs(n.p,{children:[`An array of `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframesitem`,children:`UiFigmaFramesItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Name of the frame.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Unique identifier of the element.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`image?: Uint8Array | string`}),` — (Optional) The frame's preview image as a byte array or Base64 string.`]}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchTopLevelFrames } from '@dxtmisha/figma'

// Fetch all top-level frames and log their details
fetchTopLevelFrames((frames) => {
console.log('Top-level frames found:', frames.length)

frames.forEach(frame => {
  console.log(\`Frame: \${frame.name} (ID: \${frame.id})\`)
})
})
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};