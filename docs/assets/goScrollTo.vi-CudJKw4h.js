import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScrollTo - Cuộn vùng chứa đến phần tử`}),`
`,c.jsx(n.h1,{id:`goscrollto`,children:c.jsx(n.code,{children:`goScrollTo`})}),`
`,c.jsxs(n.p,{children:[`Thực thi hiệu ứng cuộn bên trong một phần tử vùng chứa (container) để đảm bảo rằng mục tiêu bên trong rơi vào vùng dễ nhìn. Hàm thực hiện trích xuất `,c.jsx(n.code,{children:`getBoundingClientRect`}),` từ cả hai thành phần, tính đến đường viền hộp chứa (`,c.jsx(n.code,{children:`clientTop`}),` và `,c.jsx(n.code,{children:`clientLeft`}),`), và kích hoạt phương thức `,c.jsx(n.code,{children:`scrollBy`}),` (có cơ chế dự phòng tự động sang `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` nếu không hỗ trợ).`]}),`
`,c.jsxs(n.p,{children:[`Góc trên bên trái của mục tiêu được căn theo mép trong phía trên bên trái của vùng chứa trên cả hai trục, kể cả khi mục tiêu đã hiển thị. Nhánh dự phòng gán trực tiếp `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` thay đổi vị trí ngay lập tức. Hàm không thực hiện thao tác khi chạy SSR hoặc thiếu phần tử.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container?: HTMLElement | Element | null`}),` — Phần tử vùng chứa cuộn. Xử lý an toàn khi nhận `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | Element | null`}),` — Mục tiêu nằm phía trong (đích nhắm) cần quan sát được.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`behavior?: ScrollBehavior`}),` — (Tùy chọn) Chỉnh sửa loại chuỗi ảnh chuyển động, mặc định cho hiệu ứng mượt `,c.jsx(n.code,{children:`'smooth'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`}),` — Thực hiện thay đổi thanh cuộn và không trả về giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Cuộn êm ái qua bảng danh sách cho đến item 42
goScrollTo(list, targetItem)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};