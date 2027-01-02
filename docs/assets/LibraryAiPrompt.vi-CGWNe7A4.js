import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPrompt - AI Prompt Consolidator`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaiprompt`,children:`Lớp LibraryAiPrompt`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiPrompt`}),` là một tiện ích dành cho nhà phát triển được thiết kế để quét các thư mục một cách đệ quy, thu thập các mô tả markdown, thông số kỹ thuật, các tệp TypeScript và tham chiếu ảnh chụp màn hình, sau đó đóng gói chúng thành một tệp prompt ngữ cảnh duy nhất dành cho các Mô hình Ngôn ngữ Lớn (LLMs).`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tổng hợp Prompt Tự động`}),` — hợp nhất các hướng dẫn lập trình toàn cục, tiêu chuẩn triển khai thành phần Vue SFC và hướng dẫn cụ thể của từng mô-đun.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trình quét Thư mục Đệ quy`}),` — tự động quét qua các không gian làm việc và thư mục con của thành phần để trích xuất các cấu hình prompt đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Định dạng Bố cục theo Thứ tự`}),` — tổ chức các phần với tiêu đề phân cấp rõ ràng, phân chia mã nguồn, kiểu dữ liệu và mô tả kiến trúc một cách logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tiêu chuẩn Quy tắc Ưu tiên cao`}),` — phân tích tệp hướng dẫn chuyên dụng để đưa các quy tắc ghi đè lên vị trí đầu tiên với mức độ ưu tiên cao nhất.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp Hệ thống Tệp`}),` — sử dụng lớp `,c.jsx(t.code,{children:`PropertiesFile`}),` để tải tài nguyên và xuất tệp prompt đã hoàn thành đến thư mục chỉ định.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPrompt`}),` có thể được khởi tạo với một mảng tùy chọn chứa các đường dẫn thư mục bổ sung cần quét.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (Tùy chọn) Danh sách đường dẫn thư mục bổ sung cần quét.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPrompt } from '@dxtmisha/scripts'

const consolidator = new LibraryAiPrompt(['custom/path/to/modules'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Phương thức điều phối cốt lõi giúp kích hoạt quét thư mục, định dạng quy tắc tiêu đề, đóng gói các prompt mô-đun tìm thấy, nối thêm các hướng dẫn ưu tiên cao và ghi kết quả hợp nhất ra tệp.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`consolidator.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`api-quét-được-bảo-vệ-protected`,children:`API quét được Bảo vệ (Protected)`}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Quét đệ quy qua các thư mục cho đến giới hạn độ sâu chỉ định, bỏ qua các tệp ẩn và trả về danh sách các đối tượng `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),` thu thập được.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirs: string[]`}),` — (Mặc định: biến `,c.jsx(t.code,{children:`dirs`}),` nội bộ) Các thư mục đích cần quét.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string[]`}),` — Các phân đoạn đường dẫn tích lũy hiện tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — (Mặc định: `,c.jsx(t.code,{children:`4`}),`) Giới hạn độ sâu quét đệ quy để tránh vòng lặp vô hạn.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`LibraryAiPromptItem[]`})]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`phương-thức-trợ-giúp-được-bảo-vệ-protected`,children:`Phương thức Trợ giúp được Bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExclude(item: LibraryAiPromptItem): boolean`}),` — Kiểm tra xem thư viện có nên bị loại trừ dựa trên cấu hình hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFileOnDirs(dirs: string[]): boolean`}),` — Phương thức trợ giúp kiểm tra xem có đường dẫn nào trong danh sách là tệp trực tiếp hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInPackage(item: LibraryAiPromptItem): boolean`}),` — Kiểm tra xem thư viện có tồn tại trong package.json gốc hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPackageNames(): Set<string>`}),` — Lấy tập hợp các tên gói được định nghĩa trong package.json gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInstruction(): string | undefined`}),` — Định dạng và trả về các hướng dẫn ưu tiên cao nếu tệp tương ứng tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getVuePrompt(): string`}),` — Đọc và định dạng hướng dẫn tiêu chuẩn tạo Vue SFC.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGlobalPrompt(): string`}),` — Đọc và định dạng hướng dẫn mã nguồn sạch toàn cục.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initGitIgnore(): void`}),` — Thêm các tệp và thư mục được tạo bởi tập lệnh này, cùng tệp vai trò người dùng cá nhân `,c.jsx(t.code,{children:`ai-role.md`}),`, vào tệp `,c.jsx(t.code,{children:`.gitignore`}),` của dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`write(prompts: string[]): this`}),` — Lưu các chuỗi prompt đã tổng hợp vào tệp đích.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};