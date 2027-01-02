import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/SlotStaticInclude - Kiểm tra nội dung slot`}),`
`,c.jsx(t.h1,{id:`lớp-slotstaticinclude`,children:`Lớp SlotStaticInclude`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`SlotStaticInclude`}),` cung cấp `,c.jsx(t.strong,{children:`các kiểm tra không trạng thái cho kết quả slot`}),`.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static hasContent(nodes: unknown): boolean`}),` — có gì để hiển thị hay không; slot có điều kiện sai chỉ trả về comment.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SlotStaticInclude } from '@dxtmisha/constructor'

if (SlotStaticInclude.hasContent(slots.default?.())) {
  // kết xuất phần bao
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};