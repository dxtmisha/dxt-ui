import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SlotStaticInclude - Kiểm tra nội dung slot`}),`
`,c.jsx(r.h1,{id:`lớp-slotstaticinclude`,children:`Lớp SlotStaticInclude`}),`
`,c.jsxs(r.p,{children:[`Lớp `,c.jsx(r.code,{children:`SlotStaticInclude`}),` cung cấp `,c.jsx(r.strong,{children:`các kiểm tra không trạng thái cho kết quả slot`}),`.`]}),`
`,c.jsx(r.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`static hasContent(nodes: unknown): boolean`}),` — có gì để hiển thị hay không; slot có điều kiện sai chỉ trả về comment.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { SlotStaticInclude } from '@dxtmisha/constructor'

if (SlotStaticInclude.hasContent(slots.default?.())) {
  // kết xuất phần bao
}
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};