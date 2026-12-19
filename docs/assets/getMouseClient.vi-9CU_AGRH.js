import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClient - Lấy tọa độ X và Y của sự kiện`}),`
`,c.jsx(n.h1,{id:`getmouseclient`,children:c.jsx(n.code,{children:`getMouseClient`})}),`
`,c.jsx(n.p,{children:`Trích xuất tọa độ X và Y của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(n.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(n.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(n.code,{children:`TouchEvent`}),`), cung cấp một giao diện thống nhất (trả về một đối tượng `,c.jsx(n.code,{children:`ImageCoordinator`}),` chứa các thuộc tính `,c.jsx(n.code,{children:`x`}),` và `,c.jsx(n.code,{children:`y`}),`). Điều này đặc biệt hữu ích khi tạo giao diện kéo và thả (drag-and-drop), thanh trượt hoặc các phần tử tương tác khác có thể hoạt động trên nhiều loại thiết bị.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`ImageCoordinator`}),` — Một đối tượng chứa thuộc tính tọa độ `,c.jsx(n.code,{children:`x`}),` và `,c.jsx(n.code,{children:`y`}),`. Nếu không tìm thấy các tọa độ trong sự kiện, hàm mặc định trả về `,c.jsx(n.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Con trỏ hiện đang ở X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Vị trí chạm hiện đang ở X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};