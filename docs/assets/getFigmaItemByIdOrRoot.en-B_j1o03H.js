import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/en/figma-code/Functions/getFigmaItemByIdOrRoot - Get Figma node or document root`}),`
`,l.jsx(n.h1,{id:`getfigmaitembyidorroot`,children:l.jsx(n.code,{children:`getFigmaItemByIdOrRoot`})}),`
`,l.jsxs(n.p,{children:[`An asynchronous utility that retrieves a Figma node by its ID. If the ID is not provided or the node is not found, it falls back to the document root (`,l.jsx(n.code,{children:`figma.root`}),`). This is useful for operations that can target either a specific element or the entire document.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Parameters:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Optional) The identifier (ID) of the Figma node.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Returns:`}),`
`,l.jsx(n.code,{children:`Promise<T>`}),` — The retrieved Figma node or `,l.jsx(n.code,{children:`figma.root`}),`.`]}),`
`,l.jsx(n.h2,{id:`examples`,children:`Examples`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { getFigmaItemByIdOrRoot } from '@dxtmisha/figma-code'

async function getStorageNode(id?: string) {
// If id is provided, tries to get that node.
// Otherwise, returns figma.root.
const node = await getFigmaItemByIdOrRoot(id)

console.log('Target node name:', node.name)
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};