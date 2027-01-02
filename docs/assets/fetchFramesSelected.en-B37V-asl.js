import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchFramesSelected - Fetch selected frames`}),`
`,l.jsx(t.h1,{id:`fetchframesselected`,children:l.jsx(t.code,{children:`fetchFramesSelected`})}),`
`,l.jsx(t.p,{children:`A utility for retrieving the IDs of currently selected frames from the Figma plugin. It facilitates communication between the Figma UI and the plugin side to access the user's current selection.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (selected: string[]) => void`}),` — The function executed once the list of selected frame IDs is received.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFramesSelected } from '@dxtmisha/figma'

// Fetch selected frames and log their IDs
fetchFramesSelected((selectedIds) => {
if (selectedIds.length === 0) {
  console.log('No frames selected')
} else {
  console.log('Selected frame IDs:', selectedIds)
}
})
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};