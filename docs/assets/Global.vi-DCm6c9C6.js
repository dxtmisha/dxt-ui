import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/Global - Dữ liệu Toàn cục`}),`
`,c.jsx(n.h1,{id:`lớp-global`,children:`Lớp Global`}),`
`,c.jsxs(n.p,{children:[`Một lớp tiện ích tĩnh để lưu trữ và truy xuất dữ liệu toàn cục của ứng dụng. Cấu hình không rỗng đầu tiên xác định các khóa cấp cao nhất. Dùng `,c.jsx(n.code,{children:`get()`}),` để đọc từng giá trị. Các đối tượng lồng nhau được trả về theo tham chiếu.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khởi tạo một lần`}),` — `,c.jsx(n.code,{children:`add()`}),` lưu tập thuộc tính an toàn không rỗng đầu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập SSR`}),` — Dữ liệu được lưu trữ qua `,c.jsx(n.code,{children:`ServerStorage`}),`, đảm bảo cô lập giữa các yêu cầu trên máy chủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Không quản lý trạng thái`}),` — Chỉ dành cho cấu hình tĩnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truy cập tĩnh`}),` — tất cả các phương thức đều là tĩnh, loại bỏ nhu cầu khởi tạo (`,c.jsx(n.code,{children:`new Global()`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cách-sử-dụng-cơ-bản`,children:`Cách sử dụng cơ bản`}),`
`,c.jsx(n.p,{children:`Vì lớp này là tĩnh, các phương thức của nó có thể được gọi trực tiếp.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Global } from '@dxtmisha/functional-basic'

// Thiết lập một lần (ví dụ: khi ứng dụng tải)
Global.add({
  apiUrl: 'https://api.myapp.com',
  appName: 'My Application'
})

// Lấy giá trị theo khóa
console.log(Global.get('apiUrl')) // 'https://api.myapp.com'
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<R = unknown, D = undefined>(name: string, defaultValue?: D)`}),` — Trả về giá trị thuộc tính riêng theo khóa, hoặc `,c.jsx(n.code,{children:`defaultValue`}),` (mặc định `,c.jsx(n.code,{children:`undefined`}),`) nếu khóa không tồn tại hoặc bằng `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data: Record<string, unknown>): void`}),` — Lưu tập thuộc tính riêng có thể liệt kê không rỗng đầu tiên, bỏ qua `,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),` và `,c.jsx(n.code,{children:`prototype`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.h3,{id:`truy-xuất-dữ-liệu`,children:`Truy xuất dữ liệu`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Global } from '@dxtmisha/functional-basic'

const apiUrl = Global.get<string>('apiUrl')
console.log(apiUrl) // 'https://api.myapp.com'

const flags = Global.get<Record<string, boolean>>('featureFlags')
console.log(flags?.darkMode ?? false)
`})}),`
`,c.jsx(n.h3,{id:`khởi-tạo-khi-ứng-dụng-bắt-đầu`,children:`Khởi tạo khi ứng dụng bắt đầu`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`// main.ts (chạy một lần trước khi mount ứng dụng)
Global.add(window.__SERVER_DATA__ ?? {})

// Ở bất kỳ đâu trong code
const serverId = Global.get('serverId')
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};