import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getMouseClient - Lấy tọa độ X và Y của sự kiện`}),`
`,c.jsx(t.h1,{id:`getmouseclient`,children:c.jsx(t.code,{children:`getMouseClient`})}),`
`,c.jsx(t.p,{children:`Trích xuất tọa độ X và Y của con trỏ (chuột hoặc cảm ứng) tương đối với vùng nhìn thấy của cửa sổ trình duyệt (viewport) từ đối tượng sự kiện.`}),`
`,c.jsxs(t.p,{children:[`Hàm này xử lý cả các sự kiện chuột tiêu chuẩn (`,c.jsx(t.code,{children:`MouseEvent`}),`) và các sự kiện chạm (`,c.jsx(t.code,{children:`TouchEvent`}),`), cung cấp một giao diện thống nhất (trả về một đối tượng `,c.jsx(t.code,{children:`ImageCoordinator`}),` chứa các thuộc tính `,c.jsx(t.code,{children:`x`}),` và `,c.jsx(t.code,{children:`y`}),`). Điều này đặc biệt hữu ích khi tạo giao diện kéo và thả (drag-and-drop), thanh trượt hoặc các phần tử tương tác khác có thể hoạt động trên nhiều loại thiết bị.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Đối tượng sự kiện (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`ImageCoordinator`}),` — Một đối tượng chứa thuộc tính tọa độ `,c.jsx(t.code,{children:`x`}),` và `,c.jsx(t.code,{children:`y`}),`. Nếu không tìm thấy các tọa độ trong sự kiện, hàm mặc định trả về `,c.jsx(t.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Con trỏ hiện đang ở X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Vị trí chạm hiện đang ở X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};