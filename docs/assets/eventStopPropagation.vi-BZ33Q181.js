import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/Sự kiện & Nhập liệu/eventStopPropagation - Dừng lan truyền sự kiện`}),`
`,c.jsx(n.h1,{id:`eventstoppropagation`,children:c.jsx(n.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(n.p,{children:[`Dừng việc lan truyền tiếp theo của một sự kiện trong cây DOM (giai đoạn nổi lên / bắt giữ), hủy bỏ hành động mặc định của trình duyệt và đánh dấu sự kiện là đã dừng cho `,c.jsx(n.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Hàm này gọi `,c.jsx(n.code,{children:`event.preventDefault()`}),`, `,c.jsx(n.code,{children:`event.stopPropagation()`}),` và đăng ký đối tượng sự kiện vào `,c.jsx(n.code,{children:`WeakSet`}),` nội bộ để `,c.jsx(n.code,{children:`isEventStopped(event)`}),` trả về `,c.jsx(n.code,{children:`true`}),` ngay cả với các sự kiện không thể hủy.`]}),`
`,c.jsxs(n.p,{children:[`Hàm bỏ qua `,c.jsx(n.code,{children:`null`}),` và `,c.jsx(n.code,{children:`undefined`}),` một cách an toàn. Việc hủy hành động tuân theo quy tắc sự kiện gốc: không có tác dụng với sự kiện không thể hủy hoặc trình xử lý thụ động. Các trình xử lý khác trên cùng phần tử vẫn được thực thi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — Sự kiện DOM cần dừng; giá trị bị bỏ qua hoặc nullish được bỏ qua an toàn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Sẽ hủy bỏ việc điều hướng đến liên kết và ngăn chặn cú nhấp chuột lan truyền lên các phần tử cha
  eventStopPropagation(event)
  console.log('Cú nhấp chuột bị chặn!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};