import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsStorageAbstract - Lớp cơ sở nhà cung cấp lưu trữ (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsstorageabstract`,children:`Lớp CmsStorageAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(n.strong,{children:`lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` triển khai giao diện `,c.jsx(n.code,{children:`CmsStorageProvider`}),` cho các bộ điều hợp lưu trữ khóa-giá trị bên ngoài (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`). Lớp kế thừa chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện lỗi 404 SDK, kiểm tra cấu hình, tải lười SDK và định tuyến `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` từ `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, đồng thời bổ sung tuần tự hóa JSON kèm TTL và xóa lười mục hết hạn thuộc nhóm `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giao diện chuẩn `,c.jsx(n.code,{children:`CmsStorageProvider`})]}),` — triển khai `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),`, `,c.jsx(n.code,{children:`clear`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, ràng buộc tất cả phương thức công khai vào ngữ cảnh `,c.jsx(n.code,{children:`this`}),` trong hàm khởi tạo để truyền trực tiếp thực thể hoặc callback đã tách vào `,c.jsx(n.code,{children:`CmsStorage.init()`}),` hay `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập khóa và nhóm an toàn, không xung đột`}),` — tách biệt khóa gốc (`,c.jsx(n.code,{children:`root/<key>.json`}),`) và khóa theo nhóm (`,c.jsx(n.code,{children:`g/<group>/<key>.json`}),`) thông qua `,c.jsx(n.code,{children:`encodeSegment()`}),` (mã hóa ký tự URI và phân đoạn dấu chấm `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),`) cùng `,c.jsx(n.code,{children:`prefix`}),` đã chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng JSON TTL thống nhất`}),` — lưu `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` và xóa lười các mục hết hạn khi đọc (`,c.jsx(n.code,{children:`get()`}),`), không làm gián đoạn thao tác đọc nếu bước dọn dẹp gặp lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý lỗi tập trung`}),` — kiểm tra cấu hình bắt buộc qua `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, bọc lỗi thiếu gói SDK tùy chọn qua `,c.jsx(n.code,{children:`loadSdk()`}),`, và định tuyến lỗi tuần tự hóa hay lỗi backend qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-storage'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — `,c.jsxs(n.em,{children:[`(kế thừa từ `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),` tiền tố khóa đã chuẩn hóa dùng để cô lập dữ liệu thuộc thực thể nhà cung cấp hiện tại (đã loại bỏ dấu gạch chéo POSIX/Windows thừa, phân đoạn dấu chấm và byte NUL).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsstorageabstract`,children:c.jsx(n.code,{children:`new CmsStorageAbstract`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo lớp cơ sở nhà cung cấp lưu trữ, chuẩn hóa `,c.jsx(n.code,{children:`options.prefix`}),` và ràng buộc ngữ cảnh `,c.jsx(n.code,{children:`this`}),` cho `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`set`}),`, `,c.jsx(n.code,{children:`remove`}),` và `,c.jsx(n.code,{children:`clear`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsStorageBaseOptions = {}`}),` — cấu hình lưu trữ cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` — thực thể lớp cơ sở nhà cung cấp lưu trữ (được gọi qua `,c.jsx(n.code,{children:`super(options)`}),` ở các lớp kế thừa).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageAbstract, type CmsStorageBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`giao-diện-công-khai`,children:`Giao diện công khai`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Đọc và giải mã giá trị đã lưu theo khóa và nhóm tùy chọn. Trả về `,c.jsx(n.code,{children:`undefined`}),` khi khóa không hợp lệ, không tồn tại, dữ liệu bị hỏng hoặc đã hết hạn. Các mục hết hạn sẽ được xóa lười khỏi backend.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — khóa lưu trữ (được chuẩn hóa qua `,c.jsx(n.code,{children:`CmsVerification.normalizeKey()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn (được chuẩn hóa qua `,c.jsx(n.code,{children:`CmsVerification.normalizeGroup()`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<T | undefined>`}),` — giá trị đã lưu hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const record = await storage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`set`,children:c.jsx(n.code,{children:`set`})}),`
`,c.jsxs(n.p,{children:[`Tuần tự hóa giá trị tương thích JSON kèm TTL tùy chọn (tính bằng mili giây) và ghi vào backend. Bỏ qua khóa rỗng hoặc không phải chuỗi, đồng thời định tuyến lỗi tuần tự hóa và lỗi ghi qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` với mã `,c.jsx(n.code,{children:`'write'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: unknown`}),` — khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — giá trị có thể tuần tự hóa JSON cần lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: number | null`}),` — thời gian sống tùy chọn tính bằng mili giây (giá trị không dương hoặc không hữu hạn sẽ lưu không thời hạn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — hoàn tất sau khi ghi xong.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.set('login:admin', { attempts: 1 }, 60_000, 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsx(n.p,{children:`Xóa mục đã lưu theo khóa và nhóm logic tùy chọn khỏi backend. Bỏ qua khóa rỗng hoặc không phải chuỗi.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — khóa lưu trữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — hoàn tất sau khi xóa xong.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.remove('login:admin', 'auth:rate-limit')
`})}),`
`,c.jsx(n.h4,{id:`clear`,children:c.jsx(n.code,{children:`clear`})}),`
`,c.jsxs(n.p,{children:[`Xóa toàn bộ mục thuộc nhóm chỉ định, hoặc toàn bộ mục trong phạm vi `,c.jsx(n.code,{children:`prefix`}),` đã chuẩn hóa của nhà cung cấp khi `,c.jsx(n.code,{children:`group`}),` bị bỏ qua hoặc rỗng.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm lưu trữ logic tùy chọn cần xóa.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — hoàn tất sau khi xóa các mục phù hợp.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await storage.clear('auth:rate-limit')
await storage.clear()
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Trả về các hàm xử lý `,c.jsx(n.code,{children:`{ get, set, remove, clear }`}),` đã ràng buộc ngữ cảnh, tương thích với `,c.jsx(n.code,{children:`CmsStorage.init()`}),` và `,c.jsx(n.code,{children:`initCmsApi({ storage })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),` — đối tượng chứa các hàm xử lý lưu trữ đã ràng buộc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsStorageLocal, initCmsApi } from '@dxtmisha/cms-api'

const storage = new CmsStorageLocal({ directory: './.cms-storage', prefix: 'cms' })

await initCmsApi({
  storage: storage.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-backend-trừu-tượng-protected-abstract`,children:`Phương thức backend trừu tượng (Protected Abstract)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract clearByPrefix(prefix: string): Promise<void>`}),` — xóa toàn bộ mục backend có khóa bắt đầu bằng `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteRaw(storageKey: string): Promise<void>`}),` — xóa mục thô theo khóa lưu trữ đầy đủ (không báo lỗi nếu không tồn tại).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readRaw(storageKey: string): Promise<string | undefined>`}),` — đọc chuỗi UTF-8 thô đã tuần tự hóa theo khóa, trả về `,c.jsx(n.code,{children:`undefined`}),` khi không tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeRaw(storageKey: string, payload: string, ttlMs?: number): Promise<void>`}),` — ghi chuỗi JSON UTF-8 đã tuần tự hóa kèm `,c.jsx(n.code,{children:`ttlMs`}),` chuẩn hóa tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseEntry(raw: string): { expired: boolean, value: unknown }`}),` — giải mã an toàn chuỗi JSON và kiểm tra thời hạn qua trường số hữu hạn `,c.jsx(n.code,{children:`expiresAt`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected serializeEntry(value: unknown, ttlMs?: number): string`}),` — tuần tự hóa `,c.jsx(n.code,{children:`{ value, expiresAt? }`}),` thành chuỗi JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toGroupPrefix(group?: string | null): string`}),` — tạo tiền tố khóa backend cho `,c.jsx(n.code,{children:`clear(group)`}),` (trả về `,c.jsx(n.code,{children:`basePrefix`}),` khi `,c.jsx(n.code,{children:`group`}),` bị bỏ qua, `,c.jsx(n.code,{children:`null`}),` hoặc rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected toStorageKey(key: string, group?: string | null): string`}),` — tạo khóa backend đầy đủ an toàn không xung đột (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<key>.json`}),` hoặc `,c.jsx(n.code,{children:`<prefix>/root/<key>.json`}),`) qua `,c.jsx(n.code,{children:`buildScopedKey()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.em,{children:[`(Kế thừa từ `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`)`]}),`: `,c.jsx(n.code,{children:`isNotFoundError()`}),`, `,c.jsx(n.code,{children:`getBasePrefix()`}),`, `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, `,c.jsx(n.code,{children:`buildScopedKey()`}),`, `,c.jsx(n.code,{children:`encodeSegment()`}),`, `,c.jsx(n.code,{children:`handleError()`}),`, `,c.jsx(n.code,{children:`handleSdkError()`}),`, `,c.jsx(n.code,{children:`loadSdk()`}),`, `,c.jsx(n.code,{children:`normalizePrefix()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`đọc-một-lần`,children:`Đọc một lần`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`consume<T>(key?: unknown, group?: string | null): Promise<T | undefined>`}),` — Đọc và xóa mục thông qua `,c.jsx(n.code,{children:`consumeRaw()`}),`. Các backend có thao tác nguyên tử ghi đè `,c.jsx(n.code,{children:`consumeRaw()`}),` để đảm bảo tính nguyên tử.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsstoragebaseoptions`,children:`CmsStorageBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Bí danh của `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập mục lưu trữ trong bucket hoặc namespace dùng chung.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageentry`,children:`CmsStorageEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown`}),` — giá trị tải trọng có thể tuần tự hóa JSON đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`expiresAt?: number`}),` — mốc thời gian hết hạn tùy chọn tính bằng mili giây (Unix epoch).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageinitoptions`,children:`CmsStorageInitOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get?: CmsStorageGetListener`}),` — hàm đọc tùy chỉnh theo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set?: CmsStorageSetListener`}),` — hàm ghi tùy chỉnh theo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove?: CmsStorageRemoveListener`}),` — hàm xóa tùy chỉnh theo khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear?: CmsStorageClearListener`}),` — hàm xóa toàn bộ hoặc theo nhóm tùy chỉnh.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsstorageprovider`,children:`CmsStorageProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`Required<CmsStorageInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsStorageInitOptions>`}),` — trả về các hàm xử lý lưu trữ đã ràng buộc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` để làm lớp cơ sở cho các bộ điều hợp lưu trữ khóa-giá trị ngoài của CMS:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và tích hợp `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — định dạng JSON TTL, xóa lười mục hết hạn, tiền tố nhóm và giao diện `,c.jsx(n.code,{children:`CmsStorageProvider`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),` — bộ điều hợp Cloudflare Workers KV qua REST API SDK `,c.jsx(n.code,{children:`cloudflare`}),` hoặc binding Workers `,c.jsx(n.code,{children:`KVNamespace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageLocal`}),` — bộ điều hợp khóa-giá trị cục bộ trên hệ thống tệp qua `,c.jsx(n.code,{children:`node:fs/promises`}),` và `,c.jsx(n.code,{children:`node:path`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};