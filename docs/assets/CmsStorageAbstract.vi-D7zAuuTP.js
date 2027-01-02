import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageAbstract - Lớp cơ sở nhà cung cấp lưu trữ (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsstorageabstract`,children:`Lớp CmsStorageAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(t.strong,{children:`lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` triển khai giao diện `,c.jsx(t.code,{children:`CmsStorageProvider`}),` cho các bộ điều hợp lưu trữ khóa-giá trị bên ngoài (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`). Lớp kế thừa chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện lỗi 404 SDK, kiểm tra cấu hình, tải lười SDK và định tuyến `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` từ `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, đồng thời bổ sung tuần tự hóa JSON kèm TTL và xóa lười mục hết hạn thuộc nhóm `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giao diện chuẩn `,c.jsx(t.code,{children:`CmsStorageProvider`})]}),` — triển khai `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),`, `,c.jsx(t.code,{children:`clear`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, ràng buộc tất cả phương thức công khai vào ngữ cảnh `,c.jsx(t.code,{children:`this`}),` trong hàm khởi tạo để truyền trực tiếp thực thể hoặc callback đã tách vào `,c.jsx(t.code,{children:`CmsStorage.init()`}),` hay `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập khóa và nhóm an toàn, không xung đột`}),` — tách biệt khóa gốc (`,c.jsx(t.code,{children:`root/<key>.json`}),`) và khóa theo nhóm (`,c.jsx(t.code,{children:`g/<group>/<key>.json`}),`) thông qua `,c.jsx(t.code,{children:`encodeSegment()`}),` (mã hóa ký tự URI và phân đoạn dấu chấm `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),`) cùng `,c.jsx(t.code,{children:`prefix`}),` đã chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng JSON TTL thống nhất`}),` — lưu `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` và xóa lười các mục hết hạn khi đọc (`,c.jsx(t.code,{children:`get()`}),`), không làm gián đoạn thao tác đọc nếu bước dọn dẹp gặp lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi tập trung`}),` — kiểm tra cấu hình bắt buộc qua `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, bọc lỗi thiếu gói SDK tùy chọn qua `,c.jsx(t.code,{children:`loadSdk()`}),`, và định tuyến lỗi tuần tự hóa hay lỗi backend qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(t.em,{children:[`(kế thừa từ `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),` tiền tố khóa đã chuẩn hóa dùng để cô lập dữ liệu thuộc thực thể nhà cung cấp hiện tại (đã loại bỏ dấu gạch chéo POSIX/Windows thừa, phân đoạn dấu chấm và byte NUL).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsstorageabstract`,children:c.jsx(t.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo lớp cơ sở nhà cung cấp lưu trữ, chuẩn hóa `,c.jsx(t.code,{children:`options.prefix`}),` và ràng buộc ngữ cảnh `,c.jsx(t.code,{children:`this`}),` cho `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`set`}),`, `,c.jsx(t.code,{children:`remove`}),` và `,c.jsx(t.code,{children:`clear`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsStorageBaseOptions = {}`}),` — cấu hình lưu trữ cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` — thực thể lớp cơ sở nhà cung cấp lưu trữ (được gọi qua `,c.jsx(t.code,{children:`super(options)`}),` ở các lớp kế thừa).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

export class CustomStorageProvider extends CmsStorageAbstract {
  constructor(options: CmsStorageBaseOptions = {}) {
    super(options)
  }

  protected async readRaw(storageKey: string): Promise<string | undefined> {
    return undefined
  }

  protected async writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void> {}
  protected async deleteRaw(storageKey: string): Promise<void> {}
  protected async clearByPrefix(prefix: string): Promise<void> {}
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`giao-diện-công-khai`,children:`Giao diện công khai`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Đọc và giải mã giá trị đã lưu theo khóa và nhóm tùy chọn. Trả về `,c.jsx(t.code,{children:`undefined`}),` khi khóa không hợp lệ, không tồn tại, dữ liệu bị hỏng hoặc đã hết hạn. Các mục hết hạn sẽ được xóa lười khỏi backend.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — khóa lưu trữ (được chuẩn hóa qua `,c.jsx(t.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn (được chuẩn hóa qua `,c.jsx(t.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<T | undefined>`}),` — giá trị đã lưu hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`set`,children:c.jsx(t.code,{children:`set`})}),`
`,c.jsxs(t.p,{children:[`Tuần tự hóa giá trị tương thích JSON kèm TTL tùy chọn (tính bằng mili giây) và ghi vào backend. Bỏ qua khóa rỗng hoặc không phải chuỗi, đồng thời định tuyến lỗi tuần tự hóa và lỗi ghi qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` với mã `,c.jsx(t.code,{children:`'write'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: unknown`}),` — khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — giá trị có thể tuần tự hóa JSON cần lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: number | null`}),` — thời gian sống tùy chọn tính bằng mili giây (giá trị không dương hoặc không hữu hạn sẽ lưu không thời hạn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — hoàn tất sau khi ghi xong.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsx(t.p,{children:`Xóa mục đã lưu theo khóa và nhóm logic tùy chọn khỏi backend. Bỏ qua khóa rỗng hoặc không phải chuỗi.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — khóa lưu trữ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — hoàn tất sau khi xóa xong.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(t.h4,{id:`clear`,children:c.jsx(t.code,{children:`clear`})}),`
`,c.jsxs(t.p,{children:[`Xóa toàn bộ mục thuộc nhóm chỉ định, hoặc toàn bộ mục trong phạm vi `,c.jsx(t.code,{children:`prefix`}),` đã chuẩn hóa của nhà cung cấp khi `,c.jsx(t.code,{children:`group`}),` bị bỏ qua hoặc rỗng.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn cần xóa.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — hoàn tất sau khi xóa các mục phù hợp.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Trả về các hàm xử lý `,c.jsx(t.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc ngữ cảnh, tương thích với `,c.jsx(t.code,{children:`CmsStorage.init()`}),` và `,c.jsx(t.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),` — đối tượng chứa các hàm xử lý lưu trữ đã ràng buộc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-backend-trừu-tượng-protected-abstract`,children:`Phương thức backend trừu tượng (Protected Abstract)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — xóa toàn bộ mục backend có khóa bắt đầu bằng `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — xóa mục thô theo khóa lưu trữ đầy đủ (không báo lỗi nếu không tồn tại).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc chuỗi UTF-8 thô đã tuần tự hóa theo khóa, trả về `,c.jsx(t.code,{children:`undefined`}),` khi không tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — ghi chuỗi JSON UTF-8 đã tuần tự hóa kèm `,c.jsx(t.code,{children:`ttlMs`}),` chuẩn hóa tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — giải mã an toàn chuỗi JSON và kiểm tra thời hạn qua trường số hữu hạn `,c.jsx(t.code,{children:`expiresAt`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — tuần tự hóa `,c.jsx(t.code,{children:`{ value, expiresAt? }`}),` thành chuỗi JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — tạo tiền tố khóa backend cho `,c.jsx(t.code,{children:`clear(group)`}),` (trả về `,c.jsx(t.code,{children:`basePrefix`}),` khi `,c.jsx(t.code,{children:`group`}),` bị bỏ qua, `,c.jsx(t.code,{children:`null`}),` hoặc rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — tạo khóa backend đầy đủ an toàn không xung đột (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<key>.json`}),` hoặc `,c.jsx(t.code,{children:`<prefix>/root/<key>.json`}),`) qua `,c.jsx(t.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.em,{children:[`(Kế thừa từ `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(t.code,{children:`isNotFoundError()`}),`, `,c.jsx(t.code,{children:`getBasePrefix()`}),`, `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(t.code,{children:`buildScopedKey()`}),`, `,c.jsx(t.code,{children:`encodeSegment()`}),`, `,c.jsx(t.code,{children:`handleError()`}),`, `,c.jsx(t.code,{children:`handleSdkError()`}),`, `,c.jsx(t.code,{children:`loadSdk()`}),`, `,c.jsx(t.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-một-lần`,children:`Đọc một lần`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Đọc và xóa mục thông qua `,c.jsx(t.code,{children:`consumeRaw()`}),`. Các backend có thao tác nguyên tử ghi đè `,c.jsx(t.code,{children:`consumeRaw()`}),` để đảm bảo tính nguyên tử.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Bí danh của `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập mục lưu trữ trong bucket hoặc namespace dùng chung.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown`}),` — giá trị tải trọng có thể tuần tự hóa JSON đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`expiresAt?: number`}),` — mốc thời gian hết hạn tùy chọn tính bằng mili giây (Unix epoch).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get?: CmsStorageGetListener`}),` — hàm đọc tùy chỉnh theo khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set?: CmsStorageSetListener`}),` — hàm ghi tùy chỉnh theo khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove?: CmsStorageRemoveListener`}),` — hàm xóa tùy chỉnh theo khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear?: CmsStorageClearListener`}),` — hàm xóa toàn bộ hoặc theo nhóm tùy chỉnh.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm xử lý lưu trữ đã ràng buộc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` để làm lớp cơ sở cho các bộ điều hợp lưu trữ khóa-giá trị ngoài của CMS:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và tích hợp `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — định dạng JSON TTL, xóa lười mục hết hạn, tiền tố nhóm và giao diện `,c.jsx(t.code,{children:`CmsStorageProvider`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),` — bộ điều hợp Cloudflare Workers KV qua REST API SDK `,c.jsx(t.code,{children:`cloudflare`}),` hoặc binding Workers `,c.jsx(t.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageLocal`}),` — bộ điều hợp khóa-giá trị cục bộ trên hệ thống tệp qua `,c.jsx(t.code,{children:`node:fs/promises`}),` và `,c.jsx(t.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};