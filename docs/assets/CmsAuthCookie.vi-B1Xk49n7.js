import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthCookie - Vận chuyển cookie phiên`}),`
`,c.jsx(t.h1,{id:`lớp-cmsauthcookie`,children:`Lớp CmsAuthCookie`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsAuthCookie`}),` là `,c.jsx(t.strong,{children:`bộ vận chuyển HTTP cookie phiên độc lập với framework`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` được xây dựng trên `,c.jsx(t.code,{children:`CookieStorage`}),` từ `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`. Lớp đóng gói việc đọc, ghi và xóa mã phiên không minh bạch của CMS, áp dụng các thuộc tính bảo mật mặc định (`,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(t.code,{children:`path: '/'`}),`) và chống ghi đè bằng `,c.jsx(t.code,{children:`undefined`}),` hoặc prototype pollution.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thuộc tính bảo mật mặc định`}),` — tự động áp dụng `,c.jsx(t.code,{children:`httpOnly: true`}),`, `,c.jsx(t.code,{children:`secure: true`}),`, `,c.jsx(t.code,{children:`sameSite: 'lax'`}),` và `,c.jsx(t.code,{children:`path: '/'`}),` trừ khi được ghi đè rõ ràng bằng giá trị hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hợp nhất an toàn & cô lập`}),` — loại bỏ thuộc tính `,c.jsx(t.code,{children:`undefined`}),`, ghi đè `,c.jsx(t.code,{children:`age`}),` và các khóa prototype pollution (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) trong hàm khởi tạo, đồng thời trả về bản sao `,c.jsx(t.code,{children:`CookieOptions`}),` mới ở mỗi lần gọi `,c.jsx(t.code,{children:`getOptions()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ưu tiên token tường minh & cắt khoảng trắng`}),` — `,c.jsx(t.code,{children:`getToken()`}),` ưu tiên token truyền trực tiếp không rỗng trước khi quay về đọc từ `,c.jsx(t.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sẵn sàng cho SSR & đa framework`}),` — ủy quyền tuần tự hóa và phân tích cookie cho `,c.jsx(t.code,{children:`CookieStorage`}),`, hoạt động đồng nhất trên Nitro/H3, Express, Fastify, Hono và trình duyệt.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieName?: string | null`}),` — tên cookie phiên tùy chọn (được cắt khoảng trắng; mặc định là `,c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),` = `,c.jsx(t.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — thuộc tính `,c.jsx(t.code,{children:`CookieStorage`}),` cơ sở tùy chọn được hợp nhất an toàn lên trên cấu hình mặc định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hằng-số`,children:`Hằng số`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — tên cookie phiên HTTP mặc định khi `,c.jsx(t.code,{children:`cookieName`}),` bị bỏ qua, nullish hoặc chỉ chứa khoảng trắng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình--kiểm-tra`,children:`Cấu hình & kiểm tra`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — trả về tên cookie phiên đã cấu hình.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — trả về đối tượng `,c.jsx(t.code,{children:`CookieOptions`}),` mới đã chuẩn hóa với mặc định bảo mật, tùy chọn cơ sở và `,c.jsx(t.code,{children:`age`}),` hữu hạn tùy chọn (`,c.jsx(t.code,{children:`Max-Age`}),` tính bằng giây).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vận-chuyển-token`,children:`Vận chuyển token`}),`
`,c.jsx(t.h4,{id:`gettoken`,children:c.jsx(t.code,{children:`getToken`})}),`
`,c.jsxs(t.p,{children:[`Đọc và cắt khoảng trắng mã phiên không minh bạch từ tham số truyền trực tiếp hoặc từ `,c.jsx(t.code,{children:`CookieStorage.get()`}),`. Trả về `,c.jsx(t.code,{children:`undefined`}),` nếu cả hai đều không có chuỗi khác rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`explicitToken?: unknown`}),` — token truyền trực tiếp tùy chọn (ví dụ từ yêu cầu API hoặc header).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — chuỗi token đã cắt khoảng trắng khác rỗng, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Tính toán giá trị `,c.jsx(t.code,{children:`Max-Age`}),` không âm an toàn tính bằng giây từ `,c.jsx(t.code,{children:`expiresAt`}),` so với `,c.jsx(t.code,{children:`now`}),` (kẹp các mốc quá khứ hoặc `,c.jsx(t.code,{children:`Date`}),` không hợp lệ về `,c.jsx(t.code,{children:`0`}),`) và ghi cookie phiên qua `,c.jsx(t.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken: string`}),` — mã phiên không minh bạch gốc để lưu vào cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt: Date`}),` — thời điểm hết hạn của phiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu hiện tại.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Xóa cookie phiên đã cấu hình thông qua `,c.jsx(t.code,{children:`CookieStorage.remove()`}),`, giữ nguyên các thuộc tính `,c.jsx(t.code,{children:`path`}),`, `,c.jsx(t.code,{children:`domain`}),`, `,c.jsx(t.code,{children:`sameSite`}),`, `,c.jsx(t.code,{children:`secure`}),` và `,c.jsx(t.code,{children:`httpOnly`}),` cùng với `,c.jsx(t.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};