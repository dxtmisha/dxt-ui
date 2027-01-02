import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/BroadcastMessage - Tin nhắn BroadcastChannel`}),`
`,c.jsx(t.h1,{id:`lớp-broadcastmessage`,children:`Lớp BroadcastMessage`}),`
`,c.jsxs(t.p,{children:[`Lớp để xử lý tin nhắn giữa các ngữ cảnh trình duyệt khác nhau (tab, cửa sổ, iframe) bằng cách sử dụng API `,c.jsx(t.code,{children:`BroadcastChannel`}),`. Nó cung cấp một giao diện thuận tiện để gửi và nhận dữ liệu với việc quản lý vòng đời kênh tự động và xử lý lỗi.`]}),`
`,c.jsxs(t.p,{children:[`Bao gồm tính năng đặt tên tiền tố tự động để ngăn chặn xung đột và tích hợp với `,c.jsx(t.code,{children:`ErrorCenter`}),` để theo dõi các lỗi khởi tạo.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giao tiếp đa ngữ cảnh`}),` — đồng bộ hóa dữ liệu đơn giản giữa tất cả các cửa sổ của cùng một nguồn (origin).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Dựa trên Callback`}),` — tự động xử lý các tin nhắn đến và lỗi thông qua các hàm callback đã đăng ký.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn khi thực thi`}),` — kiểm tra môi trường DOM tích hợp giúp ngăn chặn lỗi trong quá trình Server-Side Rendering (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập kênh`}),` — tự động thêm tiền tố duy nhất cho tên kênh thông qua `,c.jsx(t.code,{children:`DataStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểu dữ liệu mạnh mẽ`}),` — hỗ trợ đầy đủ TypeScript generics để đảm bảo tính toàn vẹn của dữ liệu tin nhắn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(t.code,{children:`BroadcastMessage(name, callback, callbackError, errorCenter)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ràng-buộc-generic-generic-constraints`,children:`Ràng buộc Generic (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Message = unknown`}),` — kiểu của tải trọng tin nhắn.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — tên kênh duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (event: MessageEvent<Message>) => void`}),` — hàm callback được thực thi khi nhận được tin nhắn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbackError?: (event: MessageEvent<Message>) => void`}),` — hàm callback được thực thi khi xảy ra lỗi tin nhắn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance`}),` — thực thể trung tâm lỗi (mặc định: `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

const messenger = new BroadcastMessage<string>(
  'my-channel',
  (event) => console.log('Nhận được:', event.data)
)
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`hành-động`,children:`Hành động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(message: Message): this`}),` — Gửi tin nhắn đến các trình nghe trong cùng một kênh. Khi xảy ra lỗi gửi đồng bộ, phương thức báo lỗi cho trung tâm xử lý lỗi và trả về thực thể.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Đóng kênh và ngừng lắng nghe tin nhắn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cấu-hình-và-truy-cập`,children:`Cấu hình và Truy cập`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChannel(): BroadcastChannel | undefined`}),` — Trả về thực thể `,c.jsx(t.code,{children:`BroadcastChannel`}),` cơ bản.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback?: (event: MessageEvent<Message>) => void): this`}),` — Cập nhật hàm xử lý tin nhắn đến.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbackError(callbackError?: (event: MessageEvent<Message>) => void): this`}),` — Cập nhật hàm xử lý lỗi tin nhắn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`đồng-bộ-hóa-trạng-thái-giữa-các-tab`,children:`Đồng bộ hóa trạng thái giữa các Tab`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// Trong tất cả các tab của ứng dụng
const authChannel = new BroadcastMessage<string>('auth-status', (event) => {
  if (event.data === 'LOGOUT') {
    authModule.clearSession()
    window.location.reload()
  }
})

// Khi người dùng đăng xuất ở một trong các tab
function onLogout() {
  authChannel.post('LOGOUT')
}
`})}),`
`,c.jsx(t.h3,{id:`cập-nhật-trình-xử-lý-dữ-liệu-tức-thì`,children:`Cập nhật trình xử lý dữ liệu tức thì`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = new BroadcastMessage('data-sync')

messenger.setCallback((event) => {
  console.log('Dữ liệu mới nhận được:', event.data)
})

messenger.post({ id: 1, status: 'active' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};