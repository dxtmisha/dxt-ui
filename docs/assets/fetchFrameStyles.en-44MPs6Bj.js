import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma/Functions/fetchFrameStyles - Fetch frame styles`}),`
`,l.jsx(t.h1,{id:`fetchframestyles`,children:l.jsx(t.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(t.p,{children:`A utility for retrieving style information for specified frames from the Figma plugin. It allows access to CSS styles, JSON data, and text content for nodes and their children.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — The function executed once the style data for the requested frames is received.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchFrameStyles } from '@dxtmisha/figma'

// Fetch styles for frames and log the result
fetchFrameStyles((response) => {
response.forEach(item => {
  console.log('Frame ID:', item.id)
  console.log('Style data:', item.data)
})
})
`}),`
`,l.jsx(t.h2,{id:`types`,children:`Types`}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(t.p,{children:[`An array of `,l.jsx(t.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),` objects.`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Unique frame identifier.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`data: UiFigmaFrameStylesList`}),` — List of style data for the frame.`]}),`
`]}),`
`,l.jsx(t.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(t.p,{children:[`Extends `,l.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Frame name.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id: string`}),` — Unique element identifier.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Optional) Compact node data in JSON format.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`text?: string`}),` — (Optional) Text content (for text nodes).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Optional) Map of CSS styles for the element.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Optional) Map of CSS styles for children elements.`]}),`
`]})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};