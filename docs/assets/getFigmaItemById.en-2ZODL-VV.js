import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma-code/Functions/getFigmaItemById - Get Figma item by ID`}),`
`,l.jsx(n.h1,{id:`getfigmaitembyid`,children:l.jsx(n.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(n.p,{children:[`An asynchronous utility for retrieving a Figma node by its ID and wrapping it in a `,l.jsx(n.code,{children:`FigmaItem`}),` class instance. This simplifies further interactions with the node, such as type checking, selection, or exporting.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — The identifier (ID) of the Figma node.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`Promise<FigmaItem | undefined>`}),` — A `,l.jsx(n.code,{children:`FigmaItem`}),` instance wrapping the node, or `,l.jsx(n.code,{children:`undefined`}),` if the node was not found.`]}),`
`,l.jsx(n.h2,{id:`types`,children:`Types`}),`
`,l.jsx(n.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(n.p,{children:`A wrapper class for Figma nodes that provides high-level methods for:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[`Checking node types (`,l.jsx(n.code,{children:`isFrame()`}),`, `,l.jsx(n.code,{children:`isText()`}),`, etc.).`]}),`
`,l.jsx(n.li,{children:`Accessing parents and children.`}),`
`,l.jsx(n.li,{children:`Exporting to various formats.`}),`
`,l.jsx(n.li,{children:`Managing selection and viewport focus.`}),`
`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getFigmaItemById } from '@dxtmisha/figma-code'

async function highlightFrame(frameId: string) {
const item = await getFigmaItemById(frameId)

if (item && item.isFrame()) {
  item.toSelection()
  console.log('Selected frame:', item.getName())
} else {
  console.log('Frame not found or is not a frame node')
}
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};