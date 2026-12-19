import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/config/Classes/PropertiesConfig - Bộ điều phối cấu hình toàn cầu`}),`
`,c.jsx(n.h1,{id:`lớp-propertiesconfig`,children:`Lớp PropertiesConfig`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PropertiesConfig`}),` là một tiện ích tĩnh tập trung chịu trách nhiệm quản lý các tham số vận hành của hệ thống thiết kế. Nó xử lý việc khám phá và hợp nhất đệ quy các tệp cấu hình `,c.jsx(n.code,{children:`design.config.json`}),`, cung cấp một API nhất quán để truy cập các quy ước đặt tên, khóa tích hợp AI và các quy tắc định tuyến tài liệu trên toàn bộ thư viện.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mở rộng đệ quy`}),` — Hỗ trợ cơ chế `,c.jsx(n.code,{children:`extends`}),`, cho phép các cấu hình kế thừa và ghi đè các cài đặt từ các thư mục cha.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động khám phá`}),` — Tìm kiếm ngược lên cây thư mục để tìm điểm nhập `,c.jsx(n.code,{children:`design.config.json`}),` gần nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cài đặt tập trung`}),` — Cung cấp quyền truy cập thống nhất vào các định danh dự án, tên thiết kế và các ký tự phân tách đường dẫn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp AI`}),` — Quản lý thông tin xác thực và các tham số mô hình cho việc tạo tài liệu và mã nguồn bằng AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định tuyến tài liệu`}),` — Cấu hình các thư mục đích và đường dẫn Storybook cho hệ thống wiki tự động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Là một lớp tĩnh, `,c.jsx(n.code,{children:`PropertiesConfig`}),` tự động khởi tạo khi được import lần đầu tiên. Bạn không cần phải gọi hàm khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesConfig } from '@dxtmisha/config'

// Truy cập các cài đặt toàn cầu
const designName = PropertiesConfig.getDesignName()
const separator = PropertiesConfig.getSeparator()
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`cấu-hình-chung`,children:`Cấu hình chung`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProjectName(): string`}),` — lấy mã định danh dự án gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignName(): string`}),` — trả về định danh hệ thống thiết kế chính.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDesignAlternativeName(): string[] | undefined`}),` — trả về danh sách bí danh thay thế của thiết kế.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackagePrefix(): string | undefined`}),` — trả về tiền tố gói npm trong không gian làm việc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparator(): string`}),` — trả về ký tự phân tách đường dẫn token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorBasicName(): string`}),` — trả về tên cơ bản của bộ phân tách token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSeparatorLimit(): number`}),` — trả về giới hạn độ sâu phân tách token.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getWikiLanguage(): string`}),` — trả về mã ngôn ngữ tài liệu mục tiêu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDistDir(): string`}),` — trả về đường dẫn thư mục xuất bản (dist).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFigmaToken(): string`}),` — trả về mã truy cập Figma API.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cấu-hình-biên-dịch-kiểu--ai`,children:`Cấu hình biên dịch kiểu & AI`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesTemporaryDirectory(): string`}),` — trả về đường dẫn thư mục tạm cho biên dịch khai báo kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesPaths(): string[] | undefined`}),` — trả về danh sách đường dẫn quét kiểu dữ liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesMatch(): string | string[] | undefined`}),` — trả về các mẫu khớp tệp để quét kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesExclude(): string | string[] | undefined`}),` — trả về các mẫu loại trừ tệp khi quét kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTypesWithoutVue(): boolean | undefined`}),` — trả về cờ vô hiệu hóa biên dịch Vue cho kiểu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTypesWithoutVue(): boolean`}),` — kiểm tra xem xử lý tệp Vue có bị tắt khi tạo kiểu hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiResourcesDir(): string`}),` — trả về đường dẫn thư mục tài nguyên và prompt AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptScanDepth(): number`}),` — trả về độ sâu quét thư mục tối đa để thu thập prompt AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptExclude(): string[]`}),` — trả về danh sách các thư viện cần loại trừ khỏi tệp ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptInclude(): string[]`}),` — trả về danh sách các thư viện cần bao gồm trong tệp ai-prompt.md.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPromptPackageOnly(): boolean | undefined`}),` — trả về cờ chỉ bao gồm các gói được liệt kê trong package.json vào ai-prompt.md hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPromptPackageOnly(): boolean`}),` — kiểm tra xem có chỉ bao gồm các gói được liệt kê trong package.json vào ai-prompt.md hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — trả về nhà cung cấp AI đã cấu hình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — trả về tên mô hình AI cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiKey(): string`}),` — trả về khóa API cho dịch vụ AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiConfig(): Record<string, any>`}),` — trả về đối tượng cấu hình client AI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — trả về giới hạn số lượng tệp định nghĩa kiểu xử lý đồng thời qua AI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ai--tài-liệu`,children:`AI & Tài liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiType(): AiType`}),` — Trả về nhà cung cấp AI đã cấu hình (ví dụ: 'gemini').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiModel(): string`}),` — Trả về tên mô hình AI cụ thể.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAiTypesConcurrency(): number`}),` — Trả về số lượng tệp định nghĩa kiểu tối đa được AI xử lý đồng thời.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`luồng-phân-giải-cấu-hình-the-configuration-resolution-flow`,children:`Luồng phân giải cấu hình (The Configuration Resolution Flow)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesConfig`}),` sử dụng một chiến lược mạnh mẽ để phân giải các cài đặt hệ thống:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khám phá tệp`}),`: Khi tải, nó cố gắng tìm `,c.jsx(n.code,{children:`design.config.json`}),` bằng cách duyệt ngược lên từ thư mục làm việc hiện tại (tối đa 32 cấp).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hợp nhất đệ quy`}),`: Nếu tệp được tìm thấy có chứa thuộc tính `,c.jsx(n.code,{children:`extends`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Nó tải đệ quy cấu hình cha được tham chiếu.`}),`
`,c.jsx(n.li,{children:`Nó hợp nhất các cài đặt một cách thông minh, trong đó các thuộc tính cục bộ ghi đè các thuộc tính kế thừa.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tính sẵn sàng tĩnh`}),`: Cấu hình hợp nhất cuối cùng được lưu trữ trong một trường tĩnh riêng tư, giúp tất cả các cài đặt có sẵn ngay lập tức thông qua các getter công khai.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};