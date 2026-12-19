import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/figma/Classes/FigmaPostCode - Xác minh tin nhắn`}),`
`,c.jsx(n.h1,{id:`lớp-figmapostcode`,children:`Lớp FigmaPostCode`}),`
`,c.jsx(n.p,{children:`Lớp tiện ích để quản lý mã xác minh duy nhất được sử dụng cho tính toàn vẹn của tin nhắn giữa plugin Figma (backend) và UI (frontend). Điều này đảm bảo rằng các tin nhắn được nhận bởi một bên thực sự được gửi bởi bên kia của cùng một phiên plugin.`}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bảo mật`}),` — Ngăn chặn sự can thiệp tin nhắn giữa các plugin khác nhau.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khóa phiên`}),` — Mã chỉ có thể được đặt một lần cho mỗi phiên, đảm bảo tính nhất quán.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động tạo`}),` — Một mã ngẫu nhiên được tạo theo mặc định (ví dụ: `,c.jsx(n.code,{children:`figma-123456`}),`) nếu không được đặt thủ công.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức-tĩnh`,children:`Các phương thức tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(code?: string): boolean`}),` — Kiểm tra xem mã được cung cấp có khớp với mã tin nhắn hiện tại hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): string`}),` — Trả về mã tin nhắn hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(code: string): void`}),` — Đặt một mã tin nhắn mới. Chỉ có thể thành công một lần.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khuyến-nghị`,children:`Khuyến nghị`}),`
`,c.jsxs(n.p,{children:[`Để đảm bảo xác thực ổn định và duy nhất, bạn nên sử dụng trường `,c.jsx(n.code,{children:`id`}),` từ tệp `,c.jsx(n.code,{children:`manifest.json`}),` của plugin làm mã bảo mật.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import manifest from '../manifest.json'
import { FigmaPostCode } from '@dxtmisha/figma'

// Thiết lập mã xác thực bằng ID duy nhất của plugin từ manifest
FigmaPostCode.set(manifest.id)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};