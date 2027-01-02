import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClientX - Lấy tọa độ X của sự kiện`}),`
`,c.jsx(t.h1,{id:`getmouseclientx`,children:c.jsx(t.code,{children:`getMouseClientX`})}),`
`,c.jsx(t.p,{children:`Trích xuất tọa độ X (vị trí ngang) của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(t.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(t.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(t.code,{children:`TouchEvent`}),`), ưu tiên thuộc tính `,c.jsx(t.code,{children:`clientX`}),`. Nếu sự kiện không có `,c.jsx(t.code,{children:`clientX`}),`, hàm kiểm tra điểm chạm đầu tiên trong `,c.jsx(t.code,{children:`targetTouches`}),`, `,c.jsx(t.code,{children:`touches`}),` rồi `,c.jsx(t.code,{children:`changedTouches`}),`. Nhánh dự phòng `,c.jsx(t.code,{children:`changedTouches`}),` hỗ trợ sự kiện `,c.jsx(t.code,{children:`touchend`}),` khi không còn điểm chạm đang hoạt động. Sự kiện bị bỏ qua hoặc null trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`number`}),` — Tọa độ X của con trỏ/điểm chạm. Nếu không tìm thấy, nó sẽ trả về `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClientX } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const x = getMouseClientX(event)
  console.log(\`Người dùng đã nhấp vào vị trí cách mép trái cửa sổ \${x}px\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};