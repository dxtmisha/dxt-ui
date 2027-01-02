import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClientY - Lấy tọa độ Y của sự kiện`}),`
`,c.jsx(t.h1,{id:`getmouseclienty`,children:c.jsx(t.code,{children:`getMouseClientY`})}),`
`,c.jsx(t.p,{children:`Trích xuất tọa độ Y (vị trí dọc) của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(t.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(t.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(t.code,{children:`TouchEvent`}),`), ưu tiên thuộc tính `,c.jsx(t.code,{children:`clientY`}),`. Nếu `,c.jsx(t.code,{children:`clientY`}),` không được tìm thấy trực tiếp trên sự kiện, hàm kiểm tra điểm chạm đầu tiên lần lượt trong `,c.jsx(t.code,{children:`targetTouches`}),`, `,c.jsx(t.code,{children:`touches`}),` và `,c.jsx(t.code,{children:`changedTouches`}),`. Nhánh cuối cũng hỗ trợ `,c.jsx(t.code,{children:`touchend`}),` khi các danh sách điểm chạm đang hoạt động đều rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Tọa độ Y của con trỏ/điểm chạm. Nếu không tìm thấy, nó sẽ trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClientY } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const y = getMouseClientY(event)
  console.log(\`Người dùng đã nhấp vào vị trí cách mép trên cửa sổ \${y}px\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};