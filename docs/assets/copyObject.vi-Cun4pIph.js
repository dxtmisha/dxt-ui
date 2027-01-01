import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{c,f as a,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/copyObject - Sao chép đối tượng`}),`
`,l.jsx(r.h1,{id:`copyobject`,children:l.jsx(r.code,{children:`copyObject`})}),`
`,l.jsx(r.p,{children:`Tạo bản sao sâu của đối tượng để quản lý dữ liệu độc lập. Mục tiêu của phương thức là có được một phiên bản riêng biệt hoàn toàn mới của dữ liệu để tránh các thay đổi ngoài ý muốn đối với đối tượng gốc.`}),`
`,l.jsxs(r.p,{children:[`Bên dưới, hàm sử dụng API gốc `,l.jsx(r.code,{children:`structuredClone`}),` khi khả dụng và tự động chuyển sang phương pháp dự phòng `,l.jsx(r.code,{children:`JSON.parse(JSON.stringify(value))`}),` nếu `,l.jsx(r.code,{children:`structuredClone`}),` không được hỗ trợ hoặc gặp lỗi (ví dụ: khi đối tượng chứa các thuộc tính không thể sao chép).`]}),`
`,l.jsx(r.p,{children:l.jsx(r.strong,{children:`Tham số:`})}),`
`,l.jsxs(r.ul,{children:[`
`,l.jsxs(r.li,{children:[l.jsx(r.code,{children:`value: T`}),` — Đối tượng hoặc mảng cần sao chép.`]}),`
`]}),`
`,l.jsxs(r.p,{children:[l.jsx(r.strong,{children:`Trả về:`}),`
`,l.jsx(r.code,{children:`T`}),` — Bản sao của giá trị. Nếu cả thao tác sao chép và tuần tự hóa JSON đều thất bại, hàm trả về giá trị ban đầu.`]}),`
`,l.jsx(r.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy là một phiên bản hoàn toàn mới để quản lý độc lập
`})]})}function e(n={}){let{wrapper:r}={...i(),...n.components};return r?l.jsx(r,{...n,children:l.jsx(o,{...n})}):o(n)}var l;function u(){return(u=n((()=>{l=t(),r(),a()})))()}u();export{e as default};