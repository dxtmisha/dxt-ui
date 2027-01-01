import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/goScrollTo - Cuộn vùng chứa đến phần tử`}),`
`,c.jsx(t.h1,{id:`goscrollto`,children:c.jsx(t.code,{children:`goScrollTo`})}),`
`,c.jsxs(t.p,{children:[`Thực thi hiệu ứng cuộn bên trong một phần tử vùng chứa (container) để đảm bảo rằng mục tiêu bên trong rơi vào vùng dễ nhìn. Hàm thực hiện trích xuất `,c.jsx(t.code,{children:`getBoundingClientRect`}),` từ cả hai thành phần, tính đến đường viền hộp chứa (`,c.jsx(t.code,{children:`clientTop`}),` và `,c.jsx(t.code,{children:`clientLeft`}),`), và kích hoạt phương thức `,c.jsx(t.code,{children:`scrollBy`}),` (có cơ chế dự phòng tự động sang `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` nếu không hỗ trợ).`]}),`
`,c.jsxs(t.p,{children:[`Góc trên bên trái của mục tiêu được căn theo mép trong phía trên bên trái của vùng chứa trên cả hai trục, kể cả khi mục tiêu đã hiển thị. Nhánh dự phòng gán trực tiếp `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` thay đổi vị trí ngay lập tức. Hàm không thực hiện thao tác khi chạy SSR hoặc thiếu phần tử.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`container?: HTMLElement | Element | null`}),` — Phần tử vùng chứa cuộn. Xử lý an toàn khi nhận `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | Element | null`}),` — Mục tiêu nằm phía trong (đích nhắm) cần quan sát được.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`behavior?: ScrollBehavior`}),` — (Tùy chọn) Chỉnh sửa loại chuỗi ảnh chuyển động, mặc định cho hiệu ứng mượt `,c.jsx(t.code,{children:`'smooth'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`}),` — Thực hiện thay đổi thanh cuộn và không trả về giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Cuộn êm ái qua bảng danh sách cho đến item 42
goScrollTo(list, targetItem)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};