import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendFrameSelection - Request frame selection`}),`
`,l.jsx(r.h1,{id:`sendframeselection`,children:l.jsx(r.code,{children:`sendFrameSelection`})}),`
`,l.jsx(r.p,{children:`A utility for requesting the Figma plugin to select a specific frame in the document.`}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Parameters:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`id?: string`}),` — The ID of the frame to be selected. If not provided or empty, the selection might be cleared.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Returns:`}),`
`,l.jsx(r.code,{children:`void`})]}),`
`,l.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameSelection } from '@dxtmisha/figma'

// Select a frame by its ID
sendFrameSelection('12:34')

// Clear or reset selection (depending on plugin implementation)
sendFrameSelection()
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};