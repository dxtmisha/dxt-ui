import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/getFigmaItemByIdOrRoot - Get Figma node or document root`}),`
`,l.jsx(t.h1,{id:`getfigmaitembyidorroot`,children:l.jsx(t.code,{children:`getFigmaItemByIdOrRoot`})}),`
`,l.jsxs(t.p,{children:[`An asynchronous utility that retrieves a Figma node by its ID. If the ID is not provided or the node is not found, it falls back to the document root (`,l.jsx(t.code,{children:`figma.root`}),`). This is useful for operations that can target either a specific element or the entire document.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Parameters:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Optional) The identifier (ID) of the Figma node.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Returns:`}),`
`,l.jsx(t.code,{children:`Promise<T>`}),` — The retrieved Figma node or `,l.jsx(t.code,{children:`figma.root`}),`.`]}),`
`,l.jsx(t.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { getFigmaItemByIdOrRoot } from '@dxtmisha/figma-code'

async function getStorageNode(id?: string) {
// If id is provided, tries to get that node.
// Otherwise, returns figma.root.
const node = await getFigmaItemByIdOrRoot(id)

console.log('Target node name:', node.name)
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};