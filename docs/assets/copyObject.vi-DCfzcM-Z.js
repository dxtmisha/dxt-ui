import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Đối tượng/copyObject - Sao chép đối tượng`}),`
`,l.jsx(t.h1,{id:`copyobject`,children:l.jsx(t.code,{children:`copyObject`})}),`
`,l.jsx(t.p,{children:`Tạo bản sao sâu của đối tượng để quản lý dữ liệu độc lập. Mục tiêu của phương thức là có được một phiên bản riêng biệt hoàn toàn mới của dữ liệu để tránh các thay đổi ngoài ý muốn đối với đối tượng gốc.`}),`
`,l.jsxs(t.p,{children:[`Bên dưới, hàm sử dụng API gốc `,l.jsx(t.code,{children:`structuredClone`}),` khi khả dụng và tự động chuyển sang phương pháp dự phòng `,l.jsx(t.code,{children:`JSON.parse(JSON.stringify(value))`}),` nếu `,l.jsx(t.code,{children:`structuredClone`}),` không được hỗ trợ hoặc gặp lỗi (ví dụ: khi đối tượng chứa các thuộc tính không thể sao chép).`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Tham số:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value: T`}),` — Đối tượng hoặc mảng cần sao chép.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Trả về:`}),`
`,l.jsx(t.code,{children:`T`}),` — Bản sao của giá trị. Nếu cả thao tác sao chép và tuần tự hóa JSON đều thất bại, hàm trả về giá trị ban đầu.`]}),`
`,l.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,l.jsx(c,{language:`typescript`,code:`
import { copyObject } from '@dxtmisha/functional-basic'

const original = { 
name: 'John', 
age: 30,
details: { role: 'admin' }
}

const copy = copyObject(original)
// copy là một phiên bản hoàn toàn mới để quản lý độc lập
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};