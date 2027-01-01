import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsProviderAbstract - Lớp cơ sở nhà cung cấp chung (Abstract)`}),`
`,c.jsx(n.h1,{id:`lớp-cmsproviderabstract`,children:`Lớp CmsProviderAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` là `,c.jsx(n.strong,{children:`lớp cơ sở trừu tượng gốc dùng chung`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`, được kế thừa bởi cả `,c.jsx(n.code,{children:`CmsFileAbstract`}),` (nhà cung cấp tệp/phương tiện) và `,c.jsx(n.code,{children:`CmsStorageAbstract`}),` (nhà cung cấp lưu trữ khóa-giá trị). Lớp thống nhất chuẩn hóa tiền tố, mã hóa phân đoạn đường dẫn an toàn chống path traversal và tạo khóa theo phạm vi, nhận diện lỗi SDK `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),`, kiểm tra cấu hình bắt buộc, tải lười SDK tùy chọn và định tuyến lỗi tập trung qua `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cô lập tiền tố và khóa theo nhóm`}),` — chuẩn hóa `,c.jsx(n.code,{children:`options.prefix`}),` (loại bỏ dấu gạch chéo POSIX/Windows thừa, phân đoạn dấu chấm `,c.jsx(n.code,{children:`'.'`}),` / `,c.jsx(n.code,{children:`'..'`}),` và ký tự NUL) và tạo khóa an toàn không xung đột theo cấu trúc `,c.jsx(n.code,{children:`<prefix>/g/<group>/<item>`}),` hoặc `,c.jsx(n.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Xử lý lỗi và 404 SDK thống nhất`}),` — nhận diện chuẩn HTTP `,c.jsx(n.code,{children:`404`}),`, S3/R2 (`,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`$metadata.httpStatusCode`}),`) và GCS (`,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),`), đồng thời định tuyến lỗi vận hành qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` theo `,c.jsx(n.code,{children:`errorGroup`}),` của lớp con.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra cấu hình & tải SDK tùy chọn`}),` — xác thực chuỗi cấu hình bắt buộc qua `,c.jsx(n.code,{children:`getRequiredConfigValue()`}),` và nhập động các SDK đám mây/Node qua `,c.jsx(n.code,{children:`loadSdk()`}),`, ánh xạ lỗi thiếu gói sang mã `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(n.code,{children:`ErrorCenter`}),` do lớp con khai báo (`,c.jsx(n.code,{children:`CMS_FILE_ERROR_GROUP`}),` hoặc `,c.jsx(n.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly prefix: string`}),` — tiền tố khóa hoặc thư mục đã chuẩn hóa giúp cô lập dữ liệu thuộc thực thể hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsproviderabstract`,children:c.jsx(n.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp cơ sở và chuẩn hóa `,c.jsx(n.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsProviderBaseOptions = {}`}),` — cấu hình nhà cung cấp cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsProviderAbstract`}),` — thực thể nhà cung cấp cơ sở (được gọi qua `,c.jsx(n.code,{children:`super(options)`}),` trong các lớp con).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

export class CustomProvider extends CmsProviderAbstract {
  protected readonly errorGroup = 'cms-custom'

  constructor(options: CmsProviderBaseOptions = {}) {
    super(options)
  }

  buildKey(name: string, group?: string): string {
    return this.buildScopedKey(this.encodeSegment(name), group)
  }
}
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — kiểm tra lỗi SDK có biểu thị tài nguyên không tồn tại hay không (`,c.jsx(n.code,{children:`404`}),`, `,c.jsx(n.code,{children:`NoSuchKey`}),`, `,c.jsx(n.code,{children:`NotFound`}),`, `,c.jsx(n.code,{children:`NotFoundError`}),` hoặc `,c.jsx(n.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBasePrefix(): string`}),` — trả về tiền tố đã chuẩn hóa kèm dấu `,c.jsx(n.code,{children:`/`}),` cuối nếu không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`''`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — xác thực tham số chuỗi cấu hình bắt buộc không rỗng hoặc ném lỗi qua `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` với mã `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — tạo khóa theo phạm vi `,c.jsx(n.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),` khi `,c.jsx(n.code,{children:`group`}),` là chuỗi không rỗng, ngược lại trả về `,c.jsx(n.code,{children:`<basePrefix>root/<item>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected encodeSegment(segment: string): string`}),` — mã hóa phần trăm cho phân đoạn đường dẫn, đồng thời mã hóa `,c.jsx(n.code,{children:`'.'`}),` (`,c.jsx(n.code,{children:`%2E`}),`) và `,c.jsx(n.code,{children:`'..'`}),` (`,c.jsx(n.code,{children:`%2E%2E`}),`) mà không xung đột với chuỗi `,c.jsx(n.code,{children:`%2E`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleError(code: string, error: unknown): never`}),` — định tuyến lỗi vận hành qua `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` với nhóm `,c.jsx(n.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — ghi nhận lỗi nhập gói tùy chọn với mã `,c.jsx(n.code,{children:`'config'`}),`. Gắn qua `,c.jsx(n.code,{children:`.catch()`}),` trực tiếp vào `,c.jsx(n.code,{children:`import()`}),` để trình đóng gói vẫn build được khi thiếu gói đó.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — nhập động gói SDK tùy chọn hoặc mô-đun tích hợp Node.js và bọc lỗi thiếu gói thành mã `,c.jsx(n.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — loại bỏ dấu gạch chéo POSIX/Windows thừa, khoảng trắng, phân đoạn dấu chấm (`,c.jsx(n.code,{children:`'.'`}),`, `,c.jsx(n.code,{children:`'..'`}),`) và phân đoạn chứa byte NUL khỏi tiền tố tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`kiểm-tra-tĩnh`,children:`Kiểm tra tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Kiểm tra giá trị có thực thi giao diện provider với phương thức `,c.jsx(n.code,{children:`toInitOptions()`}),` hay không.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố khóa hoặc thư mục tùy chọn để cô lập mục dữ liệu trong bucket, namespace hoặc thư mục dùng chung.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và định tuyến `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsFileAbstract`}),` — lớp cơ sở trừu tượng cho nhà cung cấp lưu trữ tệp (`,c.jsx(n.code,{children:`CmsFileLocal`}),`, `,c.jsx(n.code,{children:`CmsFileAmazon`}),`, `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(n.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsStorageAbstract`}),` — lớp cơ sở trừu tượng cho nhà cung cấp lưu trữ khóa-giá trị (`,c.jsx(n.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(n.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};