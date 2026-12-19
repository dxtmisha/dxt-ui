import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/cms-api/Classes/CmsFileCloudflareR2 - Nhà cung cấp tệp Cloudflare R2`}),`
`,c.jsx(n.h1,{id:`lớp-cmsfilecloudflarer2`,children:`Lớp CmsFileCloudflareR2`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` kế thừa `,c.jsx(n.code,{children:`CmsFileAmazon`}),` để cung cấp bộ điều hợp lưu trữ tệp nhị phân/phương tiện cho `,c.jsx(n.strong,{children:`Cloudflare R2`}),` qua `,c.jsx(n.code,{children:`@aws-sdk/client-s3`}),` với endpoint R2 tự động đã kiểm chứng (`,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`) và vùng mặc định `,c.jsx(n.code,{children:`'auto'`}),`.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động cấu hình Endpoint & Region R2`}),` — xác thực `,c.jsx(n.code,{children:`accountId`}),` theo `,c.jsx(n.code,{children:`^[a-zA-Z0-9-]+$`}),` để chống chèn tên miền, tạo endpoint R2 tự động và mặc định `,c.jsx(n.code,{children:`region: 'auto'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Truyền khóa xác thực gọn nhẹ`}),` — loại bỏ khoảng trắng và áp dụng `,c.jsx(n.code,{children:`accessKeyId`}),` / `,c.jsx(n.code,{children:`secretAccessKey`}),` không rỗng, ưu tiên `,c.jsx(n.code,{children:`clientConfig.credentials`}),`, `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` tùy chỉnh hoặc `,c.jsx(n.code,{children:`client`}),` có sẵn.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tương thích hoàn toàn `,c.jsx(n.code,{children:`CmsFileAbstract`}),` & `,c.jsx(n.code,{children:`CmsFileAmazon`})]}),` — tải tệp nhị phân kèm MIME, cô lập `,c.jsx(n.code,{children:`prefix`}),` nghiêm ngặt, hỗ trợ `,c.jsx(n.code,{children:`publicUrl`}),` và `,c.jsx(n.code,{children:`toInitOptions()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-khởi-tạo`,children:`Hàm khởi tạo`}),`
`,c.jsx(n.h3,{id:`new-cmsfilecloudflarer2`,children:c.jsx(n.code,{children:`new CmsFileCloudflareR2`})}),`
`,c.jsxs(n.p,{children:[`Khởi tạo nhà cung cấp tệp Cloudflare R2, phân giải cấu hình `,c.jsx(n.code,{children:`clientConfig`}),` tương thích S3 và xác thực `,c.jsx(n.code,{children:`options.bucket`}),` cùng `,c.jsx(n.code,{children:`accountId`}),` (khi không truyền `,c.jsx(n.code,{children:`client`}),` hoặc `,c.jsx(n.code,{children:`clientConfig.endpoint`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsFileCloudflareR2Options`}),` — bucket R2 đích, `,c.jsx(n.code,{children:`accountId`}),` (hoặc `,c.jsx(n.code,{children:`clientConfig.endpoint`}),` / `,c.jsx(n.code,{children:`client`}),`), khóa xác thực tùy chọn, `,c.jsx(n.code,{children:`prefix`}),` và `,c.jsx(n.code,{children:`publicUrl`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Giá trị trả về:`}),` `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),` — thực thể nhà cung cấp lưu trữ tệp Cloudflare R2 đã cấu hình.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsFileCloudflareR2, initCms } from '@dxtmisha/cms-api'

const fileStorage = new CmsFileCloudflareR2({
  bucket: process.env.R2_BUCKET!,
  accountId: process.env.CLOUDFLARE_ACCOUNT_ID!,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  publicUrl: process.env.R2_PUBLIC_URL
})

await initCms({
  file: fileStorage.toInitOptions()
})
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsxs(n.h3,{id:`giao-diện-công-khai-kế-thừa-từ-cmsfileabstract--cmsfileamazon`,children:[`Giao diện công khai (Kế thừa từ `,c.jsx(n.code,{children:`CmsFileAbstract`}),` / `,c.jsx(n.code,{children:`CmsFileAmazon`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(file?: unknown, group?: string | null): Promise<string | undefined>`}),` — phân giải khóa tệp sang URL công khai hoặc khóa chuẩn hóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file?: CmsFileValue | null, group?: string | null): Promise<string | undefined>`}),` — chuẩn hóa và tải dữ liệu nhị phân lên Cloudflare R2, trả về khóa đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(file?: unknown, group?: string | null): Promise<boolean>`}),` — xóa đối tượng khỏi Cloudflare R2, bỏ qua `,c.jsx(n.code,{children:`404`}),` / `,c.jsx(n.code,{children:`NoSuchKey`}),` / `,c.jsx(n.code,{children:`NotFound`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toInitOptions(): Required<CmsFileInitOptions>`}),` — trả về các hàm `,c.jsx(n.code,{children:`{ add, remove, get }`}),` đã ràng buộc cho `,c.jsx(n.code,{children:`CmsFile.init()`}),` hoặc `,c.jsx(n.code,{children:`initCms({ file })`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phương-thức-tĩnh-bảo-vệ-protected-static`,children:`Phương thức tĩnh bảo vệ (Protected Static)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected static resolveClientConfig(options: CmsFileCloudflareR2Options): S3ClientConfig`}),` — xây dựng cấu hình `,c.jsx(n.code,{children:`clientConfig`}),` tương thích S3 cho Cloudflare R2 không làm biến đổi dữ liệu đầu vào, xác thực `,c.jsx(n.code,{children:`accountId`}),` và phân giải `,c.jsx(n.code,{children:`endpoint`}),`, `,c.jsx(n.code,{children:`region`}),`, `,c.jsx(n.code,{children:`credentials`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(n.h3,{id:`cmsfilecloudflarer2options`,children:`CmsFileCloudflareR2Options`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Kế thừa `,c.jsx(n.code,{children:`CmsFileAmazonOptions`}),` (`,c.jsx(n.code,{children:`bucket`}),`, `,c.jsx(n.code,{children:`prefix?`}),`, `,c.jsx(n.code,{children:`publicUrl?`}),`, `,c.jsx(n.code,{children:`client?`}),`, `,c.jsx(n.code,{children:`clientConfig?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accountId?: string`}),` — ID tài khoản Cloudflare dùng tạo `,c.jsx(n.code,{children:`https://<accountId>.r2.cloudflarestorage.com`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`accessKeyId?: string`}),` — Access key ID của R2 (tùy chọn).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`secretAccessKey?: string`}),` — Secret access key của R2 (tùy chọn).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hệ-thống-kế-thừa`,children:`Hệ thống kế thừa`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsProviderAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAbstract`}),` -> `,c.jsx(n.code,{children:`CmsFileAmazon`}),` -> `,c.jsx(n.code,{children:`CmsFileCloudflareR2`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};