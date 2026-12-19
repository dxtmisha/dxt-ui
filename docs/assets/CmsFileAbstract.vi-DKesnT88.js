import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileAbstract - Lớp cơ sở lưu trữ tệp (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfileabstract`,children:`Lớp CmsFileAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFileAbstract`}),` kế thừa `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` và là `,c.jsx(n.strong,{children:`lớp cơ sở trừu tượng`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` triển khai giao diện `,c.jsx(n.code,{children:`CmsFileProvider`}),` cho các bộ điều hợp lưu trữ tệp và phương tiện (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`). Lớp kế thừa chuẩn hóa tiền tố, tạo khóa theo phạm vi, mã hóa phân đoạn, nhận diện lỗi 404 SDK, kiểm tra cấu hình, tải lười SDK và định tuyến `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` từ `,c.jsx(n.code,{children:`CmsProviderAbstract`}),`, đồng thời bổ sung chuẩn hóa `,c.jsx(n.code,{children:`CmsFileValue`}),` (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, data URL chuẩn RFC 2397, chuỗi, đối tượng mô tả), tạo khóa duy nhất, cô lập nghiêm ngặt theo `,c.jsx(n.code,{children:`prefix`}),` và phân giải `,c.jsx(n.code,{children:`publicUrl`}),` thuộc nhóm `,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Giao diện chuẩn `,c.jsx(n.code,{children:`CmsFileProvider`})]}),` — triển khai `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`remove`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`, ràng buộc callback trong hàm khởi tạo để truyền trực tiếp vào `,c.jsx(n.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa dữ liệu nhị phân toàn diện`}),` — chuyển đổi `,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, lát cắt `,c.jsx(n.code,{children:`ArrayBufferView`}),`, data URL chuẩn RFC 2397 (Base64, tham số MIME, UTF-8), chuỗi văn bản, đối tượng mô tả và đối tượng JSON thành `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Cô lập tiền tố nghiêm ngặt & phân giải `,c.jsx(n.code,{children:`publicUrl`})]}),` — phân tách tệp theo `,c.jsx(n.code,{children:`prefix`}),` và `,c.jsx(n.code,{children:`group`}),` (`,c.jsx(n.code,{children:`g/<group>/<timestamp>-<uuid>.<ext>`}),` hoặc `,c.jsx(n.code,{children:`root/<timestamp>-<uuid>.<ext>`}),`), chặn khóa ngoài `,c.jsx(n.code,{children:`prefix`}),` và path traversal POSIX/Windows trong `,c.jsx(n.code,{children:`get()`}),`/`,c.jsx(n.code,{children:`remove()`}),`, giữ nguyên URL bên thứ ba ở `,c.jsx(n.code,{children:`get()`}),` và bỏ qua ở `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý lỗi tập trung`}),` — kiểm tra cấu hình qua `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),`, tải SDK tùy chọn qua `,c.jsx(n.code,{children:`loadSdk()`}),` và chuyển tiếp lỗi vận hành qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` / `,c.jsx(n.code,{children:`'cms-file'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly publicUrl: string`}),` — URL gốc công khai tùy chọn đã chuẩn hóa (không có dấu `,c.jsx(n.code,{children:`/`}),` ở cuối).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected fileSequence: number`}),` — bộ đếm đơn điệu theo thực thể đảm bảo tên tệp duy nhất khi không có `,c.jsx(n.code,{children:`crypto.randomUUID`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsfileabstract`,children:c.jsx(n.code,{children:`new CmsFileAbstract`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp tệp cơ sở, chuẩn hóa `,c.jsx(n.code,{children:`options.prefix`}),` và `,c.jsx(n.code,{children:`options.publicUrl`}),`, đồng thời ràng buộc ngữ cảnh `,c.jsx(n.code,{children:`this`}),` cho `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`add`}),` và `,c.jsx(n.code,{children:`remove`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileBaseOptions = {}`}),` — cấu hình lưu trữ tệp cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsFileAbstract`}),` — thực thể nhà cung cấp tệp cơ sở (được gọi qua `,c.jsx(n.code,{children:`super(options)`}),` ở lớp con).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAbstract, type CmsFileBaseOptions } from '@dxtmisha/cms-api'

export class CustomFileProvider extends CmsFileAbstract {
  constructor(options: CmsFileBaseOptions = {}) {
    super(options)
  }

  protected async writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void> {}
  protected async deleteFileRaw(fileKey: string): Promise<void> {}
}
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`giao-diện-công-khai`,children:`Giao diện công khai`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Phân giải khóa tệp đã lưu, `,c.jsx(n.code,{children:`publicUrl`}),` khớp hoặc tên tệp theo nhóm thành URL công khai (khi có `,c.jsx(n.code,{children:`publicUrl`}),`) hoặc khóa lưu trữ chuẩn hóa. Giữ nguyên URL HTTP(S) bên ngoài và trả về `,c.jsx(n.code,{children:`undefined`}),` cho tham chiếu rỗng, không hợp lệ, path traversal hoặc vượt ngoài `,c.jsx(n.code,{children:`prefix`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — mã định danh tệp, khóa lưu trữ hoặc URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — URL công khai/khóa kết quả hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const avatarUrl = await fileProvider.get(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsxs(n.p,{children:[`Chuẩn hóa mọi giá trị `,c.jsx(n.code,{children:`CmsFileValue`}),` được hỗ trợ và tải lên backend cụ thể, trả về khóa tệp đã lưu an toàn không xung đột. Trả về `,c.jsx(n.code,{children:`undefined`}),` khi `,c.jsx(n.code,{children:`file`}),` là `,c.jsx(n.code,{children:`null`}),`, `,c.jsx(n.code,{children:`undefined`}),` hoặc `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — dữ liệu tệp nhị phân (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, `,c.jsx(n.code,{children:`ArrayBuffer`}),`, `,c.jsx(n.code,{children:`ArrayBufferView`}),`, chuỗi/data URL hoặc đối tượng mô tả).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<string | undefined>`}),` — khóa tệp đã lưu hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const storedKey = await fileProvider.add(avatarFile, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`remove`,children:c.jsx(n.code,{children:`remove`})}),`
`,c.jsxs(n.p,{children:[`Xóa tệp đã lưu theo khóa, `,c.jsx(n.code,{children:`publicUrl`}),` khớp hoặc tên tệp trong nhóm. Trả về `,c.jsx(n.code,{children:`false`}),` không ném lỗi cho giá trị rỗng, không hợp lệ, nằm ngoài `,c.jsx(n.code,{children:`prefix`}),`, path traversal hoặc URL bên thứ ba.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: unknown`}),` — mã định danh tệp, khóa lưu trữ hoặc URL công khai.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: string | null`}),` — nhóm tệp logic tùy chọn (ví dụ `,c.jsx(n.code,{children:`'user:avatar'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` nếu xóa thành công, ngược lại `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await fileProvider.remove(storedKey, 'user:avatar')
`})}),`
`,c.jsx(n.h4,{id:`toinitoptions`,children:c.jsx(n.code,{children:`toInitOptions`})}),`
`,c.jsxs(n.p,{children:[`Trả về các hàm `,c.jsx(n.code,{children:`{ add, remove, get }`}),` đã ràng buộc ngữ cảnh, tương thích với `,c.jsx(n.code,{children:`CmsFile.init()`}),` và `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Tham số:`}),` không có.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),` — đối tượng chứa các hàm xử lý lưu trữ tệp đã ràng buộc.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileLocal, initCms } from '@dxtmisha/cms-api'

