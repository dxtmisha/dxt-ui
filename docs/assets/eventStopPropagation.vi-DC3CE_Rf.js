import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/eventStopPropagation - Dừng lan truyền sự kiện`}),`
`,c.jsx(t.h1,{id:`eventstoppropagation`,children:c.jsx(t.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(t.p,{children:[`Dừng việc lan truyền tiếp theo của một sự kiện trong cây DOM (giai đoạn nổi lên / bắt giữ), hủy bỏ hành động mặc định của trình duyệt và đánh dấu sự kiện là đã dừng cho `,c.jsx(t.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Hàm này gọi `,c.jsx(t.code,{children:`event.preventDefault()`}),`, `,c.jsx(t.code,{children:`event.stopPropagation()`}),` và đăng ký đối tượng sự kiện vào `,c.jsx(t.code,{children:`WeakSet`}),` nội bộ để `,c.jsx(t.code,{children:`isEventStopped(event)`}),` trả về `,c.jsx(t.code,{children:`true`}),` ngay cả với các sự kiện không thể hủy.`]}),`
`,c.jsxs(t.p,{children:[`Hàm bỏ qua `,c.jsx(t.code,{children:`null`}),` và `,c.jsx(t.code,{children:`undefined`}),` một cách an toàn. Việc hủy hành động tuân theo quy tắc sự kiện gốc: không có tác dụng với sự kiện không thể hủy hoặc trình xử lý thụ động. Các trình xử lý khác trên cùng phần tử vẫn được thực thi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — Sự kiện DOM cần dừng; giá trị bị bỏ qua hoặc nullish được bỏ qua an toàn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Sẽ hủy bỏ việc điều hướng đến liên kết và ngăn chặn cú nhấp chuột lan truyền lên các phần tử cha
  eventStopPropagation(event)
  console.log('Cú nhấp chuột bị chặn!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};