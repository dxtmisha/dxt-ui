import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/getFigmaItemById - Get Figma item by ID`}),`
`,l.jsx(t.h1,{id:`getfigmaitembyid`,children:l.jsx(t.code,{children:`getFigmaItemById`})}),`
`,l.jsxs(t.p,{children:[`An asynchronous utility for retrieving a Figma node by its ID and wrapping it in a `,l.jsx(t.code,{children:`FigmaItem`}),` class instance. This simplifies further interactions with the node, such as type checking, selection, or exporting.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — The identifier (ID) of the Figma node.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`Promise<FigmaItem | undefined>`}),` — A `,l.jsx(t.code,{children:`FigmaItem`}),` instance wrapping the node, or `,l.jsx(t.code,{children:`undefined`}),` if the node was not found.`]}),`
`,l.jsx(t.h2,{id:`types`,children:`Types`}),`
`,l.jsx(t.h3,{id:`figmaitem`,children:`FigmaItem`}),`
`,l.jsx(t.p,{children:`A wrapper class for Figma nodes that provides high-level methods for:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[`Checking node types (`,l.jsx(t.code,{children:`isFrame()`}),`, `,l.jsx(t.code,{children:`isText()`}),`, etc.).`]}),`
`,l.jsx(t.li,{children:`Accessing parents and children.`}),`
`,l.jsx(t.li,{children:`Exporting to various formats.`}),`
`,l.jsx(t.li,{children:`Managing selection and viewport focus.`}),`
`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};