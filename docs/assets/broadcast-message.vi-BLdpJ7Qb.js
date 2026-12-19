import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/8. Truyền tin giữa các tab`}),`
`,c.jsx(n.h1,{id:`truyền-tin-giữa-các-tab`,children:`Truyền tin giữa các tab`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`BroadcastMessage`}),` cung cấp một wrapper đơn giản cho API `,c.jsx(n.code,{children:`BroadcastChannel`}),` gốc, cho phép đồng bộ hóa dữ liệu và truyền tin nhắn giữa các tab hoặc cửa sổ trình duyệt khác nhau trong cùng một origin.`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.p,{children:`Để bắt đầu giao tiếp, hãy tạo một instance của lớp bằng cách chỉ định tên kênh và một hàm callback để xử lý các tin nhắn đến.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// 1. Khởi tạo kênh
const messenger = new BroadcastMessage('my-feature-channel', (event) => {
  console.log('Nhận được tin nhắn:', event.data)
})

// 2. Gửi tin nhắn đến các tab khác
messenger.post({ action: 'update', id: 123 })
`})}),`
`,c.jsx(n.p,{children:`Thư viện tự động thêm tiền tố (prefix) duy nhất vào tên kênh để đảm bảo rằng tin nhắn từ các phiên ứng dụng khác nhau không bị xung đột.`}),`
`,c.jsx(n.h2,{id:`xử-lý-tin-nhắn`,children:`Xử lý tin nhắn`}),`
`,c.jsx(n.p,{children:`Bạn có thể cập nhật hoặc thiết lập các callback sau khi khởi tạo bằng các phương thức sau:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback)`}),` — thiết lập trình xử lý tin nhắn chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbackError(callback)`}),` — thiết lập trình xử lý cho các lỗi tin nhắn (ví dụ: vấn đề tuần tự hóa).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.setCallback((event) => {
  if (event.data.type === 'REFRESH') {
    window.location.reload()
  }
})
`})}),`
`,c.jsx(n.h2,{id:`truy-cập-nâng-cao`,children:`Truy cập nâng cao`}),`
`,c.jsxs(n.p,{children:[`Nếu bạn cần truy cập trực tiếp vào instance `,c.jsx(n.code,{children:`BroadcastChannel`}),` gốc, hãy sử dụng phương thức `,c.jsx(n.code,{children:`getChannel()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const nativeChannel = messenger.getChannel()

if (nativeChannel) {
  console.log('Tên kênh gốc hiện tại:', nativeChannel.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};