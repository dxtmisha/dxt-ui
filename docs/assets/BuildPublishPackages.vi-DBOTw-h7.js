import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/BuildPublishPackages - Bộ công bố gói Monorepo`}),`
`,c.jsx(n.h1,{id:`lớp-buildpublishpackages`,children:`Lớp BuildPublishPackages`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`BuildPublishPackages`}),` là một bộ điều phối (orchestrator) chịu trách nhiệm quét, lọc và tự động công bố các gói npm đã thay đổi trong monorepo lên sổ đăng ký npm. Lớp này theo dõi các phiên bản gói thông qua tệp nhật ký bộ nhớ đệm cục bộ (`,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`), tự động đăng ký các gói mới và công bố mô-đun khi có phiên bản nâng cấp.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động quét Monorepo`}),`: Quét thư mục gói (`,c.jsx(n.code,{children:`packages/`}),`) và phát hiện tất cả các gói hoạt động có chứa tệp `,c.jsx(n.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: Ngăn chặn việc công bố lại các phiên bản đã phát hành trước đó bằng cách duy trì sổ đăng ký phiên bản cục bộ trong `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết lệnh công bố thông minh`}),`: Tự động thực thi tập lệnh tùy chỉnh `,c.jsx(n.code,{children:`"publish-to-npm"`}),` nếu được định nghĩa trong `,c.jsx(n.code,{children:`package.json`}),`, hoặc chuyển về lệnh mặc định `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động đồng bộ hóa cơ sở cho gói mới`}),`: Tự động ghi lại các phiên bản hiện tại của các gói chưa từng được theo dõi mà không kích hoạt công bố lại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Loại trừ công bố`}),`: Tự động bỏ qua các gói được đánh dấu bằng thuộc tính `,c.jsx(n.code,{children:`"private": true`}),` hoặc `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi nhật ký luồng theo thời gian thực`}),`: Chuyển tiếp toàn bộ luồng stdout và stderr của lệnh công bố trực tiếp ra bảng điều khiển (console).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động lưu trữ nhật ký`}),`: Ghi lại các phiên bản đã cập nhật vào `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` chỉ khi có các thay đổi (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsxs(n.p,{children:[`Hàm dựng chấp nhận đường dẫn thư mục gói tùy chỉnh (mặc định là hằng số `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(n.code,{children:`'packages'`}),`) và tải nhật ký bộ nhớ đệm công bố hiện có từ `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPublishPackages } from '@dxtmisha/scripts'

// Khởi tạo với thư mục mặc định ('packages')
const publisher = new BuildPublishPackages()

// Hoặc chỉ định đường dẫn gói tùy chỉnh
const customPublisher = new BuildPublishPackages('custom-packages')
await customPublisher.make()
`})}),`
`,c.jsx(n.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục gốc chứa các gói monorepo (mặc định là `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — Bản đồ lưu trữ tạm thời các phiên bản gói đã công bố `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Quy trình điều phối chính:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Quét `,c.jsx(n.code,{children:`this.path`}),` và lấy danh sách thư mục thông qua `,c.jsx(n.code,{children:`PropertiesFile.readDir`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ghi nhật ký tổng số gói tìm thấy (`,c.jsx(n.code,{children:`Publish packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Đối với mỗi thư mục, tạo một phiên bản `,c.jsx(n.code,{children:`PackageFile`}),`, xác minh tệp `,c.jsx(n.code,{children:`package.json`}),` và kiểm tra `,c.jsx(n.code,{children:`!packageFile.isNoPublish()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu gói chưa được đăng ký trong nhật ký (`,c.jsx(n.code,{children:`this.log[name] === undefined`}),`), ghi nhận phiên bản hiện tại vào bộ nhớ đệm và tăng số đếm `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu gói đã có trong nhật ký và phiên bản được cập nhật (`,c.jsx(n.code,{children:`isUpdate`}),`), thực thi lệnh công bố qua `,c.jsx(n.code,{children:`packageFile.getCodePublish()`}),` với đầu ra stdout/stderr thời gian thực. Khi thành công, cập nhật bộ nhớ đệm (`,c.jsx(n.code,{children:`updateLog`}),`) và tăng số đếm `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu `,c.jsx(n.code,{children:`changed > 0`}),`, lưu tệp nhật ký cập nhật vào đĩa (`,c.jsx(n.code,{children:`saveLog`}),`) và ghi nhật ký `,c.jsx(n.code,{children:`Publish packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu không có gói nào cần công bố hoặc đăng ký, ghi nhật ký `,c.jsx(n.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Kiểm tra xem gói có cần công bố hay không qua `,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — Lấy phiên bản gói được lưu trong bộ nhớ đệm từ nhật ký (trả về `,c.jsx(n.code,{children:`'0.0.0'`}),` nếu gói chưa từng được ghi nhật ký).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Cập nhật mục phiên bản trong bộ nhớ `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — Lưu bản đồ nhật ký hiện tại `,c.jsx(n.code,{children:`this.log`}),` vào `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` thông qua `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};