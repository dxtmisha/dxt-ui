import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchTopLevelFrames - Fetch top-level frames`}),`
`,l.jsx(t.h1,{id:`fetchtoplevelframes`,children:l.jsx(t.code,{children:`fetchTopLevelFrames`})}),`
`,l.jsx(t.p,{children:`A utility for retrieving the list of all top-level frames currently present in the Figma document. It facilitates communication between the Figma UI and the plugin side to access the document structure.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (frames: UiFigmaFramesList) => void`}),` — The function executed once the list of top-level frames is received.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`types`,children:`Types`}),`
`,l.jsx(t.h3,{id:`uifigmaframeslist`,children:`UiFigmaFramesList`}),`
`,l.jsxs(t.p,{children:[`An array of `,l.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsx(t.h3,{id:`uifigmaframesitem`,children:`UiFigmaFramesItem`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Name of the frame.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Unique identifier of the element.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`image?: Uint8Array | string`}),` — (Optional) The frame's preview image as a byte array or Base64 string.`]}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchTopLevelFrames } from '@dxtmisha/figma'

// Fetch all top-level frames and log their details
fetchTopLevelFrames((frames) => {
console.log('Top-level frames found:', frames.length)

frames.forEach(frame => {
  console.log(\`Frame: \${frame.name} (ID: \${frame.id})\`)
})
})
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};