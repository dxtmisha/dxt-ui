import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma-code/Functions/toFrameSelection - Chọn và tập trung vào frame`}),`
`,l.jsx(t.h1,{id:`toframeselection`,children:l.jsx(t.code,{children:`toFrameSelection`})}),`
`,l.jsx(t.p,{children:`Một tiện ích bất đồng bộ giúp tìm một node Figma bằng ID của nó, di chuyển khung nhìn (viewport) đến đó và chọn nó. Nếu node nằm ở một trang khác, nó sẽ tự động chuyển sang trang đó.`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Tùy chọn) Định danh (ID) của node cần chọn.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`Promise<void>`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { toFrameSelection } from '@dxtmisha/figma-code'

async function jumpToElement(nodeId: string) {
await toFrameSelection(nodeId)
console.log('Đã di chuyển khung nhìn và chọn node')
}
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};