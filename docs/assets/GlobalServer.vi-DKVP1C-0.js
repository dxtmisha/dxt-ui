import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GlobalServer - Dữ liệu Toàn cục Chung của Tiến trình`}),`
`,c.jsx(t.h1,{id:`lớp-globalserver`,children:`Lớp GlobalServer`}),`
`,c.jsxs(t.p,{children:[`Lớp tiện ích tĩnh kế thừa từ `,c.jsx(t.code,{children:`Global`}),` để lưu trữ và truy xuất dữ liệu toàn cục cấp tiến trình, dùng chung cho tất cả các yêu cầu SSR. Khác với `,c.jsx(t.code,{children:`Global`}),`, lớp này sử dụng một kho lưu trữ chung duy nhất cho toàn bộ tiến trình thay vì cô lập theo từng yêu cầu qua `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kho lưu trữ chung duy nhất trên SSR`}),` — Lưu một cấu hình cấp tiến trình duy nhất được chia sẻ giữa tất cả các yêu cầu SSR (độc lập với `,c.jsx(t.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khởi tạo một lần`}),` — Kế thừa `,c.jsx(t.code,{children:`Global.add()`}),`, lưu tập thuộc tính riêng an toàn không rỗng đầu tiên và bỏ qua các lần ghi sau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Không có phương thức reset công khai`}),` — Kho lưu trữ nằm trong trường tĩnh riêng tư (`,c.jsx(t.code,{children:`#item`}),`) và không có `,c.jsx(t.code,{children:`reset()`}),`, tránh việc xóa nhầm dữ liệu trong runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truy cập tĩnh`}),` — Tất cả các phương thức đều là tĩnh, không cần khởi tạo đối tượng (`,c.jsx(t.code,{children:`new GlobalServer()`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(t.p,{children:`Vì lớp này là tĩnh, các phương thức của nó có thể được gọi trực tiếp.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Thiết lập một lần khi máy chủ khởi động
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Dùng chung trên tất cả các yêu cầu SSR
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Trả về giá trị thuộc tính riêng theo khóa từ kho lưu trữ chung, hoặc `,c.jsx(t.code,{children:`defaultValue`}),` (mặc định `,c.jsx(t.code,{children:`undefined`}),`) nếu khóa không tồn tại hoặc bằng `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data: Record<string, unknown>): void`}),` — Lưu tập thuộc tính riêng có thể liệt kê không rỗng đầu tiên, bỏ qua `,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),` và `,c.jsx(t.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phạm-vi-ssr-dùng-chung`,children:`Phạm vi SSR dùng chung`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GlobalServer`}),` cố ý không sử dụng `,c.jsx(t.code,{children:`ServerStorage`}),` để cấu hình tĩnh cấp máy chủ được khởi tạo một lần khi khởi động luôn sẵn sàng cho mọi yêu cầu mà không cần khởi tạo lại theo từng yêu cầu.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Lưu ý bảo mật:`}),` Vì kho lưu trữ được dùng chung cho tất cả các yêu cầu SSR và người dùng, chỉ lưu cấu hình công khai không phụ thuộc vào người dùng (phiên bản ứng dụng, URL công khai, metadata bản dựng). Không bao giờ lưu dữ liệu người dùng, token phiên, cookie hoặc PII trong `,c.jsx(t.code,{children:`GlobalServer`}),` — hãy dùng `,c.jsx(t.code,{children:`Global`}),` hoặc `,c.jsx(t.code,{children:`ServerStorage`}),` cho dữ liệu cô lập theo yêu cầu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.h3,{id:`khởi-tạo-khi-máy-chủ-khởi-động`,children:`Khởi tạo khi máy chủ khởi động`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (chạy một lần khi khởi động tiến trình)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// Trong bất kỳ trình xử lý yêu cầu SSR nào
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(t.h3,{id:`kết-hợp-với-global`,children:[`Kết hợp với `,c.jsx(t.code,{children:`Global`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Cấp tiến trình (dùng chung cho mọi yêu cầu)
GlobalServer.add({ buildId: '2026.12.27' })

// Cấp yêu cầu (cô lập theo từng yêu cầu SSR qua ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};