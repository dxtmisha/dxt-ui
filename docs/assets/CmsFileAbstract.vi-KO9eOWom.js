import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileAbstract - Lớp cơ sở lưu trữ tệp (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfileabstract`,children:`Lớp CmsFileAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFileAbstract`}),` kế thừa `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(t.strong,{children:`lớp cơ sở trừu tượng`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` triển khai giao diện `,c.jsx(t.code,{children:`CmsFileProvider`}),` cho các bộ điều hợp lưu trữ tệp và phương tiện (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`). Lớp kế thừa chuẩn hóa tiền tố, tạo khóa theo phạm vi, mã hóa phân đoạn, nhận diện lỗi 404 SDK, kiểm tra cấu hình, tải lười SDK và định tuyến `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` từ `,c.jsx(t.code,{children:`CmsProviderAbstract`}),`, đồng thời bổ sung chuẩn hóa `,c.jsx(t.code,{children:`CmsFileValue`}),` (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, data URL chuẩn RFC 2397, chuỗi, đối tượng mô tả), tạo khóa duy nhất, cô lập nghiêm ngặt theo `,c.jsx(t.code,{children:`prefix`}),` và phân giải `,c.jsx(t.code,{children:`publicUrl`}),` thuộc nhóm `,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Giao diện chuẩn `,c.jsx(t.code,{children:`CmsFileProvider`})]}),` — triển khai `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`remove`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`, ràng buộc callback trong hàm khởi tạo để truyền trực tiếp vào `,c.jsx(t.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa dữ liệu nhị phân toàn diện`}),` — chuyển đổi `,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, lát cắt `,c.jsx(t.code,{children:`ArrayBufferView`}),`, data URL chuẩn RFC 2397 (Base64, tham số MIME, UTF-8), chuỗi văn bản, đối tượng mô tả và đối tượng JSON thành `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Cô lập tiền tố nghiêm ngặt & phân giải `,c.jsx(t.code,{children:`publicUrl`})]}),` — phân tách tệp theo `,c.jsx(t.code,{children:`prefix`}),` và `,c.jsx(t.code,{children:`group`}),` (`,c.jsx(t.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` hoặc `,c.jsx(t.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), chặn khóa ngoài `,c.jsx(t.code,{children:`prefix`}),` và path traversal POSIX/Windows trong `,c.jsx(t.code,{children:`get()`}),`/`,c.jsx(t.code,{children:`remove()`}),`, giữ nguyên URL bên thứ ba ở `,c.jsx(t.code,{children:`get()`}),` và bỏ qua ở `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi tập trung`}),` — kiểm tra cấu hình qua `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),`, tải SDK tùy chọn qua `,c.jsx(t.code,{children:`loadSdk()`}),` và chuyển tiếp lỗi vận hành qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(t.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly publicUrl: string`}),` — URL gốc công khai tùy chọn đã chuẩn hóa (không có dấu `,c.jsx(t.code,{children:`/`}),` ở cuối).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected fileSequence: number`}),` — bộ đếm đơn điệu theo thực thể đảm bảo tên tệp duy nhất khi không có `,c.jsx(t.code,{children:`crypto.randomUUID`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsfileabstract`,children:c.jsx(t.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp tệp cơ sở, chuẩn hóa `,c.jsx(t.code,{children:`options.prefix`}),` và `,c.jsx(t.code,{children:`options.publicUrl`}),`, đồng thời ràng buộc ngữ cảnh `,c.jsx(t.code,{children:`this`}),` cho `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`add`}),` và `,c.jsx(t.code,{children:`remove`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileBaseOptions = {}`}),` — cấu hình lưu trữ tệp cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsFileAbstract`}),` — thực thể nhà cung cấp tệp cơ sở (được gọi qua `,c.jsx(t.code,{children:`super(options)`}),` ở lớp con).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`giao-diện-công-khai`,children:`Giao diện công khai`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Phân giải khóa tệp đã lưu, `,c.jsx(t.code,{children:`publicUrl`}),` khớp hoặc tên tệp theo nhóm thành URL công khai (khi có `,c.jsx(t.code,{children:`publicUrl`}),`) hoặc khóa lưu trữ chuẩn hóa. Giữ nguyên URL HTTP(S) bên ngoài và trả về `,c.jsx(t.code,{children:`undefined`}),` cho tham chiếu rỗng, không hợp lệ, path traversal hoặc vượt ngoài `,c.jsx(t.code,{children:`prefix`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — mã định danh tệp, khóa lưu trữ hoặc URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — URL công khai/khóa kết quả hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsxs(t.p,{children:[`Chuẩn hóa mọi giá trị `,c.jsx(t.code,{children:`CmsFileValue`}),` được hỗ trợ và tải lên backend cụ thể, trả về khóa tệp đã lưu an toàn không xung đột. Trả về `,c.jsx(t.code,{children:`undefined`}),` khi `,c.jsx(t.code,{children:`file`}),` là `,c.jsx(t.code,{children:`null`}),`, `,c.jsx(t.code,{children:`undefined`}),` hoặc `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — dữ liệu tệp nhị phân (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, `,c.jsx(t.code,{children:`ArrayBuffer`}),`, `,c.jsx(t.code,{children:`ArrayBufferView`}),`, chuỗi/data URL hoặc đối tượng mô tả).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<string | undefined>`}),` — khóa tệp đã lưu hoặc `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`remove`,children:c.jsx(t.code,{children:`remove`})}),`
`,c.jsxs(t.p,{children:[`Xóa tệp đã lưu theo khóa, `,c.jsx(t.code,{children:`publicUrl`}),` khớp hoặc tên tệp trong nhóm. Trả về `,c.jsx(t.code,{children:`false`}),` không ném lỗi cho giá trị rỗng, không hợp lệ, nằm ngoài `,c.jsx(t.code,{children:`prefix`}),`, path traversal hoặc URL bên thứ ba.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: unknown`}),` — mã định danh tệp, khóa lưu trữ hoặc URL công khai.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(t.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` nếu xóa thành công, ngược lại `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(t.h4,{id:`toinitoptions`,children:c.jsx(t.code,{children:`toInitOptions`})}),`
`,c.jsxs(t.p,{children:[`Trả về các hàm `,c.jsx(t.code,{children:`{ add, remove, get }`}),` đã ràng buộc ngữ cảnh, tương thích với `,c.jsx(t.code,{children:`CmsFile.init()`}),` và `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Tham số:`}),` không có.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),` — đối tượng chứa các hàm xử lý lưu trữ tệp đã ràng buộc.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCmsApi } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCmsApi({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-backend-trừu-tượng-protected-abstract`,children:`Phương thức backend trừu tượng (Protected Abstract)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa tệp theo khóa đầy đủ (không báo lỗi nếu không tồn tại).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — ghi dữ liệu nhị phân của tệp kèm MIME `,c.jsx(t.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — tạo khóa lưu trữ duy nhất, an toàn theo phạm vi (`,c.jsx(t.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` hoặc `,c.jsx(t.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — giải mã chuỗi Base64 thành byte nhị phân đồng hình qua `,c.jsx(t.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — trích xuất phần mở rộng chữ thường an toàn (kèm dấu chấm) từ tên tệp hoặc MIME.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — chuẩn hóa mọi giá trị `,c.jsx(t.code,{children:`CmsFileValue`}),` thành `,c.jsx(t.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — loại bỏ khoảng trắng và dấu `,c.jsx(t.code,{children:`/`}),` cuối khỏi URL công khai tùy chọn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — phân tích `,c.jsx(t.code,{children:`data:`}),` URL chuẩn RFC 2397 (hỗ trợ tham số MIME và `,c.jsx(t.code,{children:`;base64`}),`) thành payload chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — xác thực và phân giải khóa tệp hoặc `,c.jsx(t.code,{children:`publicUrl`}),`, cưỡng chế giới hạn `,c.jsx(t.code,{children:`prefix`}),` và chặn path traversal/NUL byte.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — phân giải khóa đã lưu thành URL công khai (có thể ghi đè ở lớp con để tạo pre-signed URL).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố đường dẫn tùy chọn để cô lập tệp trong bucket hoặc thư mục dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng trong `,c.jsx(t.code,{children:`get()`}),` để tạo liên kết tệp.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bytes: Uint8Array`}),` — nội dung nhị phân của tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`contentType: string`}),` — kiểu MIME đã xác định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — phần mở rộng chữ thường an toàn kèm dấu chấm (ví dụ `,c.jsx(t.code,{children:`.png`}),`) hoặc `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm xử lý tệp đã ràng buộc.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và định tuyến `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — chuẩn hóa dữ liệu nhị phân, tạo khóa tệp duy nhất, kiểm soát ranh giới `,c.jsx(t.code,{children:`prefix`}),`, phân giải `,c.jsx(t.code,{children:`publicUrl`}),` và giao diện `,c.jsx(t.code,{children:`CmsFileProvider`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileLocal`}),` — bộ điều hợp hệ thống tệp cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAmazon`}),` — bộ điều hợp Amazon S3.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — bộ điều hợp Cloudflare R2.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileGoogle`}),` — bộ điều hợp Google Cloud Storage.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};