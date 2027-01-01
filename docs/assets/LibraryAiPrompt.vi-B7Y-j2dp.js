import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPrompt - AI Prompt Consolidator`}),`
`,c.jsx(n.h1,{id:`lớp-libraryaiprompt`,children:`Lớp LibraryAiPrompt`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`LibraryAiPrompt`}),` là một tiện ích dành cho nhà phát triển được thiết kế để quét các thư mục một cách đệ quy, thu thập các mô tả markdown, thông số kỹ thuật, các tệp TypeScript và tham chiếu ảnh chụp màn hình, sau đó đóng gói chúng thành một tệp prompt ngữ cảnh duy nhất dành cho các Mô hình Ngôn ngữ Lớn (LLMs).`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tổng hợp Prompt Tự động`}),` — hợp nhất các hướng dẫn lập trình toàn cục, tiêu chuẩn triển khai thành phần Vue SFC và hướng dẫn cụ thể của từng mô-đun.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trình quét Thư mục Đệ quy`}),` — tự động quét qua các không gian làm việc và thư mục con của thành phần để trích xuất các cấu hình prompt đang hoạt động.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Định dạng Bố cục theo Thứ tự`}),` — tổ chức các phần với tiêu đề phân cấp rõ ràng, phân chia mã nguồn, kiểu dữ liệu và mô tả kiến trúc một cách logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tiêu chuẩn Quy tắc Ưu tiên cao`}),` — phân tích tệp hướng dẫn chuyên dụng để đưa các quy tắc ghi đè lên vị trí đầu tiên với mức độ ưu tiên cao nhất.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp Hệ thống Tệp`}),` — sử dụng lớp `,c.jsx(n.code,{children:`PropertiesFile`}),` để tải tài nguyên và xuất tệp prompt đã hoàn thành đến thư mục chỉ định.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LibraryAiPrompt`}),` có thể được khởi tạo với một mảng tùy chọn chứa các đường dẫn thư mục bổ sung cần quét.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (Tùy chọn) Danh sách đường dẫn thư mục bổ sung cần quét.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Phương thức điều phối cốt lõi giúp kích hoạt quét thư mục, định dạng quy tắc tiêu đề, đóng gói các prompt mô-đun tìm thấy, nối thêm các hướng dẫn ưu tiên cao và ghi kết quả hợp nhất ra tệp.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`api-quét-được-bảo-vệ-protected`,children:`API quét được Bảo vệ (Protected)`}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Quét đệ quy qua các thư mục cho đến giới hạn độ sâu chỉ định, bỏ qua các tệp ẩn và trả về danh sách các đối tượng `,c.jsx(n.code,{children:`LibraryAiPromptItem`}),` thu thập được.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirs: string[]`}),` — (Mặc định: biến `,c.jsx(n.code,{children:`dirs`}),` nội bộ) Các thư mục đích cần quét.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string[]`}),` — Các phân đoạn đường dẫn tích lũy hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — (Mặc định: `,c.jsx(n.code,{children:`4`}),`) Giới hạn độ sâu quét đệ quy để tránh vòng lặp vô hạn.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`phương-thức-trợ-giúp-được-bảo-vệ-protected`,children:`Phương thức Trợ giúp được Bảo vệ (Protected)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Kiểm tra xem thư viện có nên bị loại trừ dựa trên cấu hình hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Phương thức trợ giúp kiểm tra xem có đường dẫn nào trong danh sách là tệp trực tiếp hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Kiểm tra xem thư viện có tồn tại trong package.json gốc hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPackageNames(): Set<string>`}),` — Lấy tập hợp các tên gói được định nghĩa trong package.json gốc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInstruction(): string | undefined`}),` — Định dạng và trả về các hướng dẫn ưu tiên cao nếu tệp tương ứng tồn tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getVuePrompt(): string`}),` — Đọc và định dạng hướng dẫn tiêu chuẩn tạo Vue SFC.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGlobalPrompt(): string`}),` — Đọc và định dạng hướng dẫn mã nguồn sạch toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initGitIgnore(): void`}),` — Thêm các tệp và thư mục được tạo bởi tập lệnh này, cùng tệp vai trò người dùng cá nhân `,c.jsx(n.code,{children:`ai-role.md`}),`, vào tệp `,c.jsx(n.code,{children:`.gitignore`}),` của dự án.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`write(prompts: string[]): this`}),` — Lưu các chuỗi prompt đã tổng hợp vào tệp đích.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};