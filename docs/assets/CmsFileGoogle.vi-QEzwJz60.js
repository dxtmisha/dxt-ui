import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileGoogle - Nhà cung cấp tệp Google Cloud Storage`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfilegoogle`,children:`Lớp CmsFileGoogle`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFileGoogle`}),` kế thừa `,c.jsx(n.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(n.code,{children:`CmsFileProvider`}),` trên `,c.jsx(n.strong,{children:`Google Cloud Storage`}),` thông qua gói phụ thuộc tùy chọn `,c.jsx(n.code,{children:`@google-cloud/storage`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp SDK Google Cloud chính thức`}),` — nhập động `,c.jsx(n.code,{children:`@google-cloud/storage`}),`, tải tệp nhị phân lên qua `,c.jsx(n.code,{children:`bucket.file(key).save(buffer, { contentType })`}),` và xóa đối tượng qua `,c.jsx(n.code,{children:`delete({ ignoreNotFound: true })`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Client khởi tạo lười dùng chung`}),` — nhận sẵn `,c.jsx(n.code,{children:`Storage`}),` hoặc `,c.jsx(n.code,{children:`storageOptions`}),`, tạo an toàn duy nhất một client dùng chung khi gọi đồng thời.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`publicUrl`}),`, cô lập `,c.jsx(n.code,{children:`prefix`}),` & an toàn 404`]}),` — kế thừa kiểm soát `,c.jsx(n.code,{children:`prefix`}),` nghiêm ngặt, chuẩn hóa data URL RFC 2397 và `,c.jsx(n.code,{children:`publicUrl`}),` từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, đồng thời bỏ qua lỗi `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NotFound`}),` khi `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucketName: string`}),` — tên bucket Google Cloud Storage đích đã loại bỏ khoảng trắng thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly storageOptions?: StorageOptions`}),` — cấu hình `,c.jsx(n.code,{children:`StorageOptions`}),` GCS tùy chọn để khởi tạo lười.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: Storage`}),` — thực thể `,c.jsx(n.code,{children:`Storage`}),` Google Cloud đã lưu đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsfilegoogle`,children:c.jsx(n.code,{children:`new CmsFileGoogle`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp tệp Google Cloud Storage và xác thực `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileGoogleOptions`}),` — bucket GCS đích, `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),` tùy chọn và `,c.jsx(n.code,{children:`client`}),` hoặc `,c.jsx(n.code,{children:`storageOptions`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsFileGoogle`}),` — thực thể nhà cung cấp lưu trữ tệp GCS đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileGoogle, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileGoogle({
  bucket: process.env.GCS_BUCKET!,
  prefix: 'media',
  publicUrl: \`https://storage.googleapis.com/\${process.env.GCS_BUCKET}\`,
  storageOptions: { projectId: process.env.GCP_PROJECT_ID }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên GCS, trả về khóa đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi GCS, bỏ qua khi không tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getBucket(): Promise<Bucket>`}),` — trả về đối tượng `,c.jsx(n.code,{children:`Bucket`}),` GCS cho `,c.jsx(n.code,{children:`this.bucketName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<Storage>`}),` — trả về `,c.jsx(n.code,{children:`Storage`}),` đã cấu hình hoặc nhập động `,c.jsx(n.code,{children:`@google-cloud/storage`}),` để tạo duy nhất một thực thể dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — xóa `,c.jsx(n.code,{children:`fileKey`}),` với `,c.jsx(n.code,{children:`{ ignoreNotFound: true }`}),`, bỏ qua lỗi `,c.jsx(n.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — lưu byte nhị phân qua view `,c.jsx(n.code,{children:`Buffer`}),` không sao chép kèm `,c.jsx(n.code,{children:`{ contentType }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfilegoogleoptions`,children:`CmsFileGoogleOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — tên bucket Google Cloud Storage đích (bắt buộc, không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập tệp trong bucket dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: Storage`}),` — thực thể `,c.jsx(n.code,{children:`Storage`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`storageOptions?: StorageOptions`}),` — cấu hình `,c.jsx(n.code,{children:`StorageOptions`}),` để khởi tạo lười.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileGoogle`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};