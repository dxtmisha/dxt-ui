import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ResumableTimer - Bộ hẹn giờ có thể tạm dừng`}),`
`,c.jsx(t.h1,{id:`lớp-resumabletimer`,children:`Lớp ResumableTimer`}),`
`,c.jsx(t.p,{children:`Lớp chuyên dùng để tạo bộ hẹn giờ có thể tạm dừng, tiếp tục, thiết lập lại và xóa bỏ. Nó hữu ích cho các thành phần giao diện người dùng cần theo dõi thời gian đã trôi qua ngay cả khi bị gián đoạn, chẳng hạn như thanh tiến trình, thông báo tự động đóng hoặc các slide.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạm dừng & Tiếp tục`}),` — lưu thời gian còn lại và tiếp tục sau đó; thời điểm gọi callback phụ thuộc vào môi trường thực thi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Theo dõi hoàn thành`}),` — theo dõi rõ ràng xem bộ hẹn giờ đã kết thúc thực thi hay chưa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Logic mạnh mẽ`}),` — xử lý các trường hợp biên như tiếp tục khi thời gian đã trôi qua hết.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao diện mượt mà (Fluent Interface)`}),` — các phương thức trả về `,c.jsx(t.code,{children:`this`}),`, cho phép gọi chuỗi phương thức.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`ResumableTimer(callback, delay, blockStart)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FunctionVoid`}),` — hàm sẽ được gọi sau khoảng thời gian trễ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delay: number = 320`}),` — thời gian trễ tính bằng mili giây.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blockStart: boolean = false`}),` — nếu là true, bộ hẹn giờ sẽ không bắt đầu ngay lập tức.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResumableTimer } from '@dxtmisha/functional-basic'

// 1. Khởi tạo cơ bản (bắt đầu ngay lập tức)
const timer = new ResumableTimer(() => {
  console.log('Hết giờ!')
}, 5000)

// 2. Khởi tạo không bắt đầu ngay
const delayedTimer = new ResumableTimer(
  () => console.log('Nhiệm vụ bắt đầu!'),
  3000,
  true
)

delayedTimer.resume() // Bắt đầu thủ công
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`quản-lý`,children:`Quản lý`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resume(): this`}),` — Bắt đầu hoặc tiếp tục bộ hẹn giờ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pause(): this`}),` — Tạm dừng bộ hẹn giờ và tính toán thời gian còn lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Xóa hoàn toàn trạng thái hiện tại và khởi động lại với độ trễ ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Dừng hoàn toàn bộ hẹn giờ và thiết lập lại tất cả các trạng thái nội bộ.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Khi `,c.jsx(t.code,{children:`delay <= 0`}),`, callback chạy đồng bộ lúc bắt đầu. Sau khi hoàn thành, `,c.jsx(t.code,{children:`resume()`}),` không làm gì; `,c.jsx(t.code,{children:`reset()`}),` bắt đầu một khoảng thời gian đầy đủ mới. Sau `,c.jsx(t.code,{children:`clear()`}),`, lần `,c.jsx(t.code,{children:`resume()`}),` tiếp theo cũng dùng toàn bộ độ trễ ban đầu.`]}),`
`,c.jsxs(t.p,{children:[`Lớp không truy cập DOM và có thể tạo bộ hẹn giờ trong cả trình duyệt lẫn máy chủ. Bên sở hữu gọi `,c.jsx(t.code,{children:`clear()`}),` khi kết thúc công việc, chẳng hạn khi component bị gỡ bỏ.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};