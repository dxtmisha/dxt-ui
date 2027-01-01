import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma-code/Classes/FigmaPluginMessenger - Trình nhắn tin plugin (Backend)`}),`
`,c.jsxs(t.h1,{id:`lớp-figmapluginmessenger`,children:[`Lớp `,c.jsx(t.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(t.p,{children:[`Một trình nhắn tin chuyên dụng cho phía backend của plugin Figma. Nó mở rộng `,c.jsx(t.code,{children:`FigmaPostAbstract`}),` để cung cấp một lớp giao tiếp mạnh mẽ giữa logic chính của plugin (phía mã) và giao diện người dùng (UI).`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiến trúc Singleton`}),` — Sử dụng `,c.jsx(t.code,{children:`getInstance()`}),` để đảm bảo tất cả các phần của plugin đều sử dụng cùng một trung tâm giao tiếp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`API đơn giản hóa`}),` — Bọc các tiêu chuẩn `,c.jsx(t.code,{children:`figma.ui.postMessage`}),` và `,c.jsx(t.code,{children:`figma.ui.onmessage`}),` vào một giao diện dễ quản lý hơn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`An toàn kiểu dữ liệu`}),` — Hỗ trợ các kiểu generic cho tin nhắn để đảm bảo tính nhất quán của dữ liệu.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Truy cập thực thể singleton bằng phương thức tĩnh `,c.jsx(t.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`giao-tiếp-communication`,children:`Giao tiếp (Communication)`}),`
`,c.jsx(t.p,{children:`Các phương thức để gửi và nhận tin nhắn.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Gửi tin nhắn thuộc một loại cụ thể đến UI của Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Đặt lại thực thể singleton hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Kế thừa) Đăng ký một trình lắng nghe cho các tin nhắn từ UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(type: string): this`}),` — (Kế thừa) Xóa một trình lắng nghe.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};