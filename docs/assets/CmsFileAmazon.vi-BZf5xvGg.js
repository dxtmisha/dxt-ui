import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileAmazon - Nhà cung cấp tệp Amazon S3`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfileamazon`,children:`Lớp CmsFileAmazon`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFileAmazon`}),` kế thừa `,c.jsx(n.code,{children:`CmsFileAbstract`}),` để triển khai `,c.jsx(n.code,{children:`CmsFileProvider`}),` trên nền tảng `,c.jsx(n.strong,{children:`Amazon S3`}),` (và các dịch vụ lưu trữ đối tượng tương thích S3) thông qua gói phụ thuộc tùy chọn `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp AWS SDK v3`}),` — nhập động `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),`, tải tệp nhị phân lên qua `,c.jsx(n.code,{children:`PutObjectCommand`}),` kèm MIME `,c.jsx(n.code,{children:`ContentType`}),` và xóa đối tượng qua `,c.jsx(n.code,{children:`DeleteObjectCommand`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Client khởi tạo lười dùng chung`}),` — nhận sẵn `,c.jsx(n.code,{children:`client`}),` hoặc `,c.jsx(n.code,{children:`clientConfig`}),`, tạo an toàn duy nhất một `,c.jsx(n.code,{children:`S3Client`}),` dùng chung khi gọi đồng thời và xóa cache promise SDK khi xảy ra lỗi tải.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ `,c.jsx(n.code,{children:`publicUrl`}),`, cô lập `,c.jsx(n.code,{children:`prefix`}),` & an toàn 404`]}),` — kế thừa kiểm soát `,c.jsx(n.code,{children:`prefix`}),` nghiêm ngặt, chuẩn hóa data URL RFC 2397 và `,c.jsx(n.code,{children:`publicUrl`}),` từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`, đồng thời bỏ qua lỗi `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),` khi `,c.jsx(n.code,{children:`remove()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`thuộc-tính-và-hàm-khởi-tạo`,children:`Thuộc tính và hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`thuộc-tính-bảo-vệ-protected`,children:`Thuộc tính bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly bucket: string`}),` — tên bucket S3 đích đã loại bỏ khoảng trắng thừa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly clientConfig?: S3ClientConfig`}),` — cấu hình `,c.jsx(n.code,{children:`S3ClientConfig`}),` AWS SDK v3 tùy chọn để khởi tạo lười.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected client?: S3Client`}),` — thực thể `,c.jsx(n.code,{children:`S3Client`}),` đã lưu đệm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sdkPromise?: Promise<AwsSdkS3Module>`}),` — promise nhập động `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` đã lưu đệm.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h4,{id:`new-cmsfileamazon`,children:c.jsx(n.code,{children:`new CmsFileAmazon`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp tệp Amazon S3 và xác thực `,c.jsx(n.code,{children:`options.bucket`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileAmazonOptions`}),` — bucket S3 đích, `,c.jsx(n.code,{children:`prefix`}),`/`,c.jsx(n.code,{children:`publicUrl`}),` tùy chọn và `,c.jsx(n.code,{children:`client`}),` hoặc `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsFileAmazon`}),` — thực thể nhà cung cấp lưu trữ tệp S3 đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileAmazon, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileAmazon({
  bucket: process.env.AWS_S3_BUCKET!,
  prefix: 'media',
  publicUrl: process.env.CDN_URL,
  clientConfig: { region: process.env.AWS_REGION }
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên S3, trả về khóa đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi S3, bỏ qua `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-bảo-vệ-protected`,children:`Phương thức bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getClient(): Promise<S3Client>`}),` — trả về `,c.jsx(n.code,{children:`S3Client`}),` đã cấu hình hoặc khởi tạo lười duy nhất một thực thể từ `,c.jsx(n.code,{children:`clientConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getSdk(): Promise<AwsSdkS3Module>`}),` — nhập động `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` qua `,c.jsx(n.code,{children:`loadSdk()`}),`, lưu đệm mô-đun và xóa đệm khi lỗi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected deleteFileRaw(fileKey: string): Promise<void>`}),` — gửi `,c.jsx(n.code,{children:`DeleteObjectCommand`}),` cho `,c.jsx(n.code,{children:`fileKey`}),`, bỏ qua lỗi `,c.jsx(n.code,{children:`isNotFoundError()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFileRaw(fileKey: string, bytes: Uint8Array, contentType: string): Promise<void>`}),` — gửi `,c.jsx(n.code,{children:`PutObjectCommand`}),` với `,c.jsx(n.code,{children:`Bucket`}),`, `,c.jsx(n.code,{children:`Key`}),`, `,c.jsx(n.code,{children:`Body`}),` và `,c.jsx(n.code,{children:`ContentType`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfileamazonoptions`,children:`CmsFileAmazonOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsFileBaseOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bucket: string`}),` — tên bucket S3 đích (bắt buộc, không rỗng).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prefix?: string`}),` — tiền tố khóa tùy chọn để cô lập tệp trong bucket dùng chung.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`publicUrl?: string`}),` — URL gốc công khai tùy chọn dùng cho `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`client?: S3Client`}),` — `,c.jsx(n.code,{children:`S3Client`}),` cấu hình sẵn (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clientConfig?: S3ClientConfig`}),` — cấu hình `,c.jsx(n.code,{children:`S3ClientConfig`}),` để khởi tạo lười.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};