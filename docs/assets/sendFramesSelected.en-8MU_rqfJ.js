import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendFramesSelected - Update frame selection state`}),`
`,l.jsx(r.h1,{id:`sendframesselected`,children:l.jsx(r.code,{children:`sendFramesSelected`})}),`
`,l.jsx(r.p,{children:`A utility for notifying the Figma plugin to update the selection state of a specific frame. This is typically used to add or remove frames from a multi-selection list managed by the plugin.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Parameters:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id: string`}),` — The ID of the frame.`]}),`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`selected: boolean`}),` — The desired selection state (true to select, false to deselect).`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFramesSelected } from '@dxtmisha/figma'

// Add a frame to the selection
sendFramesSelected('12:34', true)

// Remove a frame from the selection
sendFramesSelected('12:34', false)
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};