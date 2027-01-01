import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorage - Lưu trữ khóa-giá trị (Static)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsstorage`,children:`Lớp CmsStorage`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsStorage`}),` là `,c.jsx(n.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` dùng để lưu trữ và truy xuất dữ liệu khóa-giá trị xuyên suốt các yêu cầu với TTL tùy chọn và phân nhóm logic, hỗ trợ gắn các hệ thống lưu trữ bên ngoài (như Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached hoặc Cloudflare KV). Khi chưa cấu hình listener bên ngoài qua `,c.jsx(n.code,{children:`CmsStorage.init()`}),`, lớp tự động sử dụng `,c.jsx(n.code,{children:`Map`}),` trong bộ nhớ được khởi tạo lười (lazy), có cơ chế tự dọn dẹp và sao chép sâu thông qua `,c.jsx(n.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ dự phòng khởi tạo lười kèm TTL`}),` — chỉ cấp phát `,c.jsx(n.code,{children:`Map`}),` ở lần ghi đầu tiên (`,c.jsx(n.code,{children:`set`}),`), tự động xóa khóa hết hạn khi đọc (`,c.jsx(n.code,{children:`get`}),`) và dọn các mục hết hạn khi đạt ngưỡng `,c.jsx(n.code,{children:`1000`}),` mục.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(n.code,{children:`init`}),` / `,c.jsx(n.code,{children:`reset`}),`)`]}),` — cho phép cấu hình độc lập các hàm `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),` và `,c.jsx(n.code,{children:`clear`}),` cho hệ thống phân tán (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Phân nhóm logic (`,c.jsx(n.code,{children:`group`}),`)`]}),` — chuẩn hóa tên nhóm thông qua `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),` và cách ly khóa theo nhóm không xung đột, giúp `,c.jsx(n.code,{children:`clear(group)`}),` chỉ xóa dữ liệu trong nhóm tương ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bất biến sâu & bảo vệ biên`}),` — sao chép sâu object, mảng và các kiểu tích hợp (`,c.jsx(n.code,{children:`Date`}),`, `,c.jsx(n.code,{children:`RegExp`}),`) bằng `,c.jsx(n.code,{children:`copyObject()`}),`, bỏ qua khóa rỗng/khoảng trắng/không phải chuỗi và lưu trữ an toàn các giá trị falsy (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(n.h4,{id:`cmsstorageinit`,children:c.jsx(n.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký các hàm xử lý lưu trữ bên ngoài tùy chọn (ví dụ: Redis, Nitro `,c.jsx(n.code,{children:`useStorage`}),`, Memcached). Truyền `,c.jsx(n.code,{children:`undefined`}),` cho bất kỳ tham số nào sẽ giữ thao tác đó trên triển khai bộ nhớ tích hợp sẵn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListener?: CmsStorageGetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để đọc giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setListener?: CmsStorageSetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để ghi giá trị kèm TTL tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clearListener?: CmsStorageClearListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa toàn bộ hoặc theo nhóm.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`typeof CmsStorage`}),` — Tham chiếu lớp `,c.jsx(n.code,{children:`CmsStorage`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(n.h4,{id:`cmsstoragereset`,children:c.jsx(n.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(n.p,{children:[`Khôi phục toàn bộ hàm xử lý về triển khai bộ nhớ tích hợp sẵn, xóa mọi mục đang lưu và giải phóng tham chiếu `,c.jsx(n.code,{children:`Map`}),` nội bộ.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(n.h3,{id:`thao-tác-lưu-trữ`,children:`Thao tác lưu trữ`}),`
`,c.jsx(n.h4,{id:`cmsstoragehas`,children:c.jsx(n.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(n.p,{children:[`Kiểm tra xem có tồn tại mục chưa hết hạn cho khóa và nhóm tùy chọn hay không (bao gồm cả giá trị falsy hợp lệ như `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),` hoặc `,c.jsx(n.code,{children:`null`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu tồn tại giá trị chưa hết hạn, ngược lại là `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageget`,children:c.jsx(n.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(n.p,{children:[`Đọc giá trị theo khóa đã chuẩn hóa và nhóm tùy chọn từ listener bên ngoài hoặc bộ nhớ tích hợp sẵn. Trả về `,c.jsx(n.code,{children:`undefined`}),` khi khóa rỗng, không phải chuỗi, không tồn tại hoặc đã hết hạn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — Bản sao sâu của giá trị đã lưu, hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageset`,children:c.jsx(n.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(n.p,{children:[`Lưu trữ giá trị với thời gian sống TTL tùy chọn (tính bằng mili-giây) thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn. Không thực hiện gì nếu `,c.jsx(n.code,{children:`key`}),` rỗng, chỉ có khoảng trắng hoặc không phải chuỗi; giá trị `,c.jsx(n.code,{children:`ttlMs`}),` không dương hoặc không hữu hạn được lưu vĩnh viễn (không hết hạn).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — Giá trị cần lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — Thời gian sống tùy chọn tính bằng mili-giây (số nguyên dương `,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageremove`,children:c.jsx(n.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(n.p,{children:`Xóa giá trị đã lưu theo khóa đã chuẩn hóa và nhóm tùy chọn thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(n.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`cmsstorageclear`,children:c.jsx(n.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(n.p,{children:[`Xóa toàn bộ các mục (hoặc chỉ các mục thuộc nhóm `,c.jsx(n.code,{children:`group`}),` được chỉ định) thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn cần xóa. Nếu bỏ qua hoặc rỗng, xóa toàn bộ các mục.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(n.h3,{id:`đọc-một-lần`,children:`Đọc một lần`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Đọc mục đã lưu và xóa nó trong cùng một thao tác.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsstoragegetlistener`,children:c.jsx(n.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — Chữ ký hàm callback tùy chỉnh để đọc giá trị từ bộ nhớ ngoài.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragesetlistener`,children:c.jsx(n.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để ghi giá trị kèm TTL tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageremovelistener`,children:c.jsx(n.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để xóa giá trị theo khóa.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageclearlistener`,children:c.jsx(n.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`(group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để xóa toàn bộ hoặc theo nhóm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:c.jsx(n.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — Hàm đọc theo khóa tùy chỉnh cho `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — Hàm ghi theo khóa tùy chỉnh cho `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — Hàm xóa theo khóa tùy chỉnh cho `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — Hàm dọn dẹp bộ nhớ tùy chỉnh cho `,c.jsx(n.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};