import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/initScrollbarOffset - Tạo biến căn lề kích thước thanh cuộn`}),`
`,c.jsx(t.h1,{id:`initscrollbaroffset`,children:c.jsx(t.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(t.p,{children:[`Đo chiều rộng thanh cuộn qua `,c.jsx(t.code,{children:`ScrollbarWidth.get()`}),` rồi ghi giá trị pixel vào biến CSS `,c.jsx(t.code,{children:`--sys-scrollbar-offset`}),` trên `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsx(t.p,{children:`Giá trị này có thể dùng để bù phần diện tích thanh cuộn chiếm chỗ khi khóa cuộn trang cho một lớp phủ.`}),`
`,c.jsxs(t.p,{children:[`Nếu không có môi trường DOM hoặc `,c.jsx(t.code,{children:`document.body`}),`, hàm hoàn tất mà không đo hay ghi giá trị; hàm không chờ body xuất hiện. Chiều rộng bằng 0 được ghi thành `,c.jsx(t.code,{children:`0px`}),`, còn giá trị thập phân được giữ nguyên. Lỗi đo làm promise trả về bị từ chối.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<void>`}),` — Hoàn tất sau khi ghi biến CSS hoặc kết thúc sớm khi không có DOM/body. Không trả về giá trị.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Phát lệnh định vị ngay trong lúc khởi tạo dữ liệu khởi động app
await initScrollbarOffset()

// Gọi CSS sau này tuỳ biến:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};