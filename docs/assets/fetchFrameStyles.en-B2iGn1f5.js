import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma/Functions/fetchFrameStyles - Fetch frame styles`}),`
`,l.jsx(n.h1,{id:`fetchframestyles`,children:l.jsx(n.code,{children:`fetchFrameStyles`})}),`
`,l.jsx(n.p,{children:`A utility for retrieving style information for specified frames from the Figma plugin. It allows access to CSS styles, JSON data, and text content for nodes and their children.`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: UiFigmaFrameStylesMessengerResponse) => void`}),` — The function executed once the style data for the requested frames is received.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { fetchFrameStyles } from '@dxtmisha/figma'

// Fetch styles for frames and log the result
fetchFrameStyles((response) => {
response.forEach(item => {
  console.log('Frame ID:', item.id)
  console.log('Style data:', item.data)
})
})
`}),`
`,l.jsx(n.h2,{id:`types`,children:`Types`}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponse`,children:`UiFigmaFrameStylesMessengerResponse`}),`
`,l.jsxs(n.p,{children:[`An array of `,l.jsx(n.code,{children:`UiFigmaFrameStylesMessengerResponseItem`}),` objects.`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesmessengerresponseitem`,children:`UiFigmaFrameStylesMessengerResponseItem`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Unique frame identifier.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`data: UiFigmaFrameStylesList`}),` — List of style data for the frame.`]}),`
`]}),`
`,l.jsx(n.h3,{id:`uifigmaframestylesitem`,children:`UiFigmaFrameStylesItem`}),`
`,l.jsxs(n.p,{children:[`Extends `,l.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Frame name.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id: string`}),` — Unique element identifier.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`json?: UiFigmaFrameStylesData`}),` — (Optional) Compact node data in JSON format.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`text?: string`}),` — (Optional) Text content (for text nodes).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`styles?: UiFigmaFrameStylesCssItem`}),` — (Optional) Map of CSS styles for the element.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`childrenStyles?: UiFigmaFrameStylesCssList`}),` — (Optional) Map of CSS styles for children elements.`]}),`
`]})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};