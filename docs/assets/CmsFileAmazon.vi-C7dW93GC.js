import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileAmazon - Nhà cung cấp tệp Amazon S3`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfileamazon`,children:`Lớp CmsFileAmazon`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFileAmazon`}),` kế thừa `,c.jsx(t.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(t.code,{children:`CmsFileProvider`}),` trên nền tảng `,c.jsx(t.strong,{children:`Amazon S3`}),` (và các dịch vụ lưu trữ đối tượng tương thích S3) thông qua gói phụ thuộc tùy chọn `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp AWS SDK v3`}),` — nhập động `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),`, tải tệp nhị phân lên qua `,c.jsx(t.code,{children:`PutObjectCommand`}),` kèm MIME `,c.jsx(t.code,{children:`ContentType`}),` và xóa đối tượng qua `,c.jsx(t.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Client khởi tạo lười dùng chung`}),` — nhận sẵn `,c.jsx(t.code,{children:`client`}),` hoặc `,c.jsx(t.code,{children:`clientConfig`}),`, tạo an toàn duy nhất một `,c.jsx(t.code,{children:`S3Client`}),` dùng chung khi gọi đồng thời và xóa cache promise SDK khi xảy ra lỗi tải.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Hỗ trợ `,c.jsx(t.code,{children:`publicUrl`}),`, cô lập `,c.jsx(t.code,{children:`prefix`}),` & an toàn 404`]}),` — kế thừa kiểm soát `,c.jsx(t.code,{children:`prefix`}),` nghiêm ngặt, chuẩn hóa data URL RFC 2397 và `,c.jsx(t.code,{children:`publicUrl`}),` từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`, đồng thời bỏ qua lỗi `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),` khi `,c.jsx(t.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly bucket: string`}),` — tên bucket S3 đích đã loại bỏ khoảng trắng thừa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — cấu hình `,c.jsx(t.code,{children:`S3ClientConfig`}),` AWS SDK v3 tùy chọn để khởi tạo lười.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected client?: S3Client`}),` — thực thể `,c.jsx(t.code,{children:`S3Client`}),` đã lưu đệm.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — promise nhập động `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` đã lưu đệm.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h4,{id:`new-cmsfileamazon`,children:c.jsx(t.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp tệp Amazon S3 và xác thực `,c.jsx(t.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileAmazonOptions`}),` — bucket S3 đích, `,c.jsx(t.code,{children:`prefix`}),`/`,c.jsx(t.code,{children:`publicUrl`}),` tùy chọn và `,c.jsx(t.code,{children:`client`}),` hoặc `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsFileAmazon`}),` — thực thể nhà cung cấp lưu trữ tệp S3 đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên S3, trả về khóa đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi S3, bỏ qua `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getClient(): Promise<S3Client>`}),` — trả về `,c.jsx(t.code,{children:`S3Client`}),` đã cấu hình hoặc khởi tạo lười duy nhất một thực thể từ `,c.jsx(t.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — nhập động `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` qua `,c.jsx(t.code,{children:`loadSdk()`}),`, lưu đệm mô-đun và xóa đệm khi lỗi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — gửi `,c.jsx(t.code,{children:`DeleteObjectCommand`}),` cho `,c.jsx(t.code,{children:`fileKey`}),`, bỏ qua lỗi `,c.jsx(t.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — gửi `,c.jsx(t.code,{children:`PutObjectCommand`}),` với `,c.jsx(t.code,{children:`Bucket`}),`, `,c.jsx(t.code,{children:`Key`}),`, `,c.jsx(t.code,{children:`Body`}),` và `,c.jsx(t.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`bucket: string`}),` — tên bucket S3 đích (bắt buộc, không rỗng).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập tệp trong bucket dùng chung.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`client?: S3Client`}),` — `,c.jsx(t.code,{children:`S3Client`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clientConfig?: S3ClientConfig`}),` — cấu hình `,c.jsx(t.code,{children:`S3ClientConfig`}),` để khởi tạo lười.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};