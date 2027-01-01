import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/sendFrameStyles - Send frame styles request`}),`
`,l.jsx(n.h1,{id:`sendframestyles`,children:l.jsx(n.code,{children:`sendFrameStyles`})}),`
`,l.jsx(n.p,{children:`A utility for sending a request to the Figma plugin to retrieve style information for specified frames.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`attributes: UiFigmaFrameStylesMessengerAttributes`}),` — The attributes for the request, including frame IDs and options.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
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
`,l.jsx(n.h2,{id:`types`,children:`Types`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerattributes`,children:`UiFigmaFrameStylesMessengerAttributes`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`ids: string | string[]`}),` — Unique frame ID or array of IDs.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`children?: boolean`}),` — (Optional) Whether to include styles of child elements.`]}),`
`]})]})}function r(e={}){let{wrapper:n}={...i(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(o,{...e})}):o(e)}var l;function u(){return(u=e((()=>{l=t(),n(),a()})))()}u();export{r as default};