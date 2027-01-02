import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ServerStorage - Cách ly dữ liệu trong SSR`}),`
`,c.jsx(t.h1,{id:`lớp-serverstorage`,children:`Lớp ServerStorage`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ServerStorage`}),` là một cơ chế để quản lý `,c.jsx(t.strong,{children:`trạng thái toàn cục được cách ly`}),` trong các ứng dụng hỗ trợ SSR (Server-Side Rendering).`]}),`
`,c.jsx(t.p,{children:`Lớp này cho phép bạn làm việc với dữ liệu dễ dàng như với các biến tĩnh (static), nhưng đảm bảo rằng dữ liệu người dùng trên máy chủ không bị trộn lẫn giữa các yêu cầu song song.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cách ly yêu cầu`}),` — dữ liệu trên máy chủ được liên kết với ngữ cảnh của yêu cầu hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hydration`}),` — khả năng tự động chuyển trạng thái từ máy chủ sang máy khách thông qua JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo mật`}),` — tự động thoát (escape) XSS trong quá trình truyền dữ liệu.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ServerStorage } from '@dxtmisha/functional-basic'

// Lưu dữ liệu với cờ hydration (sẽ có sẵn trên máy khách)
ServerStorage.set('theme', () => 'dark', true)

// Truy xuất dữ liệu
const theme = ServerStorage.get('theme') // 'dark'
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`truy-cập-dữ-liệu`,children:`Truy cập dữ liệu`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Truy xuất giá trị theo khóa. Nếu không tìm thấy, nó sẽ tạo giá trị mới bằng cách sử dụng factory giá trị mặc định hoặc giá trị trực tiếp.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — khóa lưu trữ duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: (() => T) | T`}),` — giá trị mặc định hoặc hàm trả về giá trị mặc định nếu không tìm thấy.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, giá trị sẽ được bao gồm trong JSON cho máy khách (mặc định: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportContextError: boolean`}),` — mặc định báo lỗi khi thiếu ngữ cảnh máy chủ. Mã khởi tạo có thể truyền `,c.jsx(t.code,{children:`false`}),` khi lấy chính trình báo lỗi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T`}),` — giá trị được lưu trữ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const user = ServerStorage.get('user', () => ({ id: 1, name: 'Alice' }), true)
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsx(t.p,{children:`Lưu một giá trị vào kho lưu trữ.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — khóa lưu trữ duy nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: (() => T) | T`}),` — giá trị hoặc hàm trả về giá trị để lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — nếu là `,c.jsx(t.code,{children:`true`}),`, giá trị sẽ được bao gồm trong JSON cho máy khách (mặc định: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageList?: ServerStorageList`}),` — danh sách kho lưu trữ tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`T`}),` — giá trị đã lưu.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ServerStorage.set('theme', 'dark', true)
`})}),`
`,c.jsx(t.h3,{id:`tiện-ích-và-vòng-đời`,children:`Tiện ích và vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(key: string): boolean`}),` — Kiểm tra sự tồn tại của một khóa trong ngữ cảnh hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setErrorStatus(hide: boolean): void`}),` — Thiết lập việc ẩn lỗi thiếu ngữ cảnh trong `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key: string): void`}),` — Xóa một giá trị theo khóa khỏi kho lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Đặt lại kho lưu trữ, xóa tất cả dữ liệu đã lưu và bộ lắng nghe. Hữu ích cho việc dọn dẹp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(listener: () => Record<string, unknown> | undefined): typeof ServerStorage`}),` — Khởi tạo kho lưu trữ với bộ lắng nghe ngữ cảnh. Trên máy chủ, bộ lắng nghe này sẽ trả về một đối tượng duy nhất cho mỗi yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toString(): string`}),` — Tạo một thẻ HTML `,c.jsx(t.code,{children:`<script type="application/json">`}),` chứa tất cả dữ liệu được đánh dấu để hydration.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-kiểu-dữ-liệu-types`,children:`Các kiểu dữ liệu (Types)`}),`
`,c.jsx(t.h3,{id:`serverstorageitem`,children:c.jsx(t.code,{children:`ServerStorageItem`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — Giá trị được lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hydration: boolean`}),` — Giá trị có được bao gồm trong quá trình hydration phía máy khách hay không.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`serverstoragelist`,children:c.jsx(t.code,{children:`ServerStorageList`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Record<string, ServerStorageItem>`}),` — Bản đồ các phần tử lưu trữ phía máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-ly-trong-ssr`,children:`Cách ly trong SSR`}),`
`,c.jsxs(t.p,{children:[`Trong các ứng dụng phía máy khách thông thường, trạng thái toàn cục thuộc về một người dùng duy nhất. Tuy nhiên, trong môi trường SSR, một quy trình Node.js xử lý nhiều yêu cầu đồng thời. Để ngăn chặn dữ liệu của người dùng này "rò rỉ" sang yêu cầu của người dùng khác (Ô nhiễm trạng thái), `,c.jsx(t.code,{children:`ServerStorage`}),` phải được cách ly chính xác.`]}),`
`,c.jsxs(t.p,{children:[`Để đạt được điều này, bạn phải khởi tạo `,c.jsx(t.code,{children:`ServerStorage`}),` bằng phương thức `,c.jsx(t.code,{children:`init`}),`. Phương thức này chấp nhận một hàm lắng nghe trả về một đối tượng dữ liệu duy nhất cho ngữ cảnh yêu cầu hiện tại.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsx(t.p,{children:`Quan trọng: Việc cách ly chính xác là cực kỳ quan trọng đối với bảo mật. Nếu không được cấu hình, dữ liệu từ người dùng này có thể được cung cấp cho người dùng khác.`}),`
`]}),`
`,c.jsx(t.h3,{id:`nodejs-asynclocalstorage`,children:`Node.js (AsyncLocalStorage)`}),`
`,c.jsxs(t.p,{children:[`Cách được khuyến nghị cho Node.js là sử dụng `,c.jsx(t.code,{children:`AsyncLocalStorage`}),` để lưu trữ ngữ cảnh trong suốt một yêu cầu không đồng bộ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AsyncLocalStorage } from 'node:async_hooks'
import { ServerStorage } from '@dxtmisha/functional-basic'

const als = new AsyncLocalStorage<Record<string, unknown>>()

// Khởi tạo
ServerStorage.init(() => als.getStore() || {})

// Sử dụng trong máy chủ
http.createServer((req, res) => {
  als.run({}, () => {
    // Tất cả các lệnh gọi đến ServerStorage bên trong khối này sẽ được cách ly
    ServerStorage.set('requestId', () => req.id)
  })
})
`})}),`
`,c.jsx(t.h3,{id:`nuxt--nitro`,children:`Nuxt / Nitro`}),`
`,c.jsxs(t.p,{children:[`Trong Nuxt/Nitro, việc cách ly được quản lý thông qua ngữ cảnh sự kiện `,c.jsx(t.code,{children:`h3`}),` bằng cách sử dụng `,c.jsx(t.code,{children:`useEvent()`}),` bên trong một plugin máy chủ.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// server/plugins/server-storage.ts
import { ServerStorage } from '@dxtmisha/functional-basic'

export default defineNitroPlugin(() => {
  ServerStorage.init(() => {
    try {
      return useEvent().context
    } catch {
      return {}
    }
  })
})
`})}),`
`,c.jsx(t.h2,{id:`hydration-chuyển-dữ-liệu-sang-máy-khách`,children:`Hydration (Chuyển dữ liệu sang máy khách)`}),`
`,c.jsx(t.p,{children:`Hydration là quá trình chuyển trạng thái ứng dụng được thiết lập trên máy chủ sang máy khách. Điều này cho phép trình duyệt tiếp tục công việc từ nơi máy chủ dừng lại, đảm bảo tính nhất quán và ngăn chặn việc tìm kiếm dữ liệu thừa hoặc hiện tượng "nhấp nháy" (flickering) trong quá trình tải trang.`}),`
`,c.jsx(t.h3,{id:`1-xác-định-dữ-liệu-để-hydration`,children:`1. Xác định dữ liệu để Hydration`}),`
`,c.jsxs(t.p,{children:[`Khi sử dụng `,c.jsx(t.code,{children:`set()`}),` hoặc `,c.jsx(t.code,{children:`get()`}),`, hãy truyền `,c.jsx(t.code,{children:`true`}),` làm tham số thứ ba (`,c.jsx(t.code,{children:`hydration`}),`). Chỉ những giá trị được đánh dấu theo cách này mới được chuyển sang máy khách.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Thiết lập trên máy chủ
ServerStorage.set('userSettings', () => ({ fontSize: 16 }), true)
`})}),`
`,c.jsx(t.h3,{id:`2-chèn-trạng-thái-vào-html`,children:`2. Chèn trạng thái vào HTML`}),`
`,c.jsxs(t.p,{children:[`Trên máy chủ, bạn phải gọi `,c.jsx(t.code,{children:`ServerStorage.toString()`}),` và chèn kết quả của nó vào mẫu trang của bạn (thường ở cuối thẻ `,c.jsx(t.code,{children:`<body>`}),`, trước các tập lệnh ứng dụng của bạn).`]}),`
`,c.jsx(t.p,{children:`Phương thức này tạo ra một thẻ script đặc biệt:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<script id="__ui:server:storage:id__" type="application/json">
  {"userSettings":{"fontSize":16}}
<\/script>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};