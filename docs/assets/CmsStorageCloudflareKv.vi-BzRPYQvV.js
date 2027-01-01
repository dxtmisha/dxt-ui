import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageCloudflareKv - Nhà cung cấp Cloudflare Workers KV`}),`
`,c.jsx(t.h1,{id:`lớp-cmsstoragecloudflarekv`,children:`Lớp CmsStorageCloudflareKv`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` kế thừa `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` để triển khai `,c.jsx(t.code,{children:`CmsStorageProvider`}),` trên `,c.jsx(t.strong,{children:`Cloudflare Workers KV`}),`, hỗ trợ cả REST API qua SDK tùy chọn chính thức `,c.jsx(t.code,{children:`cloudflare`}),` lẫn binding `,c.jsx(t.code,{children:`KVNamespace`}),` trực tiếp trong Cloudflare Workers.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hai chế độ (REST API & Workers Binding)`}),` — chạy trên máy chủ Node.js qua SDK `,c.jsx(t.code,{children:`cloudflare`}),` (`,c.jsx(t.code,{children:`accountId`}),`, `,c.jsx(t.code,{children:`namespaceId`}),`, `,c.jsx(t.code,{children:`apiToken`}),`) và trực tiếp bên trong Cloudflare Workers qua `,c.jsx(t.code,{children:`namespace`}),` (`,c.jsx(t.code,{children:`KVNamespace`}),`); chế độ binding được ưu tiên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ TTL dưới 1 phút & TTL gốc`}),` — gửi `,c.jsx(t.code,{children:`expiration_ttl`}),` / `,c.jsx(t.code,{children:`expirationTtl`}),` gốc khi `,c.jsx(t.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` giây và lưu chính xác `,c.jsx(t.code,{children:`expiresAt`}),` (mili giây) trong JSON cho TTL ngắn hơn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xóa hàng loạt phân trang & đồng thời giới hạn`}),` — dùng `,c.jsx(t.code,{children:`keys.list`}),` + `,c.jsx(t.code,{children:`bulkDelete`}),` (tối đa `,c.jsx(t.code,{children:`10.000`}),` khóa/lô và báo lỗi `,c.jsx(t.code,{children:`unsuccessful_keys`}),` qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`) ở chế độ SDK, hoặc phân trang `,c.jsx(t.code,{children:`list`}),` + xóa theo nhóm giới hạn (`,c.jsx(t.code,{children:`50`}),` khóa/đợt) trên `,c.jsx(t.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Client khởi tạo lười dùng chung`}),` — tạo an toàn duy nhất một thực thể SDK `,c.jsx(t.code,{children:`Cloudflare`}),` ngay cả khi nhiều lời gọi REST API đầu tiên chạy đồng thời.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — binding `,c.jsx(t.code,{children:`KVNamespace`}),` tùy chọn của Cloudflare Workers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly accountId: string`}),` — ID tài khoản Cloudflare đã loại bỏ khoảng trắng (bắt buộc ở chế độ REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly namespaceId: string`}),` — ID namespace KV đã loại bỏ khoảng trắng (bắt buộc ở chế độ REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly apiToken?: string`}),` — API token Cloudflare tùy chọn dùng khi khởi tạo lười `,c.jsx(t.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — cấu hình client SDK `,c.jsx(t.code,{children:`Cloudflare`}),` tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Cloudflare`}),` — thực thể client SDK `,c.jsx(t.code,{children:`Cloudflare`}),` được lưu đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(t.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp lưu trữ Cloudflare Workers KV. Xác thực `,c.jsx(t.code,{children:`accountId`}),` và `,c.jsx(t.code,{children:`namespaceId`}),` không rỗng qua `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),` khi không truyền `,c.jsx(t.code,{children:`options.namespace`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — cấu hình binding KV hoặc REST API Cloudflare.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — thực thể nhà cung cấp lưu trữ Cloudflare KV đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCmsApi } from '@dxtmisha/cms-api'

// Chế độ REST API (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsstorageabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — đọc và giải mã mục JSON chưa hết hạn từ Cloudflare KV, xóa lười các mục quá hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — tuần tự hóa và lưu mục JSON kèm TTL gốc khi >= `,c.jsx(t.code,{children:`60`}),` giây và kiểm soát `,c.jsx(t.code,{children:`expiresAt`}),` trong JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — xóa mục KV theo khóa và nhóm tùy chọn, bỏ qua phản hồi `,c.jsx(t.code,{children:`404`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(group?: string | null): Promise<void>`}),` — liệt kê và xóa toàn bộ khóa KV khớp tiền tố nhóm hoặc tiền tố nhà cung cấp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsStorage.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-triển-khai-bảo-vệ-protected`,children:`Phương thức triển khai bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — trả về client SDK `,c.jsx(t.code,{children:`Cloudflare`}),` đã cấu hình, nhập động `,c.jsx(t.code,{children:`cloudflare`}),` và tạo một thực thể dùng chung duy nhất khi chưa có.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — phân trang `,c.jsx(t.code,{children:`namespace.list()`}),` và xóa các khóa khớp theo từng nhóm đồng thời giới hạn (`,c.jsx(t.code,{children:`50`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — ủy quyền sang `,c.jsx(t.code,{children:`clearBindingByPrefix()`}),` ở chế độ binding hoặc duyệt `,c.jsx(t.code,{children:`keys.list()`}),` và gọi `,c.jsx(t.code,{children:`bulkDelete()`}),` theo lô `,c.jsx(t.code,{children:`10.000`}),` khóa ở chế độ REST API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — xóa khóa qua `,c.jsx(t.code,{children:`namespace.delete()`}),` hoặc `,c.jsx(t.code,{children:`values.delete()`}),`, bỏ qua `,c.jsx(t.code,{children:`404`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — thực thi `,c.jsx(t.code,{children:`bulkDelete()`}),` cho một lô khóa và ném lỗi nếu `,c.jsx(t.code,{children:`unsuccessful_keys`}),` không rỗng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc chuỗi JSON UTF-8 qua `,c.jsx(t.code,{children:`namespace.get(key, 'text')`}),` hoặc `,c.jsx(t.code,{children:`values.get()`}),`, trả về `,c.jsx(t.code,{children:`undefined`}),` khi không tồn tại (`,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — chuyển đổi TTL mili giây sang giây gốc (`,c.jsx(t.code,{children:`>= 60`}),`) hoặc trả về `,c.jsx(t.code,{children:`undefined`}),` cho giá trị ngắn/không dương/không hữu hạn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — ghi chuỗi JSON đã tuần tự hóa qua `,c.jsx(t.code,{children:`namespace.put()`}),` hoặc `,c.jsx(t.code,{children:`values.update()`}),` với TTL gốc tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — ID tài khoản Cloudflare (bắt buộc khi không truyền `,c.jsx(t.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespaceId?: string`}),` — ID namespace Cloudflare KV (bắt buộc khi không truyền `,c.jsx(t.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`apiToken?: string`}),` — API token Cloudflare tùy chọn để khởi tạo lười client SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Cloudflare`}),` — thực thể client SDK `,c.jsx(t.code,{children:`Cloudflare`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientOptions?: ClientOptions`}),` — tùy chọn `,c.jsx(t.code,{children:`ClientOptions`}),` khi tạo client SDK `,c.jsx(t.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — binding `,c.jsx(t.code,{children:`KVNamespace`}),` của Cloudflare Workers (ưu tiên hơn chế độ REST API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập dữ liệu.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — đọc giá trị văn bản UTF-8 theo khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — ghi giá trị với `,c.jsx(t.code,{children:`expirationTtl`}),` tùy chọn (giây).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delete(key: string): Promise<void>`}),` — xóa khóa khỏi namespace.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — liệt kê khóa theo tiền tố và con trỏ tùy chọn.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};