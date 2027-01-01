import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/BuildPublishPackages - Bộ công bố gói Monorepo`}),`
`,c.jsx(t.h1,{id:`lớp-buildpublishpackages`,children:`Lớp BuildPublishPackages`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`BuildPublishPackages`}),` là một bộ điều phối (orchestrator) chịu trách nhiệm quét, lọc và tự động công bố các gói npm đã thay đổi trong monorepo lên sổ đăng ký npm. Lớp này theo dõi các phiên bản gói thông qua tệp nhật ký bộ nhớ đệm cục bộ (`,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`), tự động đăng ký các gói mới và công bố mô-đun khi có phiên bản nâng cấp.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động quét Monorepo`}),`: Quét thư mục gói (`,c.jsx(t.code,{children:`packages/`}),`) và phát hiện tất cả các gói hoạt động có chứa tệp `,c.jsx(t.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: Ngăn chặn việc công bố lại các phiên bản đã phát hành trước đó bằng cách duy trì sổ đăng ký phiên bản cục bộ trong `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết lệnh công bố thông minh`}),`: Tự động thực thi tập lệnh tùy chỉnh `,c.jsx(t.code,{children:`"publish-to-npm"`}),` nếu được định nghĩa trong `,c.jsx(t.code,{children:`package.json`}),`, hoặc chuyển về lệnh mặc định `,c.jsx(t.code,{children:`npm publish --access public`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động đồng bộ hóa cơ sở cho gói mới`}),`: Tự động ghi lại các phiên bản hiện tại của các gói chưa từng được theo dõi mà không kích hoạt công bố lại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Loại trừ công bố`}),`: Tự động bỏ qua các gói được đánh dấu bằng thuộc tính `,c.jsx(t.code,{children:`"private": true`}),` hoặc `,c.jsx(t.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi nhật ký luồng theo thời gian thực`}),`: Chuyển tiếp toàn bộ luồng stdout và stderr của lệnh công bố trực tiếp ra bảng điều khiển (console).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động lưu trữ nhật ký`}),`: Ghi lại các phiên bản đã cập nhật vào `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` chỉ khi có các thay đổi (`,c.jsx(t.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsxs(t.p,{children:[`Hàm dựng chấp nhận đường dẫn thư mục gói tùy chỉnh (mặc định là hằng số `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(t.code,{children:`'packages'`}),`) và tải nhật ký bộ nhớ đệm công bố hiện có từ `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BuildPublishPackages } from '@dxtmisha/scripts'

// Khởi tạo với thư mục mặc định ('packages')
const publisher = new BuildPublishPackages()

// Hoặc chỉ định đường dẫn gói tùy chỉnh
const customPublisher = new BuildPublishPackages('custom-packages')
await customPublisher.make()
`})}),`
`,c.jsx(t.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục gốc chứa các gói monorepo (mặc định là `,c.jsx(t.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly log: Record<string, string>`}),` — Bản đồ lưu trữ tạm thời các phiên bản gói đã công bố `,c.jsx(t.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Quy trình điều phối chính:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Quét `,c.jsx(t.code,{children:`this.path`}),` và lấy danh sách thư mục thông qua `,c.jsx(t.code,{children:`PropertiesFile.readDir`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ghi nhật ký tổng số gói tìm thấy (`,c.jsx(t.code,{children:`Publish packages(N)...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi thư mục, tạo một phiên bản `,c.jsx(t.code,{children:`PackageFile`}),`, xác minh tệp `,c.jsx(t.code,{children:`package.json`}),` và kiểm tra `,c.jsx(t.code,{children:`!packageFile.isNoPublish()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu gói chưa được đăng ký trong nhật ký (`,c.jsx(t.code,{children:`this.log[name] === undefined`}),`), ghi nhận phiên bản hiện tại vào bộ nhớ đệm và tăng số đếm `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu gói đã có trong nhật ký và phiên bản được cập nhật (`,c.jsx(t.code,{children:`isUpdate`}),`), thực thi lệnh công bố qua `,c.jsx(t.code,{children:`packageFile.getCodePublish()`}),` với đầu ra stdout/stderr thời gian thực. Khi thành công, cập nhật bộ nhớ đệm (`,c.jsx(t.code,{children:`updateLog`}),`) và tăng số đếm `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu `,c.jsx(t.code,{children:`changed > 0`}),`, lưu tệp nhật ký cập nhật vào đĩa (`,c.jsx(t.code,{children:`saveLog`}),`) và ghi nhật ký `,c.jsx(t.code,{children:`Publish packages changed: N`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu không có gói nào cần công bố hoặc đăng ký, ghi nhật ký `,c.jsx(t.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Kiểm tra xem gói có cần công bố hay không qua `,c.jsx(t.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getVersionLog(name: string): string`}),` — Lấy phiên bản gói được lưu trong bộ nhớ đệm từ nhật ký (trả về `,c.jsx(t.code,{children:`'0.0.0'`}),` nếu gói chưa từng được ghi nhật ký).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Cập nhật mục phiên bản trong bộ nhớ `,c.jsx(t.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected saveLog(): void`}),` — Lưu bản đồ nhật ký hiện tại `,c.jsx(t.code,{children:`this.log`}),` vào `,c.jsx(t.code,{children:`./logs/ui-publish.log.json`}),` thông qua `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};