import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthToken - Mã phiên không minh bạch & SHA-256 (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauthtoken`,children:`Lớp CmsAuthToken`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuthToken`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích bảo mật tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để tạo mã phiên không minh bạch (opaque session token) an toàn mật mã, băm bằng thuật toán SHA-256 thông qua `,c.jsx(n.strong,{children:`Web Crypto API`}),` tiêu chuẩn (`,c.jsx(n.code,{children:`globalThis.crypto`}),`) và so sánh chuỗi hoặc giá trị băm trong thời gian hằng số. Lớp không phụ thuộc vào các API riêng của Node.js và hoạt động đồng nhất trên Node.js, Bun, Deno, Nitro, Cloudflare Workers, Edge runtime và trình duyệt.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mã phiên không minh bạch an toàn mật mã`}),` — tạo chuỗi Base64URL an toàn cho URL không có ký tự đệm `,c.jsx(n.code,{children:`=`}),` theo RFC 4648 Section 5 bằng `,c.jsx(n.code,{children:`crypto.getRandomValues()`}),`, tự động giới hạn độ dài byte trong khoảng `,c.jsx(n.code,{children:`16`}),`–`,c.jsx(n.code,{children:`128`}),` byte (mặc định `,c.jsx(n.code,{children:`32`}),` byte / 256 bit).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Băm SHA-256 an toàn cho cơ sở dữ liệu`}),` — tính toán chuỗi băm thập lục phân SHA-256 dài 64 ký tự chữ thường bằng `,c.jsx(n.code,{children:`crypto.subtle.digest('SHA-256', ...)`}),` để không bao giờ phải lưu token gốc trong cơ sở dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`So sánh UTF-8 hằng thời gian (Constant-Time)`}),` — so sánh từng byte UTF-8 không thoát sớm trong `,c.jsx(n.code,{children:`isEqual()`}),` nhằm chống tấn công kênh bên theo thời gian và trả về `,c.jsx(n.code,{children:`false`}),` an toàn khi gặp giá trị bỏ trống, `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` hoặc không phải chuỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`An toàn SSR phi trạng thái & tích hợp `,c.jsx(n.code,{children:`ErrorCenter`})]}),` — không lưu trạng thái thay đổi cục bộ hay biến toàn cục của trình duyệt, định tuyến lỗi tập trung qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` trong nhóm `,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-auth'`}),`) mà không làm lộ nội dung token.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cmsauthtokengenerate`,children:c.jsx(n.code,{children:`CmsAuthToken.generate`})}),`
`,c.jsxs(n.p,{children:[`Tạo một mã phiên không minh bạch dạng Base64URL không ký tự đệm an toàn mật mã bằng Web Crypto `,c.jsx(n.code,{children:`getRandomValues()`}),`. Các số nguyên dương nằm ngoài khoảng `,c.jsx(n.code,{children:`[16, 128]`}),` sẽ được kẹp về biên gần nhất; các giá trị không dương, số thập phân, `,c.jsx(n.code,{children:`NaN`}),` hoặc vô hạn sẽ quay về mặc định `,c.jsx(n.code,{children:`32`}),` byte (`,c.jsx(n.code,{children:`43`}),` ký tự).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`byteLength: number = 32`}),` — số byte ngẫu nhiên cần tạo (kẹp trong khoảng `,c.jsx(n.code,{children:`16`}),` đến `,c.jsx(n.code,{children:`128`}),`, mặc định `,c.jsx(n.code,{children:`32`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),` — chuỗi mã phiên mã hóa Base64URL (`,c.jsx(n.code,{children:`[A-Za-z0-9_-]`}),`) không có ký tự `,c.jsx(n.code,{children:`=`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

// Mặc định 32 byte (256 bit) -> 43 ký tự Base64URL
const sessionToken = CmsAuthToken.generate()

// Độ dài tùy chỉnh 64 byte (512 bit) -> 86 ký tự Base64URL
const longToken = CmsAuthToken.generate(64)
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenhash`,children:c.jsx(n.code,{children:`CmsAuthToken.hash`})}),`
`,c.jsxs(n.p,{children:[`Tính toán chuỗi băm thập lục phân SHA-256 chữ thường dài 64 ký tự cho mã phiên để lưu trữ an toàn trong cơ sở dữ liệu. Giữ nguyên chính xác các byte UTF-8 mà không cắt khoảng trắng. Ném lỗi `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` nếu `,c.jsx(n.code,{children:`token`}),` rỗng hoặc không phải chuỗi, và `,c.jsx(n.code,{children:`cms-auth:cryptoUnavailable`}),` nếu Web Crypto API không khả dụng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`token: string`}),` — chuỗi mã phiên gốc không rỗng cần băm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — chuỗi băm thập lục phân SHA-256 dài 64 ký tự chữ thường.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const rawToken = CmsAuthToken.generate()
const tokenHash = await CmsAuthToken.hash(rawToken)
// Lưu \`tokenHash\` vào cơ sở dữ liệu; chỉ gửi \`rawToken\` qua cookie HttpOnly
`})}),`
`,c.jsx(n.h3,{id:`cmsauthtokenisequal`,children:c.jsx(n.code,{children:`CmsAuthToken.isEqual`})}),`
`,c.jsxs(n.p,{children:[`So sánh hai giá trị trong thời gian hằng số trên biểu diễn byte UTF-8 để chống rò rỉ kênh bên theo thời gian. Trả về `,c.jsx(n.code,{children:`false`}),` an toàn khi một trong hai giá trị bị bỏ qua, là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`left?: unknown`}),` — giá trị thứ nhất cần so sánh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`right?: unknown`}),` — giá trị thứ hai cần so sánh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` nếu cả hai giá trị đều là chuỗi giống hệt nhau, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthToken } from '@dxtmisha/cms-api'

const isMatch = CmsAuthToken.isEqual(receivedHash, storedHash)
// Xử lý an toàn giá trị tùy chọn/nullish từ request mà không cần kiểm tra thêm
const isSafe = CmsAuthToken.isEqual(headerToken, expectedToken)
`})}),`
`,c.jsx(n.h2,{id:`bảo-mật--định-tuyến-lỗi`,children:`Bảo mật & Định tuyến lỗi`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mô hình lưu trữ mã phiên`}),` — luôn chỉ lưu `,c.jsx(n.code,{children:`await CmsAuthToken.hash(rawToken)`}),` trong bảng cơ sở dữ liệu (như `,c.jsx(n.code,{children:`CmsSessionItem`}),`), và chỉ truyền `,c.jsx(n.code,{children:`rawToken`}),` qua cookie `,c.jsx(n.code,{children:`HttpOnly; Secure; SameSite=Lax`}),` hoặc header `,c.jsx(n.code,{children:`Authorization: Bearer`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Mã lỗi (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP = 'cms-auth'`}),`)`]}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unauthorized`}),` — được ném bởi `,c.jsx(n.code,{children:`hash()`}),` khi `,c.jsx(n.code,{children:`token`}),` rỗng hoặc không phải chuỗi (không bao giờ đính kèm token gốc vào `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cryptoUnavailable`}),` — được ném bởi `,c.jsx(n.code,{children:`generate()`}),` hoặc `,c.jsx(n.code,{children:`hash()`}),` khi `,c.jsx(n.code,{children:`globalThis.crypto`}),`, `,c.jsx(n.code,{children:`crypto.subtle.digest`}),` hoặc `,c.jsx(n.code,{children:`crypto.getRandomValues`}),` không khả dụng trong môi trường chạy.`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};