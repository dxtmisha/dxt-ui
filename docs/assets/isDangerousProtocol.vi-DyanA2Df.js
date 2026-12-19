import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/media/Functions/isDangerousProtocol - Phát hiện các giao thức URL nguy hiểm`}),`
`,c.jsx(n.h1,{id:`isdangerousprotocol`,children:c.jsx(n.code,{children:`isDangerousProtocol`})}),`
`,c.jsxs(n.p,{children:[`Hàm tiện ích bảo mật được thiết kế để phát hiện các giao thức URL thực thi nguy hiểm (như `,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),` và `,c.jsx(n.code,{children:`vbscript:`}),`). Giúp ngăn chặn hiệu quả các lỗ hổng Cross-Site Scripting (XSS) và tấn công tiêm giao thức độc hại trong các liên kết, dữ liệu người dùng nhập và bộ xử lý hồ sơ mạng xã hội.`]}),`
`,c.jsx(n.h2,{id:`bảo-vệ-chống-vượt-qua-bộ-lọc-evasion-protection`,children:`Bảo vệ chống vượt qua bộ lọc (Evasion Protection)`}),`
`,c.jsxs(n.p,{children:[`Kẻ tấn công thường che giấu các giao thức nguy hiểm bằng nhiều kỹ thuật vượt kiểm tra (evasion) mà trình duyệt tự động chuẩn hóa trước khi thực thi mã kịch bản. `,c.jsx(n.code,{children:`isDangerousProtocol`}),` vô hiệu hóa các vectơ tấn công này:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại bỏ khoảng trắng:`}),` Cắt bỏ các ký tự khoảng trắng ASCII ở đầu, tab, ký tự xuống dòng và các dấu phân cách khoảng trắng Unicode (như Non-Breaking Space `,c.jsx(n.code,{children:`\\u00A0`}),`, Ideographic Space `,c.jsx(n.code,{children:`\\u3000`}),`, khoảng trắng toán học, dấu ngắt dòng và đoạn văn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc ký tự điều khiển:`}),` Bỏ qua các mã điều khiển ASCII C0 (`,c.jsx(n.code,{children:`0x00–0x1F`}),`, bao gồm byte rỗng `,c.jsx(n.code,{children:`\\0`}),`, tab và xuống dòng), ký tự `,c.jsx(n.code,{children:`DEL`}),` (`,c.jsx(n.code,{children:`0x7F`}),`) và các ký tự điều khiển C1 (`,c.jsx(n.code,{children:`0x80–0x9F`}),`) ở bất kỳ vị trí nào bên trong giao thức.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Vô hiệu hóa ký tự độ rộng bằng 0:`}),` Phát hiện và bỏ qua các ký tự định dạng vô hình trong Unicode (Zero-Width Space `,c.jsx(n.code,{children:`\\u200B`}),`, Zero-Width Non-Joiner `,c.jsx(n.code,{children:`\\u200C`}),`, Zero-Width Joiner `,c.jsx(n.code,{children:`\\u200D`}),`, Word Joiner `,c.jsx(n.code,{children:`\\u2060`}),` và Byte Order Mark `,c.jsx(n.code,{children:`\\uFEFF`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khả năng chống tấn công DoS & ReDoS:`}),` Quá trình phân tích cú pháp bị giới hạn bởi bộ đệm độ dài giao thức cố định (`,c.jsx(n.code,{children:`MAX_PROTOCOL_SCHEME_LENGTH = 15`}),`), đảm bảo thời gian chạy $O(1)$ và không cấp phát thêm bộ nhớ cho chuỗi lớn ngay cả khi xử lý chuỗi nhiều megabyte.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tối ưu hóa thoát sớm:`}),` Hoàn toàn bỏ qua việc thực thi biểu thức chính quy (RegExp) đối với các chuỗi không chứa dấu hai chấm `,c.jsx(n.code,{children:`:`}),`, tối ưu hóa tốc độ tối đa cho các tên người dùng và mã định danh thông thường.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — Giá trị cần kiểm tra (chuỗi, URL, tên người dùng hoặc dữ liệu bất kỳ trong runtime).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`trả-về`,children:`Trả về`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`boolean`}),` — Trả về `,c.jsx(n.code,{children:`true`}),` nếu giá trị chứa giao thức thực thi nguy hiểm (`,c.jsx(n.code,{children:`javascript:`}),`, `,c.jsx(n.code,{children:`data:`}),` hoặc `,c.jsx(n.code,{children:`vbscript:`}),`), và `,c.jsx(n.code,{children:`false`}),` trong các trường hợp còn lại.`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isDangerousProtocol } from '@dxtmisha/media'

// Liên kết trực tiếp chứa giao thức nguy hiểm
isDangerousProtocol('javascript:alert(1)') // true
isDangerousProtocol('data:text/html,<script>alert(1)<\/script>') // true
isDangerousProtocol('vbscript:msgbox(1)') // true

// Nỗ lực che giấu và vượt qua bộ lọc
isDangerousProtocol('   javascript:alert(1)') // true (khoảng trắng ở đầu)
isDangerousProtocol('\\u00A0javascript:alert(1)') // true (Unicode NBSP)
isDangerousProtocol('java\\0script:alert(1)') // true (chèn byte rỗng \\0)
isDangerousProtocol('j\\u200Ba\\uFEFFv\\u2060ascript:alert(1)') // true (ký tự độ rộng bằng 0)
isDangerousProtocol('JAVASCRIPT:void(0)') // true (không phân biệt chữ hoa/thường)

// Các giao thức tiêu chuẩn an toàn, tên miền và tên người dùng
isDangerousProtocol('https://github.com/dxtmisha') // false
isDangerousProtocol('mailto:support@example.com') // false
isDangerousProtocol('tel:+1234567890') // false
isDangerousProtocol('dxtmisha') // false
isDangerousProtocol('@dxtmisha') // false
isDangerousProtocol('/path/to/resource') // false

// Các giá trị không phải chuỗi hoặc rỗng
isDangerousProtocol(undefined) // false
isDangerousProtocol(null) // false
isDangerousProtocol(12345) // false
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};