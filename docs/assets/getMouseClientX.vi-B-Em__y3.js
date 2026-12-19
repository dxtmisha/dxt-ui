import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClientX - Lấy tọa độ X của sự kiện`}),`
`,c.jsx(n.h1,{id:`getmouseclientx`,children:c.jsx(n.code,{children:`getMouseClientX`})}),`
`,c.jsx(n.p,{children:`Trích xuất tọa độ X (vị trí ngang) của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(n.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(n.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(n.code,{children:`TouchEvent`}),`), ưu tiên thuộc tính `,c.jsx(n.code,{children:`clientX`}),`. Nếu sự kiện không có `,c.jsx(n.code,{children:`clientX`}),`, hàm kiểm tra điểm chạm đầu tiên trong `,c.jsx(n.code,{children:`targetTouches`}),`, `,c.jsx(n.code,{children:`touches`}),` rồi `,c.jsx(n.code,{children:`changedTouches`}),`. Nhánh dự phòng `,c.jsx(n.code,{children:`changedTouches`}),` hỗ trợ sự kiện `,c.jsx(n.code,{children:`touchend`}),` khi không còn điểm chạm đang hoạt động. Sự kiện bị bỏ qua hoặc null trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`number`}),` — Tọa độ X của con trỏ/điểm chạm. Nếu không tìm thấy, nó sẽ trả về `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClientX } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const x = getMouseClientX(event)
  console.log(\`Người dùng đã nhấp vào vị trí cách mép trái cửa sổ \${x}px\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};