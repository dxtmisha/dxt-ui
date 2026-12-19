import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsAuthCookie - Vận chuyển cookie phiên`}),`
`,c.jsx(n.h1,{id:`lớp-cmsauthcookie`,children:`Lớp CmsAuthCookie`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsAuthCookie`}),` là `,c.jsx(n.strong,{children:`bộ vận chuyển HTTP cookie phiên độc lập với framework`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` được xây dựng trên `,c.jsx(n.code,{children:`CookieStorage`}),` từ `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`. Lớp đóng gói việc đọc, ghi và xóa mã phiên không minh bạch của CMS, áp dụng các thuộc tính bảo mật mặc định (`,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),`, `,c.jsx(n.code,{children:`path: '/'`}),`) và chống ghi đè bằng `,c.jsx(n.code,{children:`undefined`}),` hoặc prototype pollution.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thuộc tính bảo mật mặc định`}),` — tự động áp dụng `,c.jsx(n.code,{children:`httpOnly: true`}),`, `,c.jsx(n.code,{children:`secure: true`}),`, `,c.jsx(n.code,{children:`sameSite: 'lax'`}),` và `,c.jsx(n.code,{children:`path: '/'`}),` trừ khi được ghi đè rõ ràng bằng giá trị hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất an toàn & cô lập`}),` — loại bỏ thuộc tính `,c.jsx(n.code,{children:`undefined`}),`, ghi đè `,c.jsx(n.code,{children:`age`}),` và các khóa prototype pollution (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) trong hàm khởi tạo, đồng thời trả về bản sao `,c.jsx(n.code,{children:`CookieOptions`}),` mới ở mỗi lần gọi `,c.jsx(n.code,{children:`getOptions()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ưu tiên token tường minh & cắt khoảng trắng`}),` — `,c.jsx(n.code,{children:`getToken()`}),` ưu tiên token truyền trực tiếp không rỗng trước khi quay về đọc từ `,c.jsx(n.code,{children:`CookieStorage.get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sẵn sàng cho SSR & đa framework`}),` — ủy quyền tuần tự hóa và phân tích cookie cho `,c.jsx(n.code,{children:`CookieStorage`}),`, hoạt động đồng nhất trên Nitro/H3, Express, Fastify, Hono và trình duyệt.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthCookie(
  cookieName?: string | null,
  cookieOptions?: Omit<CookieOptions, 'age'> | null
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieName?: string | null`}),` — tên cookie phiên tùy chọn (được cắt khoảng trắng; mặc định là `,c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME`}),` = `,c.jsx(n.code,{children:`'cms_session'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookieOptions?: Omit<CookieOptions, 'age'> | null`}),` — thuộc tính `,c.jsx(n.code,{children:`CookieStorage`}),` cơ sở tùy chọn được hợp nhất an toàn lên trên cấu hình mặc định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hằng-số`,children:`Hằng số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CMS_AUTH_DEFAULT_COOKIE_NAME = 'cms_session'`}),` — tên cookie phiên HTTP mặc định khi `,c.jsx(n.code,{children:`cookieName`}),` bị bỏ qua, nullish hoặc chỉ chứa khoảng trắng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình--kiểm-tra`,children:`Cấu hình & kiểm tra`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — trả về tên cookie phiên đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(ageSeconds?: number): CookieOptions`}),` — trả về đối tượng `,c.jsx(n.code,{children:`CookieOptions`}),` mới đã chuẩn hóa với mặc định bảo mật, tùy chọn cơ sở và `,c.jsx(n.code,{children:`age`}),` hữu hạn tùy chọn (`,c.jsx(n.code,{children:`Max-Age`}),` tính bằng giây).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vận-chuyển-token`,children:`Vận chuyển token`}),`
`,c.jsx(n.h4,{id:`gettoken`,children:c.jsx(n.code,{children:`getToken`})}),`
`,c.jsxs(n.p,{children:[`Đọc và cắt khoảng trắng mã phiên không minh bạch từ tham số truyền trực tiếp hoặc từ `,c.jsx(n.code,{children:`CookieStorage.get()`}),`. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu cả hai đều không có chuỗi khác rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`explicitToken?: unknown`}),` — token truyền trực tiếp tùy chọn (ví dụ từ yêu cầu API hoặc header).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — chuỗi token đã cắt khoảng trắng khác rỗng, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('cms_session')
const token = cookie.getToken()
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Tính toán giá trị `,c.jsx(n.code,{children:`Max-Age`}),` không âm an toàn tính bằng giây từ `,c.jsx(n.code,{children:`expiresAt`}),` so với `,c.jsx(n.code,{children:`now`}),` (kẹp các mốc quá khứ hoặc `,c.jsx(n.code,{children:`Date`}),` không hợp lệ về `,c.jsx(n.code,{children:`0`}),`) và ghi cookie phiên qua `,c.jsx(n.code,{children:`CookieStorage.set()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken: string`}),` — mã phiên không minh bạch gốc để lưu vào cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt: Date`}),` — thời điểm hết hạn của phiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — mốc thời gian tham chiếu hiện tại.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie('dxt_cms_sid', { sameSite: 'strict' })
const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

cookie.set('raw-opaque-token', expiresAt)
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Xóa cookie phiên đã cấu hình thông qua `,c.jsx(n.code,{children:`CookieStorage.remove()`}),`, giữ nguyên các thuộc tính `,c.jsx(n.code,{children:`path`}),`, `,c.jsx(n.code,{children:`domain`}),`, `,c.jsx(n.code,{children:`sameSite`}),`, `,c.jsx(n.code,{children:`secure`}),` và `,c.jsx(n.code,{children:`httpOnly`}),` cùng với `,c.jsx(n.code,{children:`Max-Age=-1`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie } from '@dxtmisha/cms-api'

const cookie = new CmsAuthCookie()
cookie.clear()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};