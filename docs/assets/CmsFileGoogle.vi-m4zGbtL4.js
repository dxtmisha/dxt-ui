import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileGoogle - Nhà cung cấp tệp Google Cloud Storage`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfilegoogle`,children:`Lớp CmsFileGoogle`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFileGoogle`}),` kế thừa `,c.jsx(t.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(t.code,{children:`CmsFileProvider`}),` trên `,c.jsx(t.strong,{children:`Google Cloud Storage`}),` thông qua gói phụ thuộc tùy chọn `,c.jsx(t.code,{children:`@google-cloud/storage`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp SDK Google Cloud chính thức`}),` — nhập động `,c.jsx(t.code,{children:`@google-cloud/storage`}),`, tải tệp nhị phân lên qua `,c.jsx(t.code,{children:`bucket.file(key).save(buffer, { contentType })`}),` và xóa đối tượng qua `,c.jsx(t.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Client khởi tạo lười dùng chung`}),` — nhận sẵn `,c.jsx(t.code,{children:`Storage`}),` hoặc `,c.jsx(t.code,{children:`storageOptions`}),`, tạo an toàn duy nhất một client dùng chung khi gọi đồng thời.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`publicUrl`}),`, cô lập `,c.jsx(t.code,{children:`prefix`}),` & an toàn 404`]}),` — kế thừa kiểm soát `,c.jsx(t.code,{children:`prefix`}),` nghiêm ngặt, chuẩn hóa data URL RFC 2397 và `,c.jsx(t.code,{children:`publicUrl`}),` từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, đồng thời bỏ qua lỗi `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NotFound`}),` khi `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucketName: string`}),` — tên bucket Google Cloud Storage đích đã loại bỏ khoảng trắng thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — cấu hình `,c.jsx(t.code,{children:`StorageOptions`}),` GCS tùy chọn để khởi tạo lười.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: Storage`}),` — thực thể `,c.jsx(t.code,{children:`Storage`}),` Google Cloud đã lưu đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsfilegoogle`,children:c.jsx(t.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp tệp Google Cloud Storage và xác thực `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileGoogleOptions`}),` — bucket GCS đích, `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),` tùy chọn và `,c.jsx(t.code,{children:`client`}),` hoặc `,c.jsx(t.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsFileGoogle`}),` — thực thể nhà cung cấp lưu trữ tệp GCS đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên GCS, trả về khóa đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi GCS, bỏ qua khi không tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getBucket(): Promise<Bucket>`}),` — trả về đối tượng `,c.jsx(t.code,{children:`Bucket`}),` GCS cho `,c.jsx(t.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<Storage>`}),` — trả về `,c.jsx(t.code,{children:`Storage`}),` đã cấu hình hoặc nhập động `,c.jsx(t.code,{children:`@google-cloud/storage`}),` để tạo duy nhất một thực thể dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa `,c.jsx(t.code,{children:`fileKey`}),` với `,c.jsx(t.code,{children:`{ ignoreNotFound: true }`}),`, bỏ qua lỗi `,c.jsx(t.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — lưu byte nhị phân qua view `,c.jsx(t.code,{children:`Buffer`}),` không sao chép kèm `,c.jsx(t.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — tên bucket Google Cloud Storage đích (bắt buộc, không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập tệp trong bucket dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: Storage`}),` — thực thể `,c.jsx(t.code,{children:`Storage`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`storageOptions?: StorageOptions`}),` — cấu hình `,c.jsx(t.code,{children:`StorageOptions`}),` để khởi tạo lười.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};