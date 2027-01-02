import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorage - Lưu trữ khóa-giá trị (Static)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsstorage`,children:`Lớp CmsStorage`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsStorage`}),` là `,c.jsx(t.strong,{children:`Lớp tiện ích tĩnh`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` dùng để lưu trữ và truy xuất dữ liệu khóa-giá trị xuyên suốt các yêu cầu với TTL tùy chọn và phân nhóm logic, hỗ trợ gắn các hệ thống lưu trữ bên ngoài (như Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached hoặc Cloudflare KV). Khi chưa cấu hình listener bên ngoài qua `,c.jsx(t.code,{children:`CmsStorage.init()`}),`, lớp tự động sử dụng `,c.jsx(t.code,{children:`Map`}),` trong bộ nhớ được khởi tạo lười (lazy), có cơ chế tự dọn dẹp và sao chép sâu thông qua `,c.jsx(t.code,{children:`copyObject()`}),`.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ dự phòng khởi tạo lười kèm TTL`}),` — chỉ cấp phát `,c.jsx(t.code,{children:`Map`}),` ở lần ghi đầu tiên (`,c.jsx(t.code,{children:`set`}),`), tự động xóa khóa hết hạn khi đọc (`,c.jsx(t.code,{children:`get`}),`) và dọn các mục hết hạn khi đạt ngưỡng `,c.jsx(t.code,{children:`1000`}),` mục.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ gắn provider bên ngoài (`,c.jsx(t.code,{children:`init`}),` / `,c.jsx(t.code,{children:`reset`}),`)`]}),` — cho phép cấu hình độc lập các hàm `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),` và `,c.jsx(t.code,{children:`clear`}),` cho hệ thống phân tán (Redis, KV, Nitro storage).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Phân nhóm logic (`,c.jsx(t.code,{children:`group`}),`)`]}),` — chuẩn hóa tên nhóm thông qua `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),` và cách ly khóa theo nhóm không xung đột, giúp `,c.jsx(t.code,{children:`clear(group)`}),` chỉ xóa dữ liệu trong nhóm tương ứng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bất biến sâu & bảo vệ biên`}),` — sao chép sâu object, mảng và các kiểu tích hợp (`,c.jsx(t.code,{children:`Date`}),`, `,c.jsx(t.code,{children:`RegExp`}),`) bằng `,c.jsx(t.code,{children:`copyObject()`}),`, bỏ qua khóa rỗng/khoảng trắng/không phải chuỗi và lưu trữ an toàn các giá trị falsy (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsx(t.h4,{id:`cmsstorageinit`,children:c.jsx(t.code,{children:`CmsStorage.init`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký các hàm xử lý lưu trữ bên ngoài tùy chọn (ví dụ: Redis, Nitro `,c.jsx(t.code,{children:`useStorage`}),`, Memcached). Truyền `,c.jsx(t.code,{children:`undefined`}),` cho bất kỳ tham số nào sẽ giữ thao tác đó trên triển khai bộ nhớ tích hợp sẵn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListener?: CmsStorageGetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để đọc giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setListener?: CmsStorageSetListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để ghi giá trị kèm TTL tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeListener?: CmsStorageRemoveListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clearListener?: CmsStorageClearListener`}),` — Hàm xử lý đồng bộ hoặc bất đồng bộ tùy chỉnh để xóa toàn bộ hoặc theo nhóm.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`typeof CmsStorage`}),` — Tham chiếu lớp `,c.jsx(t.code,{children:`CmsStorage`}),` để hỗ trợ gọi chuỗi.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"import { CmsStorage } from '@dxtmisha/cms-api'\n\nCmsStorage.init(\n  async (key, group) => redis.get(`${group ?? 'default'}:${key}`),\n  async (key, value, ttlMs, group) => redis.set(`${group ?? 'default'}:${key}`, value, { px: ttlMs }),\n  async (key, group) => redis.del(`${group ?? 'default'}:${key}`),\n  async (group) => redis.clearGroup(group)\n)\n"})}),`
`,c.jsx(t.h4,{id:`cmsstoragereset`,children:c.jsx(t.code,{children:`CmsStorage.reset`})}),`
`,c.jsxs(t.p,{children:[`Khôi phục toàn bộ hàm xử lý về triển khai bộ nhớ tích hợp sẵn, xóa mọi mục đang lưu và giải phóng tham chiếu `,c.jsx(t.code,{children:`Map`}),` nội bộ.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

CmsStorage.reset()
`})}),`
`,c.jsx(t.h3,{id:`thao-tác-lưu-trữ`,children:`Thao tác lưu trữ`}),`
`,c.jsx(t.h4,{id:`cmsstoragehas`,children:c.jsx(t.code,{children:`CmsStorage.has`})}),`
`,c.jsxs(t.p,{children:[`Kiểm tra xem có tồn tại mục chưa hết hạn cho khóa và nhóm tùy chọn hay không (bao gồm cả giá trị falsy hợp lệ như `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),` hoặc `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu tồn tại giá trị chưa hết hạn, ngược lại là `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const exists = await CmsStorage.has('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageget`,children:c.jsx(t.code,{children:`CmsStorage.get`})}),`
`,c.jsxs(t.p,{children:[`Đọc giá trị theo khóa đã chuẩn hóa và nhóm tùy chọn từ listener bên ngoài hoặc bộ nhớ tích hợp sẵn. Trả về `,c.jsx(t.code,{children:`undefined`}),` khi khóa rỗng, không phải chuỗi, không tồn tại hoặc đã hết hạn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — Bản sao sâu của giá trị đã lưu, hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

const record = await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageset`,children:c.jsx(t.code,{children:`CmsStorage.set`})}),`
`,c.jsxs(t.p,{children:[`Lưu trữ giá trị với thời gian sống TTL tùy chọn (tính bằng mili-giây) thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn. Không thực hiện gì nếu `,c.jsx(t.code,{children:`key`}),` rỗng, chỉ có khoảng trắng hoặc không phải chuỗi; giá trị `,c.jsx(t.code,{children:`ttlMs`}),` không dương hoặc không hữu hạn được lưu vĩnh viễn (không hết hạn).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — Giá trị cần lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — Thời gian sống tùy chọn tính bằng mili-giây (số nguyên dương `,c.jsx(t.code,{children:`>= 1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.set('login:admin', { attempts: 1 }, 15 * 60 * 1000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageremove`,children:c.jsx(t.code,{children:`CmsStorage.remove`})}),`
`,c.jsx(t.p,{children:`Xóa giá trị đã lưu theo khóa đã chuẩn hóa và nhóm tùy chọn thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — Khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn (ví dụ: `,c.jsx(t.code,{children:`'auth:rate-limit'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`cmsstorageclear`,children:c.jsx(t.code,{children:`CmsStorage.clear`})}),`
`,c.jsxs(t.p,{children:[`Xóa toàn bộ các mục (hoặc chỉ các mục thuộc nhóm `,c.jsx(t.code,{children:`group`}),` được chỉ định) thông qua listener bên ngoài hoặc bộ nhớ tích hợp sẵn.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — Nhóm lưu trữ logic tùy chọn cần xóa. Nếu bỏ qua hoặc rỗng, xóa toàn bộ các mục.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorage } from '@dxtmisha/cms-api'

await CmsStorage.clear('auth:rate-limit')
await CmsStorage.clear()
`})}),`
`,c.jsx(t.h3,{id:`đọc-một-lần`,children:`Đọc một lần`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorage.consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Đọc mục đã lưu và xóa nó trong cùng một thao tác.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsstoragegetlistener`,children:c.jsx(t.code,{children:`CmsStorageGetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<unknown> | unknown`}),` — Chữ ký hàm callback tùy chỉnh để đọc giá trị từ bộ nhớ ngoài.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragesetlistener`,children:c.jsx(t.code,{children:`CmsStorageSetListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, value: unknown, ttlMs?: number, group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để ghi giá trị kèm TTL tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageremovelistener`,children:c.jsx(t.code,{children:`CmsStorageRemoveListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(key: string, group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để xóa giá trị theo khóa.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageclearlistener`,children:c.jsx(t.code,{children:`CmsStorageClearListener`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`(group?: string) => Promise<void> | void`}),` — Chữ ký hàm callback tùy chỉnh để xóa toàn bộ hoặc theo nhóm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:c.jsx(t.code,{children:`CmsStorageInitOptions`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — Hàm đọc theo khóa tùy chỉnh cho `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — Hàm ghi theo khóa tùy chỉnh cho `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — Hàm xóa theo khóa tùy chỉnh cho `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — Hàm dọn dẹp bộ nhớ tùy chỉnh cho `,c.jsx(t.code,{children:`initCmsApi()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};