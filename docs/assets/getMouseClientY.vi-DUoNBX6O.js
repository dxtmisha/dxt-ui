import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClientY - Lấy tọa độ Y của sự kiện`}),`
`,c.jsx(n.h1,{id:`getmouseclienty`,children:c.jsx(n.code,{children:`getMouseClientY`})}),`
`,c.jsx(n.p,{children:`Trích xuất tọa độ Y (vị trí dọc) của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(n.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(n.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(n.code,{children:`TouchEvent`}),`), ưu tiên thuộc tính `,c.jsx(n.code,{children:`clientY`}),`. Nếu `,c.jsx(n.code,{children:`clientY`}),` không được tìm thấy trực tiếp trên sự kiện, hàm kiểm tra điểm chạm đầu tiên lần lượt trong `,c.jsx(n.code,{children:`targetTouches`}),`, `,c.jsx(n.code,{children:`touches`}),` và `,c.jsx(n.code,{children:`changedTouches`}),`. Nhánh cuối cũng hỗ trợ `,c.jsx(n.code,{children:`touchend`}),` khi các danh sách điểm chạm đang hoạt động đều rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Tọa độ Y của con trỏ/điểm chạm. Nếu không tìm thấy, nó sẽ trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClientY } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const y = getMouseClientY(event)
  console.log(\`Người dùng đã nhấp vào vị trí cách mép trên cửa sổ \${y}px\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};