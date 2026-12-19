import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma-code/Classes/FigmaPluginMessenger - Trình nhắn tin plugin (Backend)`}),`
`,c.jsxs(n.h1,{id:`lớp-figmapluginmessenger`,children:[`Lớp `,c.jsx(n.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(n.p,{children:[`Một trình nhắn tin chuyên dụng cho phía backend của plugin Figma. Nó mở rộng `,c.jsx(n.code,{children:`FigmaPostAbstract`}),` để cung cấp một lớp giao tiếp mạnh mẽ giữa logic chính của plugin (phía mã) và giao diện người dùng (UI).`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiến trúc Singleton`}),` — Sử dụng `,c.jsx(n.code,{children:`getInstance()`}),` để đảm bảo tất cả các phần của plugin đều sử dụng cùng một trung tâm giao tiếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`API đơn giản hóa`}),` — Bọc các tiêu chuẩn `,c.jsx(n.code,{children:`figma.ui.postMessage`}),` và `,c.jsx(n.code,{children:`figma.ui.onmessage`}),` vào một giao diện dễ quản lý hơn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`An toàn kiểu dữ liệu`}),` — Hỗ trợ các kiểu generic cho tin nhắn để đảm bảo tính nhất quán của dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Truy cập thực thể singleton bằng phương thức tĩnh `,c.jsx(n.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`giao-tiếp-communication`,children:`Giao tiếp (Communication)`}),`
`,c.jsx(n.p,{children:`Các phương thức để gửi và nhận tin nhắn.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Gửi tin nhắn thuộc một loại cụ thể đến UI của Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Đặt lại thực thể singleton hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Kế thừa) Đăng ký một trình lắng nghe cho các tin nhắn từ UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(type: string): this`}),` — (Kế thừa) Xóa một trình lắng nghe.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};