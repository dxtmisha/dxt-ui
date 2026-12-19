import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/copyObject - Sao chép đối tượng`}),`
`,l.jsx(n.h1,{id:`copyobject`,children:l.jsx(n.code,{children:`copyObject`})}),`
`,l.jsx(n.p,{children:`Tạo bản sao sâu của đối tượng để quản lý dữ liệu độc lập. Mục tiêu của phương thức là có được một phiên bản riêng biệt hoàn toàn mới của dữ liệu để tránh các thay đổi ngoài ý muốn đối với đối tượng gốc.`}),`
`,l.jsxs(n.p,{children:[`Bên dưới, hàm sử dụng API gốc `,l.jsx(n.code,{children:`structuredClone`}),` khi khả dụng và tự động chuyển sang phương pháp dự phòng `,l.jsx(n.code,{children:`JSON.parse(JSON.stringify(value))`}),` nếu `,l.jsx(n.code,{children:`structuredClone`}),` không được hỗ trợ hoặc gặp lỗi (ví dụ: khi đối tượng chứa các thuộc tính không thể sao chép).`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Tham số:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value: T`}),` — Đối tượng hoặc mảng cần sao chép.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Trả về:`}),`
`,l.jsx(n.code,{children:`T`}),` — Bản sao của giá trị. Nếu cả thao tác sao chép và tuần tự hóa JSON đều thất bại, hàm trả về giá trị ban đầu.`]}),`
`,l.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy là một phiên bản hoàn toàn mới để quản lý độc lập
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};