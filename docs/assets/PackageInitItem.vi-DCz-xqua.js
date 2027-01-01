import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/scripts/Classes/PackageInitItem - Trình khởi tạo mục gói`}),`
`,c.jsx(n.h1,{id:`lớp-packageinititem`,children:`Lớp PackageInitItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`API nội bộ.`}),` `,c.jsx(n.code,{children:`PackageInitItem`}),` được dùng bên trong `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` và không được gói export, nên không thể import từ gói.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`PackageInitItem`}),` xử lý quá trình khởi tạo chi tiết của một thành phần riêng lẻ hoặc gói con. Nó quản lý vòng đời của tệp — từ việc áp dụng mẫu đến tích hợp với thư viện chính, `,c.jsx(n.code,{children:`package.json`}),` và Storybook.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tạo tệp`}),` — Tự động tạo các tệp dựa trên các mẫu có sẵn và các mẫu chuyên dụng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thay thế nội dung động`}),` — Tự động phân giải các trình giữ chỗ như `,c.jsx(n.code,{children:`[name]`}),` và `,c.jsx(n.code,{children:`@packages/library`}),` bên trong các tệp được tạo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp thư viện`}),` — Tự động tạo các điểm nhập và đăng ký thành phần trong thư viện toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Quản lý phụ thuộc`}),` — Cập nhật `,c.jsx(n.code,{children:`package.json`}),` gốc để bao gồm gói mới trong các phần phụ thuộc, xuất bản (exports) và danh sách tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tự động hóa Storybook`}),` — Tự động chèn các câu chuyện (stories) mới vào cấu hình Storybook.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Để khởi tạo đối tượng, hãy gọi hàm khởi tạo `,c.jsx(n.code,{children:`PackageInitItem(name, dir, type, templates)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Tên hoặc định danh đường dẫn duy nhất của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — Mảng đường dẫn tuyệt đối đến thư mục mục tiêu của thành phần.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: string`}),` — Mã định danh loại gói (ví dụ: `,c.jsx(n.code,{children:`'functional'`}),`, `,c.jsx(n.code,{children:`'ui'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`templates?: string`}),` — Danh sách các mẫu tùy chọn cần áp dụng (cách nhau bởi dấu phẩy).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = new PackageInitItem(
  'button',
  ['path', 'to', 'button'],
  'ui'
)
`})}),`
`,c.jsx(n.h2,{id:`các-phương-thức`,children:`Các phương thức`}),`
`,c.jsx(n.h3,{id:`điều-khiển`,children:`Điều khiển`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — thực thi toàn bộ vòng đời khởi tạo: tạo tệp, cập nhật thư viện, `,c.jsx(n.code,{children:`package.json`}),` và Storybook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeStorybook(): this`}),` — cập nhật cấu hình Storybook (.storybook/main.ts) để thêm đường dẫn câu chuyện mới.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`các-thao-tác-operations`,children:`Các thao tác (Operations)`}),`
`,c.jsx(n.h3,{id:`quy-trình-khởi-tạo`,children:`Quy trình khởi tạo`}),`
`,c.jsxs(n.p,{children:[`Khi `,c.jsx(n.code,{children:`make()`}),` được gọi, lớp sẽ thực hiện các bước sau theo thứ tự:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn bị file`}),`: Nó lấy các tệp mẫu từ thư mục media/templates dựa trên loại gói `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Áp dụng mẫu`}),`: Nếu các `,c.jsx(n.code,{children:`templates`}),` cụ thể được cung cấp, nó sẽ lấy và áp dụng chúng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ghi tệp`}),`: Nó ghi các tệp đã xử lý vào thư mục mục tiêu, thực hiện các thay thế nội dung cần thiết.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp (Thư viện)`}),`: Nếu tệp `,c.jsx(n.code,{children:`library.ts`}),` được tạo, nó sẽ kích hoạt việc tự động tạo các tệp xuất bản (export) trong thư mục gốc của thư viện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp (Gói)`}),`: Nó cập nhật `,c.jsx(n.code,{children:`package.json`}),` gốc để đăng ký phụ thuộc workspace và xuất bản của gói mới.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tích hợp (Storybook)`}),`: Nó quét cấu hình Storybook và thêm các mẫu để bao gồm các câu chuyện của thành phần mới.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`logic-phân-giải-nội-bộ`,children:`Logic phân giải nội bộ`}),`
`,c.jsx(n.p,{children:`Lớp sử dụng một số hàm hỗ trợ nội bộ để phân giải các quy ước đặt tên:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getName()`})}),`: Bình thường hóa tên thành phần để sử dụng trong nội dung tệp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getCode()`})}),`: Chuyển đổi tên thành mã có gạch nối cho các định danh gói.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`getProjectName()`})}),`: Phân giải tên gói NPM đầy đủ bao gồm cả tiền tố thiết kế.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};