const file = new CmsFileLocal({ directory: './public/uploads', prefix: 'media', publicUrl: '/uploads' })

await initCms({
  file: file.toInitOptions()
})
`})}),`
`,c.jsx(n.h3,{id:`phương-thức-backend-trừu-tượng-protected-abstract`,children:`Phương thức backend trừu tượng (Protected Abstract)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa tệp theo khóa đầy đủ (không báo lỗi nếu không tồn tại).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — ghi dữ liệu nhị phân của tệp kèm MIME `,c.jsx(n.code,{children:`contentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildFileKey(group: string | undefined, extension: string): string`}),` — tạo khóa lưu trữ duy nhất, an toàn theo phạm vi (`,c.jsx(n.code,{children:`<prefix>/g/<group>/<ts>-<uuid><ext>`}),` hoặc `,c.jsx(n.code,{children:`<prefix>/root/<ts>-<uuid><ext>`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected decodeBase64(encoded: string): Uint8Array`}),` — giải mã chuỗi Base64 thành byte nhị phân đồng hình qua `,c.jsx(n.code,{children:`globalThis.atob`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected extractExtension(fileName?: unknown, contentType?: unknown): string`}),` — trích xuất phần mở rộng chữ thường an toàn (kèm dấu chấm) từ tên tệp hoặc MIME.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizeFilePayload(file: CmsFileValue): Promise<CmsFilePayload>`}),` — chuẩn hóa mọi giá trị `,c.jsx(n.code,{children:`CmsFileValue`}),` thành `,c.jsx(n.code,{children:`{ bytes, contentType, extension }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePublicUrl(publicUrl?: unknown): string`}),` — loại bỏ khoảng trắng và dấu `,c.jsx(n.code,{children:`/`}),` cuối khỏi URL công khai tùy chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected parseDataUrl(value: string): CmsFilePayload | undefined`}),` — phân tích `,c.jsx(n.code,{children:`data:`}),` URL chuẩn RFC 2397 (hỗ trợ tham số MIME và `,c.jsx(n.code,{children:`;base64`}),`) thành payload chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveFileKey(rawFile: string, group?: string | null): string | undefined`}),` — xác thực và phân giải khóa tệp hoặc `,c.jsx(n.code,{children:`publicUrl`}),`, cưỡng chế giới hạn `,c.jsx(n.code,{children:`prefix`}),` và chặn path traversal/NUL byte.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected resolveUrl(fileKey: string): Promise<string> | string`}),` — phân giải khóa đã lưu thành URL công khai (có thể ghi đè ở lớp con để tạo pre-signed URL).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfilebaseoptions`,children:`CmsFileBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsProviderBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố đường dẫn tùy chọn để cô lập tệp trong bucket hoặc thư mục dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng trong `,c.jsx(n.code,{children:`get()`}),` để tạo liên kết tệp.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfilepayload`,children:`CmsFilePayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bytes: Uint8Array`}),` — nội dung nhị phân của tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`contentType: string`}),` — kiểu MIME đã xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — phần mở rộng chữ thường an toàn kèm dấu chấm (ví dụ `,c.jsx(n.code,{children:`.png`}),`) hoặc `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsfileprovider`,children:`CmsFileProvider`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`Required<CmsFileInitOptions>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm xử lý tệp đã ràng buộc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và định tuyến `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — chuẩn hóa dữ liệu nhị phân, tạo khóa tệp duy nhất, kiểm soát ranh giới `,c.jsx(n.code,{children:`prefix`}),`, phân giải `,c.jsx(n.code,{children:`publicUrl`}),` và giao diện `,c.jsx(n.code,{children:`CmsFileProvider`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileLocal`}),` — bộ điều hợp hệ thống tệp cục bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAmazon`}),` — bộ điều hợp Amazon S3.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — bộ điều hợp Cloudflare R2.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileGoogle`}),` — bộ điều hợp Google Cloud Storage.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};