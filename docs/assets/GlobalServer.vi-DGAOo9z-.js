import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/GlobalServer - Dữ liệu Toàn cục Chung của Tiến trình`}),`
`,c.jsx(n.h1,{id:`lớp-globalserver`,children:`Lớp GlobalServer`}),`
`,c.jsxs(n.p,{children:[`Lớp tiện ích tĩnh kế thừa từ `,c.jsx(n.code,{children:`Global`}),` để lưu trữ và truy xuất dữ liệu toàn cục cấp tiến trình, dùng chung cho tất cả các yêu cầu SSR. Khác với `,c.jsx(n.code,{children:`Global`}),`, lớp này sử dụng một kho lưu trữ chung duy nhất cho toàn bộ tiến trình thay vì cô lập theo từng yêu cầu qua `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kho lưu trữ chung duy nhất trên SSR`}),` — Lưu một cấu hình cấp tiến trình duy nhất được chia sẻ giữa tất cả các yêu cầu SSR (độc lập với `,c.jsx(n.code,{children:`ServerStorage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo một lần`}),` — Kế thừa `,c.jsx(n.code,{children:`Global.add()`}),`, lưu tập thuộc tính riêng an toàn không rỗng đầu tiên và bỏ qua các lần ghi sau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không có phương thức reset công khai`}),` — Kho lưu trữ nằm trong trường tĩnh riêng tư (`,c.jsx(n.code,{children:`#item`}),`) và không có `,c.jsx(n.code,{children:`reset()`}),`, tránh việc xóa nhầm dữ liệu trong runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập tĩnh`}),` — Tất cả các phương thức đều là tĩnh, không cần khởi tạo đối tượng (`,c.jsx(n.code,{children:`new GlobalServer()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.p,{children:`Vì lớp này là tĩnh, các phương thức của nó có thể được gọi trực tiếp.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// Thiết lập một lần khi máy chủ khởi động
GlobalServer.add({
  appVersion: '1.0.0',
  apiBaseUrl: 'https://api.myapp.com'
})

// Dùng chung trên tất cả các yêu cầu SSR
console.log(GlobalServer.get<string>('appVersion')) // '1.0.0'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Trả về giá trị thuộc tính riêng theo khóa từ kho lưu trữ chung, hoặc `,c.jsx(n.code,{children:`defaultValue`}),` (mặc định `,c.jsx(n.code,{children:`undefined`}),`) nếu khóa không tồn tại hoặc bằng `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Lưu tập thuộc tính riêng có thể liệt kê không rỗng đầu tiên, bỏ qua `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` và `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phạm-vi-ssr-dùng-chung`,children:`Phạm vi SSR dùng chung`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GlobalServer`}),` cố ý không sử dụng `,c.jsx(n.code,{children:`ServerStorage`}),` để cấu hình tĩnh cấp máy chủ được khởi tạo một lần khi khởi động luôn sẵn sàng cho mọi yêu cầu mà không cần khởi tạo lại theo từng yêu cầu.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Lưu ý bảo mật:`}),` Vì kho lưu trữ được dùng chung cho tất cả các yêu cầu SSR và người dùng, chỉ lưu cấu hình công khai không phụ thuộc vào người dùng (phiên bản ứng dụng, URL công khai, metadata bản dựng). Không bao giờ lưu dữ liệu người dùng, token phiên, cookie hoặc PII trong `,c.jsx(n.code,{children:`GlobalServer`}),` — hãy dùng `,c.jsx(n.code,{children:`Global`}),` hoặc `,c.jsx(n.code,{children:`ServerStorage`}),` cho dữ liệu cô lập theo yêu cầu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`khởi-tạo-khi-máy-chủ-khởi-động`,children:`Khởi tạo khi máy chủ khởi động`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GlobalServer } from '@dxtmisha/functional-basic'

// server.ts (chạy một lần khi khởi động tiến trình)
GlobalServer.add({
  environment: 'production',
  publicApiUrl: 'https://api.example.com'
})

// Trong bất kỳ trình xử lý yêu cầu SSR nào
const publicApiUrl = GlobalServer.get<string>('publicApiUrl')
`})}),`
`,c.jsxs(n.h3,{id:`kết-hợp-với-global`,children:[`Kết hợp với `,c.jsx(n.code,{children:`Global`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global, GlobalServer } from '@dxtmisha/functional-basic'

// Cấp tiến trình (dùng chung cho mọi yêu cầu)
GlobalServer.add({ buildId: '2026.12.27' })

// Cấp yêu cầu (cô lập theo từng yêu cầu SSR qua ServerStorage)
Global.add({ tenantId: 'tenant-a' })
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};