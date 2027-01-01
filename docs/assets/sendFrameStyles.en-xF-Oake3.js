import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendFrameStyles - Send frame styles request`}),`
`,l.jsx(t.h1,{id:`sendframestyles`,children:l.jsx(t.code,{children:`sendFrameStyles`})}),`
`,l.jsx(t.p,{children:`A utility for sending a request to the Figma plugin to retrieve style information for specified frames.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`attributes: UiFigmaFrameStylesMessengerAttributes`}),` — The attributes for the request, including frame IDs and options.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { sendFrameStyles } from '@dxtmisha/figma'

// Request styles for a specific frame
sendFrameStyles({
ids: '12:34'
})

// Request styles for multiple frames including children
sendFrameStyles({
ids: ['12:34', '56:78'],
children: true
})
`}),`
`,l.jsx(t.h2,{id:`types`,children:`Types`}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerattributes`,children:`UiFigmaFrameStylesMessengerAttributes`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`ids: string | string[]`}),` — Unique frame ID or array of IDs.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`children?: boolean`}),` — (Optional) Whether to include styles of child elements.`]}),`
`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};