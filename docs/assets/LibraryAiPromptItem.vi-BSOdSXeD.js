import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryAiPromptItem - AI Prompt Aggregator Item`}),`
`,c.jsx(t.h1,{id:`lớp-libraryaipromptitem`,children:`Lớp LibraryAiPromptItem`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryAiPromptItem`}),` đại diện cho một khối ngữ cảnh của gói hoặc mô-đun riêng lẻ trong quy trình tạo prompt cho AI. Lớp này quản lý việc phát hiện, đọc, ghi nhớ đệm và định dạng các tài nguyên riêng biệt của mô-đun (như mô tả, siêu dữ liệu, kiểu dữ liệu TypeScript và danh sách ảnh chụp màn hình UI) thành một phần ngữ cảnh có cấu trúc chặt chẽ.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện Ngữ cảnh Mô-đun`}),` — tự động kiểm tra sự tồn tại của các tệp mô tả, siêu dữ liệu, kiểu dữ liệu và ảnh chụp màn hình bên trong thư mục con của mô-đun.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân tích Manifest của Gói`}),` — tải và phân tích tệp `,c.jsx(t.code,{children:`package.json`}),` của mô-đun để trích xuất tên dự án chính thức.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đóng gói Nội dung có Cấu trúc`}),` — hợp nhất các tệp phát hiện được thành một đầu ra markdown gọn gàng mô tả chi tiết vị trí, mục đích, kiểu dữ liệu và tài nguyên hình ảnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuẩn hóa Đường dẫn Linh hoạt`}),` — chuyển đổi các đường dẫn tương đối trong các tệp hướng dẫn thô thành các đường dẫn tuyệt đối tương ứng trong dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ghi nhớ đệm Tài nguyên Thông minh`}),` — lưu cache nội dung của tệp `,c.jsx(t.code,{children:`package.json`}),` trong bộ nhớ của đối tượng để tránh việc đọc đĩa lặp lại không cần thiết.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LibraryAiPromptItem`}),` được khởi tạo bằng một mảng chứa các phân đoạn đường dẫn trỏ đến thư mục của mô-đun đích.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số khởi tạo:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string[]`}),` — Các phân đoạn đường dẫn thư mục mô-đun (ví dụ: `,c.jsx(t.code,{children:`['packages', 'scripts']`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryAiPromptItem } from '@dxtmisha/scripts'

const item = new LibraryAiPromptItem(['packages', 'scripts'])
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`thực-thi`,children:`Thực thi`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Phương thức điều phối cốt lõi: kiểm tra trạng thái của từng loại tài nguyên (mô tả, thông tin, kiểu dữ liệu, ảnh chụp màn hình), tổng hợp tất cả các tệp hiện có và định dạng chúng thành một khối markdown thống nhất cho mô-đun.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string | undefined`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const promptBlock = item.make()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`phương-thức-kiểm-tra-trạng-thái`,children:`Phương thức Kiểm tra Trạng thái`}),`
`,c.jsxs(t.p,{children:[`Tất cả các phương thức kiểm tra trạng thái đều trả về kiểu dữ liệu `,c.jsx(t.code,{children:`boolean`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPrompt()`}),` — Trả về `,c.jsx(t.code,{children:`true`}),` nếu tồn tại `,c.jsx(t.em,{children:`bất kỳ`}),` tài nguyên nào của mô-đun (như mô tả, thông tin, kiểu dữ liệu hoặc ảnh chụp màn hình).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDescription()`}),` — Xác minh xem tệp `,c.jsx(t.code,{children:`description.txt`}),` có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInfo()`}),` — Xác minh xem tệp `,c.jsx(t.code,{children:`info.txt`}),` có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTypes()`}),` — Xác minh xem tệp `,c.jsx(t.code,{children:`ai-types.txt`}),` có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isScreenshot()`}),` — Kiểm tra sự tồn tại của thư mục `,c.jsx(t.code,{children:`ai-screenshot`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDeveloper()`}),` — Kiểm tra sự tồn tại của tệp `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isMcp()`}),` — Kiểm tra sự tồn tại của tài nguyên máy chủ MCP.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`phương-thức-trợ-giúp-công-khai--bảo-vệ-protected`,children:`Phương thức Trợ giúp Công khai & Bảo vệ (Protected)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProjectName(): string`}),` — Đọc tên dự án từ tệp `,c.jsx(t.code,{children:`package.json`}),` cục bộ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDir(): string[]`}),` — Trả về mảng phân đoạn đường dẫn thư mục của mô-đun.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMcp(): Record<string, any>[] | undefined`}),` — Đọc và trả về cấu hình tài nguyên máy chủ MCP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(dirFile: string): string[]`}),` — Trả về mảng phân đoạn đường dẫn đầy đủ cho tệp được chỉ định trong thư mục mô-đun.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPathString(): string`}),` — Trả về chuỗi đường dẫn mô-đun được liên kết bằng dấu gạch chéo.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(dirFile: string): string`}),` — Đọc nội dung tệp được chỉ định, cập nhật các tham chiếu đường dẫn tương thích với cấu trúc tuyệt đối của dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): string | undefined`}),` — Định dạng phần mô tả mô-đun nếu tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(): string | undefined`}),` — Định dạng phần tổng quan cốt lõi mô-đun nếu tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypes(): string | undefined`}),` — Sao chép tệp kiểu dữ liệu mô-đun vào thư mục gốc `,c.jsx(t.code,{children:`ai-types`}),` theo tên dự án và định dạng liên kết đến bản sao.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesDirName(): string`}),` — Trả về tên thư mục cho tệp kiểu được sao chép, dựa trên tên dự án.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTypesPath(): string[]`}),` — Trả về đường dẫn đến tệp bản sao trong thư mục `,c.jsx(t.code,{children:`ai-types`}),` ở thư mục gốc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`copyTypes(targetPath: string[]): void`}),` — Sao chép tệp kiểu dữ liệu mô-đun vào thư mục đích `,c.jsx(t.code,{children:`ai-types`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};