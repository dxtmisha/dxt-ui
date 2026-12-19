import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma/Functions/fetchFrameSelection - Lấy vùng chọn hiện tại`}),`
`,c.jsx(n.h1,{id:`fetchframeselection`,children:c.jsx(n.code,{children:`fetchFrameSelection`})}),`
`,c.jsx(n.p,{children:`Một tiện ích để truy xuất và quan sát danh sách các phần tử hiện đang được người dùng chọn trong Figma. Nó cung cấp thông tin chi tiết về vùng chọn hiện tại, bao gồm tên, ID và ảnh chụp màn hình.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (value: UiFigmaFramesList) => void`}),` — Một hàm được gọi bất cứ khi nào vùng chọn được cập nhật.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { fetchFrameSelection } from '@dxtmisha/figma'

fetchFrameSelection((frames) => {
  console.log('Vùng chọn hiện tại đã được cập nhật:', frames)
})
`})}),`
`,c.jsx(n.h2,{id:`các-kiểu-dữ-liệu`,children:`Các kiểu dữ liệu`}),`
`,c.jsx(n.h4,{id:`uifigmaframesitem`,children:c.jsx(n.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(n.p,{children:`Đại diện cho một phần tử frame được đơn giản hóa cho UI.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên của frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: string`}),` — Định danh duy nhất của phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`image: Uint8Array | string`}),` — Hình ảnh của frame (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.h4,{id:`uifigmaframeslist`,children:c.jsx(n.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(n.p,{children:[`Một danh sách các đối tượng `,c.jsx(n.code,{children:`UiFigmaFramesItem`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};