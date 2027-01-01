import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsPassword - Băm và xác thực mật khẩu (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmspassword`,children:`Lớp CmsPassword`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsPassword`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để băm và xác thực mật khẩu với khả năng gắn thêm trình xử lý bên ngoài (như Argon2 hoặc bcrypt). Khi không cấu hình listener tùy chỉnh, lớp mặc định sử dụng thuật toán tích hợp sẵn `,c.jsx(t.strong,{children:`Web Crypto API PBKDF2-HMAC-SHA256`}),` (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`) với salt ngẫu nhiên 16 byte và so sánh hằng thời gian.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Mã hóa tích hợp không phụ thuộc thư viện ngoài`}),` — sử dụng `,c.jsx(t.code,{children:`globalThis.crypto`}),` PBKDF2-HMAC-SHA256 (`,c.jsx(t.code,{children:`100.000`}),` vòng lặp, salt ngẫu nhiên 16 byte, khóa dẫn xuất 32 byte) trên Node.js, Edge runtime và trình duyệt.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — cho phép thay thế độc lập hàm băm và/hoặc hàm xác thực thông qua `,c.jsx(t.code,{children:`CmsPassword.init(hashListener, verifyListener)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xác thực hằng thời gian (Constant-Time)`}),` — so sánh từng byte qua `,c.jsx(t.code,{children:`isEqualBytes`}),` để tránh rò rỉ kênh bên theo thời gian, trả về `,c.jsx(t.code,{children:`false`}),` an toàn khi gặp `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, giá trị không phải chuỗi hoặc chuỗi băm hỏng.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giữ nguyên khoảng trắng & tích hợp `,c.jsx(t.code,{children:`ErrorCenter`})]}),` — giữ nguyên khoảng trắng hợp lệ trong mật khẩu và báo lỗi có cấu trúc qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` trong nhóm `,c.jsx(t.code,{children:`CMS_PASSWORD_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-password'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(t.h4,{id:`cmspasswordinit`,children:c.jsx(t.code,{children:`CmsPassword.init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký các hàm xử lý băm và xác thực mật khẩu bên ngoài tùy chọn. Truyền `,c.jsx(t.code,{children:`undefined`}),` cho một trong hai tham số sẽ giữ thao tác đó trên triển khai mặc định Web Crypto PBKDF2.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hashListener?: CmsPasswordHashListener`}),` — Hàm băm mật khẩu đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`verifyListener?: CmsPasswordVerifyListener`}),` — Hàm xác thực mật khẩu đồng bộ hoặc bất đồng bộ tùy chỉnh.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`typeof CmsPassword`}),` — Tham chiếu lớp `,c.jsx(t.code,{children:`CmsPassword`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import argon2 from 'argon2'
import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.init(
  password => argon2.hash(password),
  (password, hash) => argon2.verify(hash, password)
)
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordreset`,children:c.jsx(t.code,{children:`CmsPassword.reset`})}),`
`,c.jsx(t.p,{children:`Đặt lại các hàm xử lý băm và xác thực mật khẩu tùy chỉnh về triển khai mặc định Web Crypto PBKDF2.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

CmsPassword.reset()
`})}),`
`,c.jsx(t.h3,{id:`băm-và-xác-thực`,children:`Băm và xác thực`}),`
`,c.jsx(t.h4,{id:`cmspasswordhash`,children:c.jsx(t.code,{children:`CmsPassword.hash`})}),`
`,c.jsxs(t.p,{children:[`Băm mật khẩu dạng văn bản thuần bằng `,c.jsx(t.code,{children:`hashListener`}),` đã cấu hình hoặc bộ định dạng tích hợp Web Crypto PBKDF2-HMAC-SHA256 (`,c.jsx(t.code,{children:`pbkdf2$sha256$100000$<salt>$<hash>`}),`). Ném lỗi `,c.jsx(t.code,{children:`cms-password:invalidPassword`}),` qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` nếu `,c.jsx(t.code,{children:`password`}),` rỗng hoặc không phải chuỗi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Mật khẩu không rỗng cần băm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),` — Chuỗi băm mật khẩu đã mã hóa.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const passwordHash = await CmsPassword.hash('SecretPass123!')
// 'pbkdf2$sha256$100000$...'
`})}),`
`,c.jsx(t.h4,{id:`cmspasswordverify`,children:c.jsx(t.code,{children:`CmsPassword.verify`})}),`
`,c.jsxs(t.p,{children:[`Xác thực mật khẩu ứng viên với chuỗi băm đã lưu bằng `,c.jsx(t.code,{children:`verifyListener`}),` đã cấu hình hoặc kiểm tra hằng thời gian Web Crypto PBKDF2. Trả về `,c.jsx(t.code,{children:`false`}),` an toàn khi `,c.jsx(t.code,{children:`password`}),` hoặc `,c.jsx(t.code,{children:`hash`}),` bị bỏ qua, là `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),`, không phải chuỗi, rỗng hoặc sai định dạng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — Mật khẩu ứng viên cần kiểm tra.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hash?: unknown`}),` — Chuỗi băm mật khẩu đã lưu (ví dụ: `,c.jsx(t.code,{children:`user?.passwordHash`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu mật khẩu khớp với chuỗi băm, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPassword } from '@dxtmisha/cms-api'

const isValid = await CmsPassword.verify('SecretPass123!', user?.passwordHash)
// true | false
`})}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmspasswordhashlistener`,children:c.jsx(t.code,{children:`CmsPasswordHashListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string) => Promise<string> | string`}),` — Chữ ký hàm callback băm mật khẩu tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmspasswordverifylistener`,children:c.jsx(t.code,{children:`CmsPasswordVerifyListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(password: string, hash: string) => Promise<boolean> | boolean`}),` — Chữ ký hàm callback xác thực mật khẩu tùy chỉnh.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};