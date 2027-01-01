import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Functions/getFigmaFrameById - Lấy FigmaFrame bằng ID`}),`
`,c.jsx(r.h1,{id:`getfigmaframebyid`,children:c.jsx(r.code,{children:`getFigmaFrameById`})}),`
`,c.jsxs(r.p,{children:[`Trả về một đối tượng `,c.jsx(r.code,{children:`FigmaFrame`}),` theo mã định danh của nó.`]}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`id?: string`}),` — Mã định danh (ID) của node Figma.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Promise<FigmaFrame | undefined>`}),` — Một đối tượng `,c.jsx(r.code,{children:`FigmaFrame`}),` hoặc `,c.jsx(r.code,{children:`undefined`}),` nếu không tìm thấy node.`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { getFigmaFrameById } from '@dxtmisha/figma-code'

async function analyzeFrame(frameId: string) {
  const frame = await getFigmaFrameById(frameId)

  if (frame) {
    const info = await frame.getMainItemsInfo()
    console.log('Các mục chính trong frame:', info)
  }
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};