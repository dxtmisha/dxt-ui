import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/DOM & Phần tử/initScrollbarOffset - Tạo biến căn lề kích thước thanh cuộn`}),`
`,c.jsx(r.h1,{id:`initscrollbaroffset`,children:c.jsx(r.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(r.p,{children:[`Đo chiều rộng thanh cuộn qua `,c.jsx(r.code,{children:`ScrollbarWidth.get()`}),` rồi ghi giá trị pixel vào biến CSS `,c.jsx(r.code,{children:`--sys-scrollbar-offset`}),` trên `,c.jsx(r.code,{children:`document.body`}),`.`]}),`
`,c.jsx(r.p,{children:`Giá trị này có thể dùng để bù phần diện tích thanh cuộn chiếm chỗ khi khóa cuộn trang cho một lớp phủ.`}),`
`,c.jsxs(r.p,{children:[`Nếu không có môi trường DOM hoặc `,c.jsx(r.code,{children:`document.body`}),`, hàm hoàn tất mà không đo hay ghi giá trị; hàm không chờ body xuất hiện. Chiều rộng bằng 0 được ghi thành `,c.jsx(r.code,{children:`0px`}),`, còn giá trị thập phân được giữ nguyên. Lỗi đo làm promise trả về bị từ chối.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Tham số:`}),`
Hàm này không tiếp nhận bất kỳ đối số nào.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Promise<void>`}),` — Hoàn tất sau khi ghi biến CSS hoặc kết thúc sớm khi không có DOM/body. Không trả về giá trị.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Phát lệnh định vị ngay trong lúc khởi tạo dữ liệu khởi động app
await initScrollbarOffset()

// Gọi CSS sau này tuỳ biến:
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};