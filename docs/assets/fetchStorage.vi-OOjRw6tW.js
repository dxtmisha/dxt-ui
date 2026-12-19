import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/figma/Functions/fetchStorage - Lấy dữ liệu từ bộ nhớ chung`}),`
`,l.jsx(n.h1,{id:`fetchstorage`,children:l.jsx(n.code,{children:`fetchStorage`})}),`
`,l.jsx(n.p,{children:`Một tiện ích để lấy dữ liệu từ bộ nhớ chung của Figma. Khác với bộ nhớ client, dữ liệu này có thể được chia sẻ và liên kết với các định danh cụ thể (ví dụ: ID của node).`}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`name: string`}),` — Tên của bộ nhớ.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: (value: T) => void`}),` — Hàm được thực thi sau khi dữ liệu được truy xuất.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`id?: string`}),` — (Tùy chọn) Định danh để phân biệt dữ liệu trong cùng một tên bộ nhớ.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`defaultValue?: T`}),` — (Tùy chọn) Giá trị mặc định được trả về nếu khóa bộ nhớ không tồn tại.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`isOnce: boolean = true`}),` — Nếu `,l.jsx(n.code,{children:`true`}),`, hàm callback sẽ chỉ được thực thi một lần.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`void`})]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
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
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};