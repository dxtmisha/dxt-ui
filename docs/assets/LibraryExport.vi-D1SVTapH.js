import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/LibraryExport - Trình tạo xuất bản (Export)`}),`
`,c.jsx(t.h1,{id:`lớp-libraryexport`,children:`Lớp LibraryExport`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryExport`}),` chịu trách nhiệm tổng hợp và tạo ra các tệp xuất bản (export) thống nhất cho thư viện. Nó quét các thư mục con được chỉ định để tìm các tệp TypeScript và Vue, tự động biên dịch tất cả các xuất bản thành một giao diện công khai duy nhất để đơn giản hóa việc nhập thư viện. Lớp này cũng hỗ trợ tạo tệp xuất bản thư viện phụ gọn nhẹ mà không bao gồm thành phần hoặc phong cách.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tạo xuất bản thống nhất`}),` — Tạo ra một điểm nhập công khai toàn diện cho tất cả các thành phần, composables, hàm và lớp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phát hiện mô-đun thông minh`}),` — Tự động áp dụng các xuất bản ký tự đại diện tiêu chuẩn (`,c.jsx(t.code,{children:`export *`}),`) cho các tiện ích TypeScript và tạo các xuất bản có tên cho các thành phần Vue SFC.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tích hợp phong cách`}),` — Tự động kiểm tra và tích hợp các bảng kiểu dáng CSS hoặc SCSS toàn cục với tùy chọn loại trừ khi cần.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Hỗ trợ thư viện phụ`}),` — Tạo ra một điểm nhập thứ hai không có thành phần và phong cách (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) phục vụ cho các trường hợp chỉ cần logic hoặc môi trường headless.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Bộ lọc thông minh`}),` — Loại trừ các tệp kiểm thử đơn vị (`,c.jsx(t.code,{children:`.test.`}),`) và các mô-đun được đánh dấu bằng chỉ thị `,c.jsx(t.code,{children:`// export:none`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(t.p,{children:[`Khởi tạo và thực thi trình tạo xuất bản thư viện bằng phương thức `,c.jsx(t.code,{children:`make`}),`. Bạn có thể cấu hình xem có đưa kiểu dáng vào hay không và có tạo tệp thư viện phụ hay không:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

// Xuất bản tiêu chuẩn (có kiểu dáng, chỉ thư viện chính)
const generator = new LibraryExport()
generator.make()

// Xuất bản không bao gồm kiểu dáng
const noStyleGenerator = new LibraryExport(false)
noStyleGenerator.make()

// Xuất bản cả thư viện chính và thư viện phụ
const fullGenerator = new LibraryExport(true, true)
fullGenerator.make()
`})}),`
`,c.jsx(t.h3,{id:`tham-số-constructor`,children:`Tham số Constructor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style: boolean = true`}),` — Có đưa bảng kiểu dáng toàn cục vào thư viện xuất bản hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sub: boolean = false`}),` — Có tạo tệp thư viện phụ bổ sung (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) không chứa thành phần và kiểu dáng hay không.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(t.h3,{id:`thực-thi-cốt-lõi`,children:`Thực thi cốt lõi`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Kích hoạt quá trình biên dịch thư viện và tạo điểm truy cập. Lớp này quét tất cả các thư mục con được cấu hình, thu thập các tệp hợp lệ, lọc bỏ các mô-đun kiểm thử/không xuất bản, và ghi các câu lệnh nhập/xuất bản thống nhất vào `,c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT`}),` (`,c.jsx(t.code,{children:`src/library.ts`}),`). Khi tính năng tạo thư viện phụ được bật (`,c.jsx(t.code,{children:`isSub() === true`}),`), nó sẽ biên dịch và ghi thêm vào `,c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Không yêu cầu tham số.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),` — Ghi các tệp đích trên hệ thống tệp và ghi lại tiến trình vào bảng điều khiển (console).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

new LibraryExport(true, true).make()
`})}),`
`,c.jsx(t.h3,{id:`các-phương-thức-hỗ-trợ`,children:`Các phương thức hỗ trợ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(directory: string): string[]`}),` — Trả về các thành phần đường dẫn thư mục dựa trên `,c.jsx(t.code,{children:`UI_DIR_IN`}),` và tên thư mục được chỉ định.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExport(path: string | string[]): boolean`}),` — Đánh giá xem một đường dẫn tệp có phù hợp để xuất bản hay không bằng cách xác minh nó không phải là tệp kiểm thử và không khớp với `,c.jsx(t.code,{children:`UI_FLAG_NOT_EXPORT`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStyle(): boolean`}),` — Kiểm tra xem có nên đưa kiểu dáng vào tệp xuất bản hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSub(): boolean`}),` — Kiểm tra xem có nên tạo tệp xuất bản thư viện phụ hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirectory(): LibraryFiles`}),` — Thu thập đệ quy tất cả các tệp có thể lập chỉ mục trong các thư mục xuất bản được cấu hình và tổng hợp chúng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string): string`}),` — Chuyển đổi ký tự đầu tiên của tên thư mục thành chữ hoa để tiêu chuẩn hóa các chú thích trong tệp được tạo sinh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFile(path: string | string[]): string`}),` — Đọc nội dung tệp tại đường dẫn đã cho từ hệ thống tệp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initFile(isSub?: boolean): string`}),` — Xây dựng nội dung thô của tệp thư viện đầu ra, bao gồm các lệnh nhập, thiết lập phong cách và các xuất bản ký tự đại diện/có tên. Khi `,c.jsx(t.code,{children:`isSub`}),` là `,c.jsx(t.code,{children:`true`}),`, thành phần và kiểu dáng sẽ bị loại trừ và các đường dẫn tương đối được điều chỉnh.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initStyles(): string`}),` — Tạo ra các lệnh nhập cho bảng kiểu dáng toàn cục (`,c.jsx(t.code,{children:`style.scss`}),` hoặc `,c.jsx(t.code,{children:`style.css`}),`) nếu chúng tồn tại trong thư mục gốc nguồn và `,c.jsx(t.code,{children:`isStyle()`}),` trả về `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`các-phụ-thuộc-và-cấu-hình`,children:`Các phụ thuộc và cấu hình`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`LibraryExport`}),` tương tác với một số cấu hình toàn cục để thực hiện tạo sinh cấu trúc:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_LIST_EXPORT`}),` — Chỉ định các thư mục hoạt động được quét đệ quy để tìm các xuất bản (`,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`composables`}),`, `,c.jsx(t.code,{children:`functions`}),`, `,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`types`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT`}),` — Thiết lập đường dẫn đầu ra đích của tệp thư viện đã biên dịch (`,c.jsx(t.code,{children:`src/library.ts`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` — Thiết lập đường dẫn đầu ra đích của tệp thư viện phụ đã biên dịch (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_LIBRARY`}),` — Đường dẫn thư mục nơi lưu trữ các tệp đã tạo của thư viện (`,c.jsx(t.code,{children:`src/library`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIR_IN`}),` — Xác định thư mục nguồn gốc chứa các mô-đun (`,c.jsx(t.code,{children:`src`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_FLAG_NOT_EXPORT`}),` — Giữ biểu thức chính quy khớp với chỉ thị không xuất bản (`,c.jsx(t.code,{children:`/\\/\\/ *export:none/`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};