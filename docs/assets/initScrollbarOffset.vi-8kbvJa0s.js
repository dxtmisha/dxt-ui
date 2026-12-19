import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/initScrollbarOffset - Tạo biến căn lề kích thước thanh cuộn`}),`
`,c.jsx(n.h1,{id:`initscrollbaroffset`,children:c.jsx(n.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(n.p,{children:[`Đo chiều rộng thanh cuộn qua `,c.jsx(n.code,{children:`ScrollbarWidth.get()`}),` rồi ghi giá trị pixel vào biến CSS `,c.jsx(n.code,{children:`--sys-scrollbar-offset`}),` trên `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsx(n.p,{children:`Giá trị này có thể dùng để bù phần diện tích thanh cuộn chiếm chỗ khi khóa cuộn trang cho một lớp phủ.`}),`
`,c.jsxs(n.p,{children:[`Nếu không có môi trường DOM hoặc `,c.jsx(n.code,{children:`document.body`}),`, hàm hoàn tất mà không đo hay ghi giá trị; hàm không chờ body xuất hiện. Chiều rộng bằng 0 được ghi thành `,c.jsx(n.code,{children:`0px`}),`, còn giá trị thập phân được giữ nguyên. Lỗi đo làm promise trả về bị từ chối.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),`
`,c.jsx(n.code,{children:`Promise<void>`}),` — Hoàn tất sau khi ghi biến CSS hoặc kết thúc sớm khi không có DOM/body. Không trả về giá trị.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Phát lệnh định vị ngay trong lúc khởi tạo dữ liệu khởi động app
await initScrollbarOffset()

// Gọi CSS sau này tuỳ biến:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};