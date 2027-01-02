import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getKey - Lấy mã phím vừa nhấn`}),`
`,c.jsx(t.h1,{id:`getkey`,children:c.jsx(t.code,{children:`getKey`})}),`
`,c.jsxs(t.p,{children:[`Trả về mã số hoặc tên của phím vừa được bấm dựa trên đối tượng sự kiện `,c.jsx(t.code,{children:`KeyboardEvent`}),`. Tiện ích này chuẩn hóa cách tìm được định danh của phím nhờ vào cách truy xuất thuộc tính theo thứ tự ưu tiên an toàn như sau: `,c.jsx(t.code,{children:`event.key`}),` → `,c.jsx(t.code,{children:`event.code`}),` → chuyển `,c.jsx(t.code,{children:`event.keyCode`}),` thành chuỗi. Nếu tất cả đều vắng mặt, trả về `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:`Giá trị nullish được bỏ qua. Chuỗi key hoặc code rỗng được giữ nguyên thay vì chuyển sang thuộc tính tiếp theo.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | null`}),` — Đối tượng sự kiện của bàn phím (được kích hoạt từ sự kiện `,c.jsx(t.code,{children:`keydown`}),`, `,c.jsx(t.code,{children:`keyup`}),` hoặc `,c.jsx(t.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`string | number | undefined`}),` — Mã hoặc tên của phím bấm vừa bị kích bằng số hay chuỗi (ví dụ: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'Escape'`}),`, `,c.jsx(t.code,{children:`'A'`}),`), hoặc `,c.jsx(t.code,{children:`undefined`}),` nếu không có.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('Người dùng đã bấm nút thoái (Escape)! Chúng ta sẽ tắt menu.')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};