import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/BuildPackages - Bộ xây dựng gói Monorepo`}),`
`,c.jsx(n.h1,{id:`lớp-buildpackages`,children:`Lớp BuildPackages`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`BuildPackages`}),` là một bộ điều phối (orchestrator) chịu trách nhiệm quét, lọc, sắp xếp theo thứ tự ưu tiên và xây dựng tăng dần các gói npm trong monorepo. Lớp này theo dõi các thay đổi phiên bản bằng tệp nhật ký bộ nhớ đệm cục bộ (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` hoặc tệp nhật ký tùy chỉnh) và chỉ biên dịch các mô-đun có phiên bản đã thay đổi hoặc chưa từng được xây dựng.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động quét Monorepo`}),`: Quét thư mục gói (`,c.jsx(n.code,{children:`packages/`}),`) và phát hiện tất cả các gói hoạt động có chứa tệp `,c.jsx(n.code,{children:`package.json`}),` hợp lệ.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Sắp xếp theo thứ tự ưu tiên (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Sắp xếp các gói theo `,c.jsx(n.code,{children:`ui-priority`}),` (mặc định là `,c.jsx(n.code,{children:`500`}),`, thứ tự tăng dần), đảm bảo các gói tiện ích và thiết kế cấp thấp được xây dựng trước các thành phần giao diện phụ thuộc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm tăng dần theo phiên bản`}),`: So sánh phiên bản gói với dữ liệu trong bộ nhớ đệm để ngăn việc xây dựng lại mã chưa thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Tệp nhật ký tùy chỉnh & Đồng bộ hóa `,c.jsx(n.code,{children:`.gitignore`})]}),`: Hỗ trợ đặt tên tệp nhật ký tùy chỉnh và tự động đăng ký đường dẫn tệp nhật ký vào `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết tập lệnh thông minh`}),`: Hỗ trợ lệnh xây dựng tùy chỉnh (`,c.jsx(n.code,{children:`code`}),`) hoặc tự động chọn lệnh xây dựng đầu tiên có sẵn trong `,c.jsx(n.code,{children:`package.json`}),` theo thứ tự ưu tiên nghiêm ngặt:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prepublishOnly`}),` (Ưu tiên 1)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build-recovery`}),` (Ưu tiên 2)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`build`}),` (Ưu tiên 3)`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lọc gói thử nghiệm`}),`: Bỏ qua các gói được đánh dấu bằng thuộc tính `,c.jsx(n.code,{children:`"ui-test": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động lưu trữ nhật ký`}),`: Ghi lại các phiên bản cập nhật vào tệp nhật ký chỉ khi có ít nhất một gói được biên dịch thành công (`,c.jsx(n.code,{children:`changed > 0`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hàm-dựng-constructor`,children:`Hàm dựng (Constructor)`}),`
`,c.jsxs(n.p,{children:[`Hàm dựng nhận một đối tượng `,c.jsx(n.code,{children:`BuildPackagesOptions`}),` tùy chọn — đường dẫn thư mục gói `,c.jsx(n.code,{children:`path`}),` (mặc định là hằng số `,c.jsx(n.code,{children:`UI_DIR_PACKAGES`}),` = `,c.jsx(n.code,{children:`'packages'`}),`), lệnh xây dựng `,c.jsx(n.code,{children:`code`}),`, tên hoặc đường dẫn tệp nhật ký `,c.jsx(n.code,{children:`logFile`}),` và cờ `,c.jsx(n.code,{children:`date`}),` — rồi tải nhật ký bộ nhớ đệm hiện có:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BuildPackages } from '@dxtmisha/scripts'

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
`,c.jsx(n.h3,{id:`các-thuộc-tính-của-lớp`,children:`Các thuộc tính của lớp`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly options: BuildPackagesOptions`}),` — `,c.jsx(n.code,{children:`{ path?, code?, logFile?, date? }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — Đường dẫn thư mục gốc chứa các gói monorepo (mặc định là `,c.jsx(n.code,{children:`'packages'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly code?: string`}),` — Lệnh xây dựng tùy chỉnh hoặc tên tập lệnh npm (ví dụ: `,c.jsx(n.code,{children:`'types'`}),` hoặc `,c.jsx(n.code,{children:`'npm run types'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly logFile?: string`}),` — Tên hoặc đường dẫn tệp nhật ký xây dựng tùy chỉnh (ví dụ: `,c.jsx(n.code,{children:`'ui-types'`}),` hoặc `,c.jsx(n.code,{children:`'logs/ui-types.log.json'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly date?: boolean`}),` — Xây dựng lại gói không chỉ khi đổi phiên bản mà cả khi ngày sửa đổi thay đổi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly log: Record<string, string>`}),` — Bản đồ lưu trữ tạm thời các phiên bản gói đã lưu `,c.jsx(n.code,{children:`{ [packageName]: version }`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): Promise<void>`}),` — Quy trình điều phối chính:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Lấy danh sách các gói hợp lệ đã được sắp xếp qua `,c.jsx(n.code,{children:`getList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Ghi nhật ký tổng số gói tìm thấy (`,c.jsx(n.code,{children:`Build packages(N)...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Đối với mỗi gói, kiểm tra xem có cần cập nhật hay không (`,c.jsx(n.code,{children:`isUpdate`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Kích hoạt biên dịch gói nếu cần (`,c.jsx(n.code,{children:`build`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Khi xây dựng thành công, cập nhật phiên bản trong bộ nhớ tạm (`,c.jsx(n.code,{children:`updateLog`}),`) và tăng số đếm `,c.jsx(n.code,{children:`changed`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Nếu `,c.jsx(n.code,{children:`changed > 0`}),`, lưu tệp nhật ký cập nhật vào đĩa (`,c.jsx(n.code,{children:`saveLog`}),`) và ghi nhật ký `,c.jsx(n.code,{children:`Build packages changed: N`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Đăng ký tệp nhật ký vào `,c.jsx(n.code,{children:`.gitignore`}),` (`,c.jsx(n.code,{children:`initGitIgnore`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Nếu không có gói nào cần biên dịch, ghi nhật ký `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected isUpdate(packageFile: PackageFile): boolean`}),` — Kiểm tra xem gói có cần xây dựng lại hay không thông qua `,c.jsx(n.code,{children:`!packageFile.isVersionConsistency(this.getVersionLog(packageFile.getName()))`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getCode(packageFile: PackageFile): string | undefined`}),` — Xác định lệnh xây dựng: sử dụng `,c.jsx(n.code,{children:`this.code`}),` đã truyền (chuyển đổi tên tập lệnh thành `,c.jsx(n.code,{children:`npm run <script>`}),` khi thích hợp) hoặc quay về `,c.jsx(n.code,{children:`packageFile.getCodeBuildOrRecovery()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getLogPath(): string[]`}),` — Trả về các phân đoạn đường dẫn đến tệp nhật ký dựa trên `,c.jsx(n.code,{children:`this.logFile`}),` (mặc định là `,c.jsx(n.code,{children:`['.', 'logs', 'ui-build.log.json']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getVersionLog(name: string): string`}),` — Lấy phiên bản gói được lưu trong bộ nhớ đệm từ nhật ký (trả về `,c.jsx(n.code,{children:`'0.0.0'`}),` nếu gói chưa từng được ghi nhật ký).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected updateLog(packageFile: PackageFile): void`}),` — Cập nhật mục phiên bản trong bộ nhớ `,c.jsx(n.code,{children:`this.log[packageFile.getName()] = packageFile.getVersion()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected build(packageFile: PackageFile): Promise<boolean>`}),` — Thực thi lệnh xây dựng cho một gói:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Xác định tập lệnh qua `,c.jsx(n.code,{children:`this.getCode(packageFile)`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Chạy lệnh xây dựng bên trong thư mục gói bằng hàm tiện ích `,c.jsx(n.code,{children:`run`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Trả về `,c.jsx(n.code,{children:`true`}),` khi hoàn thành thành công, hoặc `,c.jsx(n.code,{children:`false`}),` nếu thực thi thất bại / không tìm thấy tập lệnh xây dựng.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected initGitIgnore(): void`}),` — Thêm đường dẫn tệp nhật ký xây dựng vào `,c.jsx(n.code,{children:`.gitignore`}),` dưới phần `,c.jsx(n.code,{children:`# Logs`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected saveLog(): void`}),` — Lưu bản đồ nhật ký hiện tại `,c.jsx(n.code,{children:`this.log`}),` vào tệp nhật ký thông qua `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`private getList(): PackageFile[]`}),` — Quét `,c.jsx(n.code,{children:`this.path`}),`, lọc các thư mục (đảm bảo tồn tại `,c.jsx(n.code,{children:`package.json`}),` và không có `,c.jsx(n.code,{children:`"ui-test": true`}),`), và sắp xếp các gói theo thứ tự tăng dần dựa trên `,c.jsx(n.code,{children:`ui-priority`}),` (mặc định là `,c.jsx(n.code,{children:`500`}),`).`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};