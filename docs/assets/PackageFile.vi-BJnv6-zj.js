import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/scripts/Classes/PackageFile - Quản lý package.json`}),`
`,c.jsx(n.h1,{id:`lớp-packagefile`,children:`Lớp PackageFile`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PackageFile`}),` là một `,c.jsx(n.strong,{children:`lớp bọc cấu hình gói`}),` được thiết kế để đọc và phân tích các tập tin `,c.jsx(n.code,{children:`package.json`}),` trong không gian làm việc. Lớp này phân tích siêu dữ liệu, kịch bản lệnh (scripts), phiên bản và các cờ xác minh của gói, hỗ trợ tự động hóa luồng xây dựng (build) và phát hành (publish) trong các không gian làm việc mono-repo.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giải quyết siêu dữ liệu`}),` — Trích xuất các chi tiết tiêu chuẩn như tên, phiên bản và các cờ tùy chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Kiểm tra xác minh`}),` — Kiểm tra tính nhất quán của phiên bản và trạng thái gói kiểm thử hoặc gói không phát hành.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp lệnh`}),` — Xác định các lệnh xây dựng và phát hành dựa trên các kịch bản lệnh có sẵn trong `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp đường dẫn`}),` — Tương tác với `,c.jsx(n.code,{children:`PropertiesFile`}),` để tải nội dung tập tin một cách đồng bộ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khởi tạo bằng cách truyền đường dẫn của thư mục chứa tập tin `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PackageFile } from '@dxtmisha/scripts'

// Khởi tạo đối tượng cho một thư mục gói cụ thể
const pkg = new PackageFile('packages/constructor')

if (pkg.is()) {
  console.log(pkg.getName()) // "@dxtmisha/constructor"
}
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`xác-minh`,children:`Xác minh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Kiểm tra xem thư mục có chứa tập tin `,c.jsx(n.code,{children:`package.json`}),` hợp lệ hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVersionConsistency(version?: string): boolean`}),` — Kiểm tra xem phiên bản của gói có khớp với phiên bản đích đã chỉ định hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTest(): boolean`}),` — Kiểm tra xem gói có được đánh dấu là gói kiểm thử hay không (cờ `,c.jsx(n.code,{children:`ui-test`}),` là true).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNoPublish(): boolean`}),` — Kiểm tra xem gói có bị cấm phát hành hay không (cờ `,c.jsx(n.code,{children:`ui-no-publish`}),` hoặc `,c.jsx(n.code,{children:`private`}),` là true).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`dữ-liệu--đường-dẫn`,children:`Dữ liệu & Đường dẫn`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Record<string, any>`}),` — Trả về nội dung JSON đã được phân tích của gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Trả về tên gói, hoặc mặc định là đường dẫn thư mục được liên kết nếu không được xác định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVersion(): string`}),` — Trả về phiên bản của gói (mặc định là `,c.jsx(n.code,{children:`'0.0.0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScripts(): Record<string, string>`}),` — Trả về các kịch bản lệnh được định nghĩa trong `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDir(): string[]`}),` — Trả về các phân đoạn đường dẫn thư mục của gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(): string[]`}),` — Trả về các phân đoạn đường dẫn tuyệt đối trỏ đến tập tin `,c.jsx(n.code,{children:`package.json`}),` của gói.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`giải-quyết-lệnh`,children:`Giải quyết lệnh`}),`
`,c.jsx(n.h3,{id:`getcodebuildorrecovery`,children:c.jsx(n.code,{children:`getCodeBuildOrRecovery`})}),`
`,c.jsxs(n.p,{children:[`Xác định tên kịch bản lệnh cần thực thi để xây dựng gói, ưu tiên kịch bản lệnh phục hồi (`,c.jsx(n.code,{children:`build-recovery`}),`) hơn kịch bản lệnh xây dựng tiêu chuẩn (`,c.jsx(n.code,{children:`build`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const buildCmd = pkg.getCodeBuildOrRecovery()
// Trả về: "build-recovery" (nếu có) hoặc "build" (nếu có) hoặc undefined
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`})]}),`
`,c.jsx(n.h3,{id:`getcodepublish`,children:c.jsx(n.code,{children:`getCodePublish`})}),`
`,c.jsx(n.p,{children:`Tổng hợp lệnh dòng lệnh cần thiết để phát hành gói lên kho đăng ký npm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ví dụ:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const pkg = new PackageFile('packages/core')
const publishCmd = pkg.getCodePublish()
// Trả về: "npm run publish-to-npm" (nếu kịch bản tồn tại) hoặc "npm publish --access public"
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};