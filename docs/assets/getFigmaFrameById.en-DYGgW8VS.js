import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Functions/getFigmaFrameById - Get FigmaFrame by ID`}),`
`,c.jsx(r.h1,{id:`getfigmaframebyid`,children:c.jsx(r.code,{children:`getFigmaFrameById`})}),`
`,c.jsxs(r.p,{children:[`Returns a `,c.jsx(r.code,{children:`FigmaFrame`}),` object by its identifier.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Parameters:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`id?: string`}),` — The identifier (ID) of the Figma node.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Returns:`}),`
`,c.jsx(r.code,{children:`Promise<FigmaFrame | undefined>`}),` — A `,c.jsx(r.code,{children:`FigmaFrame`}),` object or `,c.jsx(r.code,{children:`undefined`}),` if the node was not found.`]}),`
`,c.jsx(r.h2,{id:`examples`,children:`Examples`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getFigmaFrameById } from '@dxtmisha/figma-code'

async function analyzeFrame(frameId: string) {
  const frame = await getFigmaFrameById(frameId)

  if (frame) {
    const info = await frame.getMainItemsInfo()
    console.log('Main items in frame:', info)
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};