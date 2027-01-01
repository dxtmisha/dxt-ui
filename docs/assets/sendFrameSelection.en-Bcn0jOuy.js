import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendFrameSelection - Request frame selection`}),`
`,l.jsx(t.h1,{id:`sendframeselection`,children:l.jsx(t.code,{children:`sendFrameSelection`})}),`
`,l.jsx(t.p,{children:`A utility for requesting the Figma plugin to select a specific frame in the document.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — The ID of the frame to be selected. If not provided or empty, the selection might be cleared.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Select a frame by its ID
sendFrameSelection('12:34')

// Clear or reset selection (depending on plugin implementation)
sendFrameSelection()
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};