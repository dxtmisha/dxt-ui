import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsPassword - Băm và xác thực mật khẩu (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmspassword`,children:`Lớp CmsPassword`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsPassword`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để băm và xác thực mật khẩu với khả năng gắn thêm trình xử lý bên ngoài (như Argon2 hoặc bcrypt). Khi không cấu hình listener tùy chỉnh, lớp mặc định sử dụng thuật toán tích hợp sẵn `,c.jsx(n.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) với salt ngẫu nhiên 16 byte và so sánh hằng thời gian.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mã hóa tích hợp không phụ thuộc thư viện ngoài`}),` — sử dụng `,c.jsx(n.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(n.code,{children:`100.000`}),` vòng lặp, salt ngẫu nhiên 16 byte, khóa dẫn xuất 32 byte) trên Node.js, Edge runtime và trình duyệt.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — cho phép thay thế độc lập hàm băm và/hoặc hàm xác thực thông qua `,c.jsx(n.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xác thực hằng thời gian (Constant-Time)`}),` — so sánh từng byte qua `,c.jsx(n.code,{children:`isEqualBytes`}),` để tránh rò rỉ kênh bên theo thời gian, trả về `,c.jsx(n.code,{children:`false`}),` an toàn khi gặp `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, giá trị không phải chuỗi hoặc chuỗi băm hỏng.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giữ nguyên khoảng trắng & tích hợp `,c.jsx(n.code,{children:`ErrorCenter`})]}),` — giữ nguyên khoảng trắng hợp lệ trong mật khẩu và báo lỗi có cấu trúc qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` trong nhóm `,c.jsx(n.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(n.h4,{id:`cmspasswordinit`,children:c.jsx(n.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký các hàm xử lý băm và xác thực mật khẩu bên ngoài tùy chọn. Truyền `,c.jsx(n.code,{children:`undefined`}),` cho một trong hai tham số sẽ giữ thao tác đó trên triển khai mặc định Web Crypto PBKDF2.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hashListener?: CmsPasswordHashListener`}),` — Hàm băm mật khẩu đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — Hàm xác thực mật khẩu đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`typeof CmsPassword`}),` — Tham chiếu lớp `,c.jsx(n.code,{children:`CmsPassword`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordreset`,children:c.jsx(n.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(n.p,{children:`Đặt lại các hàm xử lý băm và xác thực mật khẩu tùy chỉnh về triển khai mặc định Web Crypto PBKDF2.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(n.h3,{id:`băm-và-xác-thực`,children:`Băm và xác thực`}),`
`,c.jsx(n.h4,{id:`cmspasswordhash`,children:c.jsx(n.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(n.p,{children:[`Băm mật khẩu dạng văn bản thuần bằng `,c.jsx(n.code,{children:`hashListener`}),` đã cấu hình hoặc bộ định dạng tích hợp Web Crypto PBKDF2-HMAC-SHA256 (`,c.jsx(n.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Ném lỗi `,c.jsx(n.code,{children:`cms-password:invalidPassword`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` nếu `,c.jsx(n.code,{children:`password`}),` rỗng hoặc không phải chuỗi.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Mật khẩu không rỗng cần băm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),` — Chuỗi băm mật khẩu đã mã hóa.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(n.h4,{id:`cmspasswordverify`,children:c.jsx(n.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(n.p,{children:[`Xác thực mật khẩu ứng viên với chuỗi băm đã lưu bằng `,c.jsx(n.code,{children:`verifyListener`}),` đã cấu hình hoặc kiểm tra hằng thời gian Web Crypto PBKDF2. Trả về `,c.jsx(n.code,{children:`false`}),` an toàn khi `,c.jsx(n.code,{children:`password`}),` hoặc `,c.jsx(n.code,{children:`hash`}),` bị bỏ qua, là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),`, không phải chuỗi, rỗng hoặc sai định dạng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — Mật khẩu ứng viên cần kiểm tra.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hash?: unknown`}),` — Chuỗi băm mật khẩu đã lưu (ví dụ: `,c.jsx(n.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu mật khẩu khớp với chuỗi băm, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmspasswordhashlistener`,children:c.jsx(n.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string) => Promise<string> | string`}),` — Chữ ký hàm callback băm mật khẩu tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmspasswordverifylistener`,children:c.jsx(n.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — Chữ ký hàm callback xác thực mật khẩu tùy chỉnh.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};