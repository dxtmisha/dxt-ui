import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileCloudflareR2 - Nhà cung cấp tệp Cloudflare R2`}),`
`,c.jsx(t.h1,{id:`lớp-cmsfilecloudflarer2`,children:`Lớp CmsFileCloudflareR2`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` kế thừa `,c.jsx(t.code,{children:`CmsFileAmazon`}),` để cung cấp bộ điều hợp lưu trữ tệp nhị phân/phương tiện cho `,c.jsx(t.strong,{children:`Cloudflare R2`}),` qua `,c.jsx(t.code,{children:`@aws-sdk/client-s3`}),` với endpoint R2 tự động đã kiểm chứng (`,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) và vùng mặc định `,c.jsx(t.code,{children:`'auto'`}),`.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động cấu hình Endpoint & Region R2`}),` — xác thực `,c.jsx(t.code,{children:`accountId`}),` theo `,c.jsx(t.code,{children:`^[a-zA-Z0-9-]+$`}),` để chống chèn tên miền, tạo endpoint R2 tự động và mặc định `,c.jsx(t.code,{children:`region: 'auto'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Truyền khóa xác thực gọn nhẹ`}),` — loại bỏ khoảng trắng và áp dụng `,c.jsx(t.code,{children:`accessKeyId`}),` / `,c.jsx(t.code,{children:`secretAccessKey`}),` không rỗng, ưu tiên `,c.jsx(t.code,{children:`clientConfig.credentials`}),`, `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` tùy chỉnh hoặc `,c.jsx(t.code,{children:`client`}),` có sẵn.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tương thích hoàn toàn `,c.jsx(t.code,{children:`CmsFileAbstract`}),` & `,c.jsx(t.code,{children:`CmsFileAmazon`})]}),` — tải tệp nhị phân kèm MIME, cô lập `,c.jsx(t.code,{children:`prefix`}),` nghiêm ngặt, hỗ trợ `,c.jsx(t.code,{children:`publicUrl`}),` và `,c.jsx(t.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(t.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(t.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(t.p,{children:[`Khởi tạo nhà cung cấp tệp Cloudflare R2, phân giải cấu hình `,c.jsx(t.code,{children:`clientConfig`}),` tương thích S3 và xác thực `,c.jsx(t.code,{children:`options.bucket`}),` cùng `,c.jsx(t.code,{children:`accountId`}),` (khi không truyền `,c.jsx(t.code,{children:`client`}),` hoặc `,c.jsx(t.code,{children:`clientConfig.endpoint`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsFileCloudflareR2Options`}),` — bucket R2 đích, `,c.jsx(t.code,{children:`accountId`}),` (hoặc `,c.jsx(t.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(t.code,{children:`client`}),`), khóa xác thực tùy chọn, `,c.jsx(t.code,{children:`prefix`}),` và `,c.jsx(t.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Giá trị trả về:`}),` `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),` — thực thể nhà cung cấp lưu trữ tệp Cloudflare R2 đã cấu hình.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsFileCloudflareR2, initCmsApi } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileCloudflareR2({
  bucket: process.env.R2_BUCKET!,
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  publicUrl: process.env.R2_PUBLIC_URL
})

await initCmsApi({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(t.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract--cmsfileamazon`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(t.code,{children:`CmsFileAbstract`}),` / `,c.jsx(t.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên Cloudflare R2, trả về khóa đã lưu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi Cloudflare R2, bỏ qua `,c.jsx(t.code,{children:`404`}),` / `,c.jsx(t.code,{children:`NoSuchKey`}),` / `,c.jsx(t.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(t.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(t.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(t.code,{children:`initCmsApi({ file })`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phương-thức-tĩnh-bảo-vệ-protected-static`,children:`Phương thức tĩnh bảo vệ (Protected Static)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — xây dựng cấu hình `,c.jsx(t.code,{children:`clientConfig`}),` tương thích S3 cho Cloudflare R2 không làm biến đổi dữ liệu đầu vào, xác thực `,c.jsx(t.code,{children:`accountId`}),` và phân giải `,c.jsx(t.code,{children:`endpoint`}),`, `,c.jsx(t.code,{children:`region`}),`, `,c.jsx(t.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Kế thừa `,c.jsx(t.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(t.code,{children:`bucket`}),`, `,c.jsx(t.code,{children:`prefix?`}),`, `,c.jsx(t.code,{children:`publicUrl?`}),`, `,c.jsx(t.code,{children:`client?`}),`, `,c.jsx(t.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accountId?: string`}),` — ID tài khoản Cloudflare dùng tạo `,c.jsx(t.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`accessKeyId?: string`}),` — Access key ID của R2 (tùy chọn).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`secretAccessKey?: string`}),` — Secret access key của R2 (tùy chọn).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(t.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(t.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};