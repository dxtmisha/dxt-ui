import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsProviderAbstract - Lớp cơ sở nhà cung cấp chung (Abstract)`}),`
`,c.jsx(t.h1,{id:`lớp-cmsproviderabstract`,children:`Lớp CmsProviderAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` là `,c.jsx(t.strong,{children:`lớp cơ sở trừu tượng gốc dùng chung`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`, được kế thừa bởi cả `,c.jsx(t.code,{children:`CmsFileAbstract`}),` (nhà cung cấp tệp/phương tiện) và `,c.jsx(t.code,{children:`CmsStorageAbstract`}),` (nhà cung cấp lưu trữ khóa-giá trị). Lớp thống nhất chuẩn hóa tiền tố, mã hóa phân đoạn đường dẫn an toàn chống path traversal và tạo khóa theo phạm vi, nhận diện lỗi SDK `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),`, kiểm tra cấu hình bắt buộc, tải lười SDK tùy chọn và định tuyến lỗi tập trung qua `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cô lập tiền tố và khóa theo nhóm`}),` — chuẩn hóa `,c.jsx(t.code,{children:`options.prefix`}),` (loại bỏ dấu gạch chéo POSIX/Windows thừa, phân đoạn dấu chấm `,c.jsx(t.code,{children:`'.'`}),` / `,c.jsx(t.code,{children:`'..'`}),` và ký tự NUL) và tạo khóa an toàn không xung đột theo cấu trúc `,c.jsx(t.code,{children:`<prefix>/g/<group>/<item>`}),` hoặc `,c.jsx(t.code,{children:`<prefix>/root/<item>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Xử lý lỗi và 404 SDK thống nhất`}),` — nhận diện chuẩn HTTP `,c.jsx(t.code,{children:`404`}),`, S3/R2 (`,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`$metadata.httpStatusCode`}),`) và GCS (`,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),`), đồng thời định tuyến lỗi vận hành qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` theo `,c.jsx(t.code,{children:`errorGroup`}),` của lớp con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Kiểm tra cấu hình & tải SDK tùy chọn`}),` — xác thực chuỗi cấu hình bắt buộc qua `,c.jsx(t.code,{children:`getRequiredConfigValue()`}),` và nhập động các SDK đám mây/Node qua `,c.jsx(t.code,{children:`loadSdk()`}),`, ánh xạ lỗi thiếu gói sang mã `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract readonly errorGroup: string`}),` — tên nhóm lỗi `,c.jsx(t.code,{children:`ErrorCenter`}),` do lớp con khai báo (`,c.jsx(t.code,{children:`CMS_FILE_ERROR_GROUP`}),` hoặc `,c.jsx(t.code,{children:`CMS_STORAGE_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly prefix: string`}),` — tiền tố khóa hoặc thư mục đã chuẩn hóa giúp cô lập dữ liệu thuộc thực thể hiện tại.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsproviderabstract`,children:c.jsx(t.code,{children:`new CmsProviderAbstract`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp cơ sở và chuẩn hóa `,c.jsx(t.code,{children:`options.prefix`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsProviderBaseOptions = {}`}),` — cấu hình nhà cung cấp cơ bản tùy chọn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsProviderAbstract`}),` — thực thể nhà cung cấp cơ sở (được gọi qua `,c.jsx(t.code,{children:`super(options)`}),` trong các lớp con).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsProviderAbstract, type CmsProviderBaseOptions } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`phương-thức-tiện-ích-bảo-vệ-protected`,children:`Phương thức tiện ích bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isNotFoundError(error: unknown): boolean`}),` — kiểm tra lỗi SDK có biểu thị tài nguyên không tồn tại hay không (`,c.jsx(t.code,{children:`404`}),`, `,c.jsx(t.code,{children:`NoSuchKey`}),`, `,c.jsx(t.code,{children:`NotFound`}),`, `,c.jsx(t.code,{children:`NotFoundError`}),` hoặc `,c.jsx(t.code,{children:`$metadata.httpStatusCode === 404`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBasePrefix(): string`}),` — trả về tiền tố đã chuẩn hóa kèm dấu `,c.jsx(t.code,{children:`/`}),` cuối nếu không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`''`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getRequiredConfigValue(value: unknown, message: string): string`}),` — xác thực tham số chuỗi cấu hình bắt buộc không rỗng hoặc ném lỗi qua `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),` với mã `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected buildScopedKey(item: string, group?: string | null): string`}),` — tạo khóa theo phạm vi `,c.jsx(t.code,{children:`<basePrefix>g/<encodedGroup>/<item>`}),` khi `,c.jsx(t.code,{children:`group`}),` là chuỗi không rỗng, ngược lại trả về `,c.jsx(t.code,{children:`<basePrefix>root/<item>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected encodeSegment(segment: string): string`}),` — mã hóa phần trăm cho phân đoạn đường dẫn, đồng thời mã hóa `,c.jsx(t.code,{children:`'.'`}),` (`,c.jsx(t.code,{children:`%2E`}),`) và `,c.jsx(t.code,{children:`'..'`}),` (`,c.jsx(t.code,{children:`%2E%2E`}),`) mà không xung đột với chuỗi `,c.jsx(t.code,{children:`%2E`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleError(code: string, error: unknown): never`}),` — định tuyến lỗi vận hành qua `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` với nhóm `,c.jsx(t.code,{children:`this.errorGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected handleSdkError(packageName: string, error: unknown): never`}),` — ghi nhận lỗi nhập gói tùy chọn với mã `,c.jsx(t.code,{children:`'config'`}),`. Gắn qua `,c.jsx(t.code,{children:`.catch()`}),` trực tiếp vào `,c.jsx(t.code,{children:`import()`}),` để trình đóng gói vẫn build được khi thiếu gói đó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected loadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule>`}),` — nhập động gói SDK tùy chọn hoặc mô-đun tích hợp Node.js và bọc lỗi thiếu gói thành mã `,c.jsx(t.code,{children:`'config'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected normalizePrefix(prefix?: unknown): string`}),` — loại bỏ dấu gạch chéo POSIX/Windows thừa, khoảng trắng, phân đoạn dấu chấm (`,c.jsx(t.code,{children:`'.'`}),`, `,c.jsx(t.code,{children:`'..'`}),`) và phân đoạn chứa byte NUL khỏi tiền tố tùy chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`kiểm-tra-tĩnh`,children:`Kiểm tra tĩnh`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isProvider<TProvider>(value: unknown): value is TProvider`}),` — Kiểm tra giá trị có thực thi giao diện provider với phương thức `,c.jsx(t.code,{children:`toInitOptions()`}),` hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsproviderbaseoptions`,children:`CmsProviderBaseOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố khóa hoặc thư mục tùy chọn để cô lập mục dữ liệu trong bucket, namespace hoặc thư mục dùng chung.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` — dùng chung chuẩn hóa tiền tố, bố cục khóa theo phạm vi, mã hóa phân đoạn, phát hiện 404 SDK, kiểm tra cấu hình, trình tải SDK và định tuyến `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsFileAbstract`}),` — lớp cơ sở trừu tượng cho nhà cung cấp lưu trữ tệp (`,c.jsx(t.code,{children:`CmsFileLocal`}),`, `,c.jsx(t.code,{children:`CmsFileAmazon`}),`, `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`, `,c.jsx(t.code,{children:`CmsFileGoogle`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsStorageAbstract`}),` — lớp cơ sở trừu tượng cho nhà cung cấp lưu trữ khóa-giá trị (`,c.jsx(t.code,{children:`CmsStorageCloudflareKv`}),`, `,c.jsx(t.code,{children:`CmsStorageLocal`}),`).`]}),`
`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};