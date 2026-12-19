import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageCloudflareKv - Nhà cung cấp Cloudflare Workers KV`}),`
`,c.jsx(n.h1,{id:`lớp-cmsstoragecloudflarekv`,children:`Lớp CmsStorageCloudflareKv`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` kế thừa `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` để triển khai `,c.jsx(n.code,{children:`CmsStorageProvider`}),` trên `,c.jsx(n.strong,{children:`Cloudflare Workers KV`}),`, hỗ trợ cả REST API qua SDK tùy chọn chính thức `,c.jsx(n.code,{children:`cloudflare`}),` lẫn binding `,c.jsx(n.code,{children:`KVNamespace`}),` trực tiếp trong Cloudflare Workers.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hai chế độ (REST API & Workers Binding)`}),` — chạy trên máy chủ Node.js qua SDK `,c.jsx(n.code,{children:`cloudflare`}),` (`,c.jsx(n.code,{children:`accountId`}),`, `,c.jsx(n.code,{children:`namespaceId`}),`, `,c.jsx(n.code,{children:`apiToken`}),`) và trực tiếp bên trong Cloudflare Workers qua `,c.jsx(n.code,{children:`namespace`}),` (`,c.jsx(n.code,{children:`KVNamespace`}),`); chế độ binding được ưu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hỗ trợ TTL dưới 1 phút & TTL gốc`}),` — gửi `,c.jsx(n.code,{children:`expiration_ttl`}),` / `,c.jsx(n.code,{children:`expirationTtl`}),` gốc khi `,c.jsx(n.code,{children:`Math.ceil(ttlMs / 1000) >= 60`}),` giây và lưu chính xác `,c.jsx(n.code,{children:`expiresAt`}),` (mili giây) trong JSON cho TTL ngắn hơn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xóa hàng loạt phân trang & đồng thời giới hạn`}),` — dùng `,c.jsx(n.code,{children:`keys.list`}),` + `,c.jsx(n.code,{children:`bulkDelete`}),` (tối đa `,c.jsx(n.code,{children:`10.000`}),` khóa/lô và báo lỗi `,c.jsx(n.code,{children:`unsuccessful_keys`}),` qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`) ở chế độ SDK, hoặc phân trang `,c.jsx(n.code,{children:`list`}),` + xóa theo nhóm giới hạn (`,c.jsx(n.code,{children:`50`}),` khóa/đợt) trên `,c.jsx(n.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Client khởi tạo lười dùng chung`}),` — tạo an toàn duy nhất một thực thể SDK `,c.jsx(n.code,{children:`Cloudflare`}),` ngay cả khi nhiều lời gọi REST API đầu tiên chạy đồng thời.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespace?: CmsStorageCloudflareKvNamespace`}),` — binding `,c.jsx(n.code,{children:`KVNamespace`}),` tùy chọn của Cloudflare Workers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly accountId: string`}),` — ID tài khoản Cloudflare đã loại bỏ khoảng trắng (bắt buộc ở chế độ REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly namespaceId: string`}),` — ID namespace KV đã loại bỏ khoảng trắng (bắt buộc ở chế độ REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly apiToken?: string`}),` — API token Cloudflare tùy chọn dùng khi khởi tạo lười `,c.jsx(n.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientOptions?: ClientOptions`}),` — cấu hình client SDK `,c.jsx(n.code,{children:`Cloudflare`}),` tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Cloudflare`}),` — thực thể client SDK `,c.jsx(n.code,{children:`Cloudflare`}),` được lưu đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsstoragecloudflarekv`,children:c.jsx(n.code,{children:`new CmsStorageCloudflareKv`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp lưu trữ Cloudflare Workers KV. Xác thực `,c.jsx(n.code,{children:`accountId`}),` và `,c.jsx(n.code,{children:`namespaceId`}),` không rỗng qua `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),` khi không truyền `,c.jsx(n.code,{children:`options.namespace`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageCloudflareKvOptions`}),` — cấu hình binding KV hoặc REST API Cloudflare.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — thực thể nhà cung cấp lưu trữ Cloudflare KV đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageCloudflareKv, initCms } from '@dxtmisha/cms-api'

// Chế độ REST API (Node.js)
const storage = new CmsStorageCloudflareKv({
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID,
  namespaceId: process.env.CLOUDFLARE_KV_NAMESPACE_ID,
  apiToken: process.env.CLOUDFLARE_API_TOKEN,
  prefix: 'cms-storage'
})

await initCms({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsstorageabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsStorageAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T = unknown>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — đọc và giải mã mục JSON chưa hết hạn từ Cloudflare KV, xóa lười các mục quá hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T = unknown>(key: unknown, value: T, ttlMs?: number | null, group?: string | null): Promise<void>`}),` — tuần tự hóa và lưu mục JSON kèm TTL gốc khi >= `,c.jsx(n.code,{children:`60`}),` giây và kiểm soát `,c.jsx(n.code,{children:`expiresAt`}),` trong JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(key?: unknown, group?: string | null): Promise<void>`}),` — xóa mục KV theo khóa và nhóm tùy chọn, bỏ qua phản hồi `,c.jsx(n.code,{children:`404`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(group?: string | null): Promise<void>`}),` — liệt kê và xóa toàn bộ khóa KV khớp tiền tố nhóm hoặc tiền tố nhà cung cấp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsStorage.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ storage })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-triển-khai-bảo-vệ-protected`,children:`Phương thức triển khai bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Cloudflare>`}),` — trả về client SDK `,c.jsx(n.code,{children:`Cloudflare`}),` đã cấu hình, nhập động `,c.jsx(n.code,{children:`cloudflare`}),` và tạo một thực thể dùng chung duy nhất khi chưa có.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearBindingByPrefix(namespace: CmsStorageCloudflareKvNamespace, prefix: string): Promise<void>`}),` — phân trang `,c.jsx(n.code,{children:`namespace.list()`}),` và xóa các khóa khớp theo từng nhóm đồng thời giới hạn (`,c.jsx(n.code,{children:`50`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected clearByPrefix(prefix: string): Promise<void>`}),` — ủy quyền sang `,c.jsx(n.code,{children:`clearBindingByPrefix()`}),` ở chế độ binding hoặc duyệt `,c.jsx(n.code,{children:`keys.list()`}),` và gọi `,c.jsx(n.code,{children:`bulkDelete()`}),` theo lô `,c.jsx(n.code,{children:`10.000`}),` khóa ở chế độ REST API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRaw(storageKey: string): Promise<void>`}),` — xóa khóa qua `,c.jsx(n.code,{children:`namespace.delete()`}),` hoặc `,c.jsx(n.code,{children:`values.delete()`}),`, bỏ qua `,c.jsx(n.code,{children:`404`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteRestBatch(client: Cloudflare, batch: string[]): Promise<void>`}),` — thực thi `,c.jsx(n.code,{children:`bulkDelete()`}),` cho một lô khóa và ném lỗi nếu `,c.jsx(n.code,{children:`unsuccessful_keys`}),` không rỗng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc chuỗi JSON UTF-8 qua `,c.jsx(n.code,{children:`namespace.get(key, 'text')`}),` hoặc `,c.jsx(n.code,{children:`values.get()`}),`, trả về `,c.jsx(n.code,{children:`undefined`}),` khi không tồn tại (`,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveNativeTtlSeconds(ttlMs?: number): number | undefined`}),` — chuyển đổi TTL mili giây sang giây gốc (`,c.jsx(n.code,{children:`>= 60`}),`) hoặc trả về `,c.jsx(n.code,{children:`undefined`}),` cho giá trị ngắn/không dương/không hữu hạn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — ghi chuỗi JSON đã tuần tự hóa qua `,c.jsx(n.code,{children:`namespace.put()`}),` hoặc `,c.jsx(n.code,{children:`values.update()`}),` với TTL gốc tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvoptions`,children:`CmsStorageCloudflareKvOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — ID tài khoản Cloudflare (bắt buộc khi không truyền `,c.jsx(n.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespaceId?: string`}),` — ID namespace Cloudflare KV (bắt buộc khi không truyền `,c.jsx(n.code,{children:`namespace`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`apiToken?: string`}),` — API token Cloudflare tùy chọn để khởi tạo lười client SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Cloudflare`}),` — thực thể client SDK `,c.jsx(n.code,{children:`Cloudflare`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientOptions?: ClientOptions`}),` — tùy chọn `,c.jsx(n.code,{children:`ClientOptions`}),` khi tạo client SDK `,c.jsx(n.code,{children:`Cloudflare`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`namespace?: CmsStorageCloudflareKvNamespace`}),` — binding `,c.jsx(n.code,{children:`KVNamespace`}),` của Cloudflare Workers (ưu tiên hơn chế độ REST API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập dữ liệu.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstoragecloudflarekvnamespace`,children:`CmsStorageCloudflareKvNamespace`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(key: string, type?: 'text'): Promise<string | null>`}),` — đọc giá trị văn bản UTF-8 theo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>`}),` — ghi giá trị với `,c.jsx(n.code,{children:`expirationTtl`}),` tùy chọn (giây).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delete(key: string): Promise<void>`}),` — xóa khóa khỏi namespace.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list(options?: { prefix?: string, cursor?: string, limit?: number }): Promise<{ keys: Array<{ name: string }>, list_complete: boolean, cursor?: string }>`}),` — liệt kê khóa theo tiền tố và con trỏ tùy chọn.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};