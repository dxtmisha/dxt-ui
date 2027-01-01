import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/figma/Classes/FigmaPostCode - Xác minh tin nhắn`}),`
`,c.jsx(t.h1,{id:`lớp-figmapostcode`,children:`Lớp FigmaPostCode`}),`
`,c.jsx(t.p,{children:`Lớp tiện ích để quản lý mã xác minh duy nhất được sử dụng cho tính toàn vẹn của tin nhắn giữa plugin Figma (backend) và UI (frontend). Điều này đảm bảo rằng các tin nhắn được nhận bởi một bên thực sự được gửi bởi bên kia của cùng một phiên plugin.`}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bảo mật`}),` — Ngăn chặn sự can thiệp tin nhắn giữa các plugin khác nhau.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Khóa phiên`}),` — Mã chỉ có thể được đặt một lần cho mỗi phiên, đảm bảo tính nhất quán.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động tạo`}),` — Một mã ngẫu nhiên được tạo theo mặc định (ví dụ: `,c.jsx(t.code,{children:`figma-123456`}),`) nếu không được đặt thủ công.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức-tĩnh`,children:`Các phương thức tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(code?: string): boolean`}),` — Kiểm tra xem mã được cung cấp có khớp với mã tin nhắn hiện tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): string`}),` — Trả về mã tin nhắn hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(code: string): void`}),` — Đặt một mã tin nhắn mới. Chỉ có thể thành công một lần.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khuyến-nghị`,children:`Khuyến nghị`}),`
`,c.jsxs(t.p,{children:[`Để đảm bảo xác thực ổn định và duy nhất, bạn nên sử dụng trường `,c.jsx(t.code,{children:`id`}),` từ tệp `,c.jsx(t.code,{children:`manifest.json`}),` của plugin làm mã bảo mật.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import manifest from '../manifest.json'
import { FigmaPostCode } from '@dxtmisha/figma'

// Thiết lập mã xác thực bằng ID duy nhất của plugin từ manifest
FigmaPostCode.set(manifest.id)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};