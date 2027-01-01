import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/figma/Functions/fetchStorage - Lấy dữ liệu từ bộ nhớ chung`}),`
`,l.jsx(t.h1,{id:`fetchstorage`,children:l.jsx(t.code,{children:`fetchStorage`})}),`
`,l.jsx(t.p,{children:`Một tiện ích để lấy dữ liệu từ bộ nhớ chung của Figma. Khác với bộ nhớ client, dữ liệu này có thể được chia sẻ và liên kết với các định danh cụ thể (ví dụ: ID của node).`}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`name: string`}),` — Tên của bộ nhớ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: (value: T) => void`}),` — Hàm được thực thi sau khi dữ liệu được truy xuất.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`id?: string`}),` — (Tùy chọn) Định danh để phân biệt dữ liệu trong cùng một tên bộ nhớ.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`defaultValue?: T`}),` — (Tùy chọn) Giá trị mặc định được trả về nếu khóa bộ nhớ không tồn tại.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`isOnce: boolean = true`}),` — Nếu `,l.jsx(t.code,{children:`true`}),`, hàm callback sẽ chỉ được thực thi một lần.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`void`})]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { fetchStorage } from '@dxtmisha/figma'

// 1. Cách sử dụng cơ bản
fetchStorage<string>('project-status', (status) => {
console.log('Trạng thái:', status)
}, undefined, 'active')

// 2. Lấy dữ liệu cho một node cụ thể
const nodeId = '12:34'
fetchStorage<object>('node-metadata', (data) => {
console.log('Metadata của node:', data)
}, nodeId)

// 3. Đăng ký nhận cập nhật liên tục
fetchStorage<number>('global-counter', (count) => {
console.log('Cập nhật bộ đếm:', count)
}, undefined, 0, false)
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};