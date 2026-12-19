import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/getKey - Lấy mã phím vừa nhấn`}),`
`,c.jsx(n.h1,{id:`getkey`,children:c.jsx(n.code,{children:`getKey`})}),`
`,c.jsxs(n.p,{children:[`Trả về mã số hoặc tên của phím vừa được bấm dựa trên đối tượng sự kiện `,c.jsx(n.code,{children:`KeyboardEvent`}),`. Tiện ích này chuẩn hóa cách tìm được định danh của phím nhờ vào cách truy xuất thuộc tính theo thứ tự ưu tiên an toàn như sau: `,c.jsx(n.code,{children:`event.key`}),` → `,c.jsx(n.code,{children:`event.code`}),` → chuyển `,c.jsx(n.code,{children:`event.keyCode`}),` thành chuỗi. Nếu tất cả đều vắng mặt, trả về `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:`Giá trị nullish được bỏ qua. Chuỗi key hoặc code rỗng được giữ nguyên thay vì chuyển sang thuộc tính tiếp theo.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | null`}),` — Đối tượng sự kiện của bàn phím (được kích hoạt từ sự kiện `,c.jsx(n.code,{children:`keydown`}),`, `,c.jsx(n.code,{children:`keyup`}),` hoặc `,c.jsx(n.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`string | number | undefined`}),` — Mã hoặc tên của phím bấm vừa bị kích bằng số hay chuỗi (ví dụ: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'Escape'`}),`, `,c.jsx(n.code,{children:`'A'`}),`), hoặc `,c.jsx(n.code,{children:`undefined`}),` nếu không có.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('Người dùng đã bấm nút thoái (Escape)! Chúng ta sẽ tắt menu.')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};