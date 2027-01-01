import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/BuildPackages - Bộ xây dựng gói Monorepo`}),`
`,c.jsx(t.h1,{id:`lớp-buildpackages`,children:`Lớp BuildPackages`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`BuildPackages`}),` là một bộ điều phối (orchestrator) chịu trách nhiệm quét, lọc, sắp xếp theo thứ tự ưu tiên và xây dựng tăng dần các gói npm trong monorepo. Lớp này theo dõi các thay đổi phiên bản bằng tệp nhật ký bộ nhớ đệm cục bộ (`,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),` hoặc tệp nhật ký tùy chỉnh) và chỉ biên dịch các mô-đun có phiên bản đã thay đổi hoặc chưa từng được xây dựng.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động quét Monorepo`}),`: Quét thư mục gói (`,c.jsx(t.code,{children:`packages/`}),`) và phát hiện tất cả các gói hoạt động có chứa tệp `,c.jsx(t.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Sắp xếp theo thứ tự ưu tiên (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`: Sắp xếp các gói theo `,c.jsx(t.code,{children:`ui-priority`}),` (mặc định là `,c.jsx(t.code,{children:`500`}),`, thứ tự tăng dần), đảm bảo các gói tiện ích và thiết kế cấp thấp được xây dựng trước các thành phần giao diện phụ thuộc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: So sánh phiên bản gói với dữ liệu trong bộ nhớ đệm để ngăn việc xây dựng lại mã chưa thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Tệp nhật ký tùy chỉnh & Đồng bộ hóa `,c.jsx(t.code,{children:`.gitignore`})]}),`: Hỗ trợ đặt tên tệp nhật ký tùy chỉnh và tự động đăng ký đường dẫn tệp nhật ký vào `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giải quyết tập lệnh thông minh`}),`: Hỗ trợ lệnh xây dựng tùy chỉnh (`,c.jsx(t.code,{children:`code`}),`) hoặc tự động chọn lệnh xây dựng đầu tiên có sẵn trong `,c.jsx(t.code,{children:`package.json`}),` theo thứ tự ưu tiên nghiêm ngặt:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prepublishOnly`}),` (Ưu tiên 1)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build-recovery`}),` (Ưu tiên 2)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`build`}),` (Ưu tiên 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lọc gói thử nghiệm`}),`: Bỏ qua các gói được đánh dấu bằng thuộc tính `,c.jsx(t.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tự động lưu trữ nhật ký`}),`: Ghi lại các phiên bản cập nhật vào tệp nhật ký chỉ khi có ít nhất một gói được biên dịch thành công (`,c.jsx(t.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsxs(t.p,{children:[`Hàm dựng nhận một đối tượng `,c.jsx(t.code,{children:`BuildPackagesOptions`}),` tùy chọn — đường dẫn thư mục gói `,c.jsx(t.code,{children:`path`}),` (mặc định là hằng số `,c.jsx(t.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(t.code,{children:`'packages'`}),`), lệnh xây dựng `,c.jsx(t.code,{children:`code`}),`, tên hoặc đường dẫn tệp nhật ký `,c.jsx(t.code,{children:`logFile`}),` và cờ `,c.jsx(t.code,{children:`date`}),` — rồi tải nhật ký bộ nhớ đệm hiện có:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

// Khởi tạo với thư mục mặc định ('packages')
const builder = new BuildPackages()

// Hoặc chỉ định đường dẫn gói tùy chỉnh, lệnh xây dựng và tệp nhật ký tùy chỉnh
const customBuilder = new BuildPackages({
  path: 'custom-packages',
  code: 'npm run types',
  logFile: 'ui-types',
  date: true
})
await customBuilder.make()
`})}),`
`,c.jsx(t.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(t.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục gốc chứa các gói monorepo (mặc định là `,c.jsx(t.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly code?: string`}),` — Lệnh xây dựng tùy chỉnh hoặc tên tập lệnh npm (ví dụ: `,c.jsx(t.code,{children:`'types'`}),` hoặc `,c.jsx(t.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly logFile?: string`}),` — Tên hoặc đường dẫn tệp nhật ký xây dựng tùy chỉnh (ví dụ: `,c.jsx(t.code,{children:`'ui-types'`}),` hoặc `,c.jsx(t.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly date?: boolean`}),` — Xây dựng lại gói không chỉ khi đổi phiên bản mà cả khi ngày sửa đổi thay đổi.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly log: Record<string, string>`}),` — Bản đồ lưu trữ tạm thời các phiên bản gói đã lưu `,c.jsx(t.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): Promise<void>`}),` — Quy trình điều phối chính:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Lấy danh sách các gói hợp lệ đã được sắp xếp qua `,c.jsx(t.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ghi nhật ký tổng số gói tìm thấy (`,c.jsx(t.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Đối với mỗi gói, kiểm tra xem có cần cập nhật hay không (`,c.jsx(t.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Kích hoạt biên dịch gói nếu cần (`,c.jsx(t.code,{children:`build`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Khi xây dựng thành công, cập nhật phiên bản trong bộ nhớ tạm (`,c.jsx(t.code,{children:`updateLog`}),`) và tăng số đếm `,c.jsx(t.code,{children:`changed`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Nếu `,c.jsx(t.code,{children:`changed > 0`}),`, lưu tệp nhật ký cập nhật vào đĩa (`,c.jsx(t.code,{children:`saveLog`}),`) và ghi nhật ký `,c.jsx(t.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Đăng ký tệp nhật ký vào `,c.jsx(t.code,{children:`.gitignore`}),` (`,c.jsx(t.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Nếu không có gói nào cần biên dịch, ghi nhật ký `,c.jsx(t.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Kiểm tra xem gói có cần xây dựng lại hay không thông qua `,c.jsx(t.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — Xác định lệnh xây dựng: sử dụng `,c.jsx(t.code,{children:`this.code`}),` đã truyền (chuyển đổi tên tập lệnh thành `,c.jsx(t.code,{children:`npm run <script>`}),` khi thích hợp) hoặc quay về `,c.jsx(t.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getLogPath(): string[]`}),` — Trả về các phân đoạn đường dẫn đến tệp nhật ký dựa trên `,c.jsx(t.code,{children:`this.logFile`}),` (mặc định là `,c.jsx(t.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getVersionLog(name: string): string`}),` — Lấy phiên bản gói được lưu trong bộ nhớ đệm từ nhật ký (trả về `,c.jsx(t.code,{children:`'0.0.0'`}),` nếu gói chưa từng được ghi nhật ký).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Cập nhật mục phiên bản trong bộ nhớ `,c.jsx(t.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — Thực thi lệnh xây dựng cho một gói:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Xác định tập lệnh qua `,c.jsx(t.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Chạy lệnh xây dựng bên trong thư mục gói bằng hàm tiện ích `,c.jsx(t.code,{children:`run`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Trả về `,c.jsx(t.code,{children:`true`}),` khi hoàn thành thành công, hoặc `,c.jsx(t.code,{children:`false`}),` nếu thực thi thất bại / không tìm thấy tập lệnh xây dựng.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected initGitIgnore(): void`}),` — Thêm đường dẫn tệp nhật ký xây dựng vào `,c.jsx(t.code,{children:`.gitignore`}),` dưới phần `,c.jsx(t.code,{children:`# Logs`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected saveLog(): void`}),` — Lưu bản đồ nhật ký hiện tại `,c.jsx(t.code,{children:`this.log`}),` vào tệp nhật ký thông qua `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`private getList(): PackageFile[]`}),` — Quét `,c.jsx(t.code,{children:`this.path`}),`, lọc các thư mục (đảm bảo tồn tại `,c.jsx(t.code,{children:`package.json`}),` và không có `,c.jsx(t.code,{children:`"ui-test": true`}),`), và sắp xếp các gói theo thứ tự tăng dần dựa trên `,c.jsx(t.code,{children:`ui-priority`}),` (mặc định là `,c.jsx(t.code,{children:`500`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};